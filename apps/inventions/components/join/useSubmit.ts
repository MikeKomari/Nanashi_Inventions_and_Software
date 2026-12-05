"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import type { Errors } from "@/lib/submit";

export type SendState = "idle" | "sending" | "sent" | "rate" | "failed";

/**
 * Posts one form to /api/submit. A key made once per form fill rides along, so a double click or a
 * retry after a network blip sends one email, not two. On success it counts the analytics event
 * (W-11), with no form content.
 */
export function useSubmit<K extends string>(kind: "problem" | "waitlist", event: "problem_submit" | "waitlist_join") {
  const [state, setState] = useState<SendState>("idle");
  const [serverErrors, setServerErrors] = useState<Errors<K>>({});
  const key = useRef<string | null>(null);

  async function send(fields: Record<string, unknown>) {
    if (state === "sending") return;
    key.current ??= crypto.randomUUID();
    setState("sending");
    setServerErrors({});
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, key: key.current, fields }),
      });
      if (res.ok) {
        key.current = null;
        setState("sent");
        track(event);
        return;
      }
      if (res.status === 429) return setState("rate");
      if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { errors?: Errors<K> };
        if (body.errors) {
          setServerErrors(body.errors);
          return setState("idle");
        }
      }
      setState("failed");
    } catch {
      setState("failed");
    }
  }

  return { state, serverErrors, send, reset: () => setState("idle") };
}
