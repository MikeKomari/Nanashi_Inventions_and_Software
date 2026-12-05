// The two Join us forms (W-20, B-15): one set of rules, used by the browser (instant feedback) and by
// /api/submit (the real check). Principle 4: each form asks only for what it uses.

export const LIMITS = { problem: 2000, name: 80, email: 254, link: 300, note: 500 } as const;
export const ROLES = ["engineer", "designer", "writer", "marketer", "other"] as const;
export type Role = (typeof ROLES)[number];

export type ErrorCode = "required" | "tooLong" | "email" | "url" | "role";
export type Errors<K extends string> = Partial<Record<K, ErrorCode>>;

export type ProblemInput = { problem: string; name: string; email: string; credit: boolean };
export type WaitlistInput = { name: string; email: string; role: Role; link: string; note: string };

type Result<T, K extends string> = { ok: true; data: T } | { ok: false; errors: Errors<K> };

/** Trim, drop control characters (keeping line breaks in long text), and normalise line endings. */
export function clean(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  const s = value.replace(/\r\n?/g, "\n");
  return (multiline ? s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "") : s.replace(/[\u0000-\u001F\u007F]/g, " ")).trim();
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isHttpUrl(s: string) {
  try {
    const u = new URL(s);
    return (u.protocol === "https:" || u.protocol === "http:") && u.hostname.includes(".");
  } catch {
    return false;
  }
}

export function checkProblem(raw: Record<string, unknown>): Result<ProblemInput, keyof ProblemInput> {
  const data: ProblemInput = {
    problem: clean(raw.problem, true),
    name: clean(raw.name),
    email: clean(raw.email),
    credit: raw.credit === true || raw.credit === "on",
  };
  const errors: Errors<keyof ProblemInput> = {};
  if (!data.problem) errors.problem = "required";
  else if (data.problem.length > LIMITS.problem) errors.problem = "tooLong";
  if (data.name.length > LIMITS.name) errors.name = "tooLong";
  if (data.email.length > LIMITS.email) errors.email = "tooLong";
  else if (data.email && !EMAIL.test(data.email)) errors.email = "email";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function checkWaitlist(raw: Record<string, unknown>): Result<WaitlistInput, keyof WaitlistInput> {
  const role = clean(raw.role) as Role;
  const data: WaitlistInput = {
    name: clean(raw.name),
    email: clean(raw.email),
    role,
    link: clean(raw.link),
    note: clean(raw.note, true),
  };
  const errors: Errors<keyof WaitlistInput> = {};
  if (!data.name) errors.name = "required";
  else if (data.name.length > LIMITS.name) errors.name = "tooLong";
  if (!data.email) errors.email = "required";
  else if (data.email.length > LIMITS.email) errors.email = "tooLong";
  else if (!EMAIL.test(data.email)) errors.email = "email";
  if (!ROLES.includes(role)) errors.role = "role";
  if (!data.link) errors.link = "required";
  else if (data.link.length > LIMITS.link) errors.link = "tooLong";
  else if (!isHttpUrl(data.link)) errors.link = "url";
  if (data.note.length > LIMITS.note) errors.note = "tooLong";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

/** The hidden field real people never see. Named like a real field so form-filling bots fill it in. */
export const HONEYPOT = "company";
