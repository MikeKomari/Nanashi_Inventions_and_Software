// The one server route on the site (W-21): both Join us forms post here. It checks the input, drops
// bot submissions (honeypot), limits each IP address, and emails the submission to the founder.
// Nothing is stored on the site. Email goes through Resend's HTTP API (plain fetch, no SDK).
//
// Env: RESEND_API_KEY (unset: the route answers 503 and the form offers the email address instead);
// SUBMIT_FROM, the sender, e.g. "Nanashi Inventions <forms@nanashiinventions.com>" once the domain is
// verified in Resend (default: Resend's test sender, which can only mail the account owner).
import { NextResponse, type NextRequest } from "next/server";
import { CONTACT } from "@/lib/site";
import { HONEYPOT, checkProblem, checkWaitlist, type ProblemInput, type WaitlistInput } from "@/lib/submit";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const MAX_BODY = 16 * 1024;

type Body = { kind?: unknown; key?: unknown; fields?: unknown };

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/** Same-site posts only: a browser always sends Origin on a fetch POST. */
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

function problemEmail(d: ProblemInput) {
  const first = d.problem.split("\n")[0]!.slice(0, 70);
  return {
    subject: `Problem: ${first}${d.problem.length > first.length ? "…" : ""}`,
    text: [
      "A new problem from the Join us page.",
      "",
      d.problem,
      "",
      `Name: ${d.name || "(not given)"}`,
      `Show name on the board: ${d.credit && d.name ? "yes" : "no"}`,
      `Email for when it ships: ${d.email || "(not given)"}`,
    ].join("\n"),
    replyTo: d.email || undefined,
  };
}

function waitlistEmail(d: WaitlistInput) {
  return {
    subject: `Waitlist: ${d.name} (${d.role})`,
    text: [
      "Someone joined the Build with us waitlist.",
      "",
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Role: ${d.role}`,
      `Something they built: ${d.link}`,
      "",
      d.note ? `Note:\n${d.note}` : "Note: (none)",
    ].join("\n"),
    replyTo: d.email,
  };
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json(403, { error: "forbidden" });
  if (!req.headers.get("content-type")?.includes("application/json")) return json(415, { error: "unsupported" });

  // Count every attempt, bots included, before doing any work.
  const wait = rateLimit(clientIp(req));
  if (wait > 0) return json(429, { error: "rate" }, { "Retry-After": String(wait) });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: "tooLarge" });
  let body: Body;
  try {
    body = JSON.parse(raw) as Body;
  } catch {
    return json(400, { error: "invalid" });
  }
  const fields = (body.fields && typeof body.fields === "object" ? body.fields : {}) as Record<string, unknown>;

  // A filled honeypot means a bot: answer as if it worked, send nothing.
  if (typeof fields[HONEYPOT] === "string" && fields[HONEYPOT].trim() !== "") return json(200, { ok: true });

  let mail: { subject: string; text: string; replyTo?: string };
  if (body.kind === "problem") {
    const r = checkProblem(fields);
    if (!r.ok) return json(400, { error: "invalid", errors: r.errors });
    mail = problemEmail(r.data);
  } else if (body.kind === "waitlist") {
    const r = checkWaitlist(fields);
    if (!r.ok) return json(400, { error: "invalid", errors: r.errors });
    mail = waitlistEmail(r.data);
  } else {
    return json(400, { error: "invalid" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json(503, { error: "unavailable" });

  // The same key for a retried send (double click, flaky network) means one email, not two.
  const key = typeof body.key === "string" && /^[A-Za-z0-9-]{8,64}$/.test(body.key) ? body.key : undefined;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(key ? { "Idempotency-Key": `${body.kind}-${key}` } : {}),
      },
      body: JSON.stringify({
        from: process.env.SUBMIT_FROM || "Nanashi Inventions <onboarding@resend.dev>",
        to: [CONTACT.email],
        subject: mail.subject,
        text: mail.text,
        ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      // Log the status only: the submission itself is personal data.
      console.error(`submit: email provider answered ${res.status}`);
      return json(502, { error: "failed" });
    }
  } catch {
    console.error("submit: email provider unreachable");
    return json(502, { error: "failed" });
  }
  return json(200, { ok: true });
}
