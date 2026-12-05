"use client";

import { useEffect, useRef } from "react";
import type { Copy } from "@/content/i18n/en";
import type { SendState } from "./useSubmit";

/**
 * What happened after Send, announced to screen readers. Success replaces the form and takes focus;
 * a failed send offers the email address instead (graceful fallback when sending is down).
 */
export function SendStatus({
  state,
  f,
  email,
  success,
  onAgain,
}: {
  state: SendState;
  f: Copy["forms"];
  email: string;
  success?: string;
  onAgain?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === "sent") ref.current?.focus();
  }, [state]);

  if (state === "sent") {
    return (
      <div ref={ref} tabIndex={-1} role="status" className="form-done">
        <p>{success}</p>
        {onAgain && (
          <button type="button" className="link-quiet form-again" onClick={onAgain}>
            {f.again}
          </button>
        )}
      </div>
    );
  }
  if (state === "rate") return <p role="alert" className="form-alert">{f.errors.rate}</p>;
  if (state === "failed") {
    const [before, after] = f.errors.failed.split("{email}");
    return (
      <p role="alert" className="form-alert">
        {before}
        <a href={`mailto:${email}`} className="text-link">
          {email}
        </a>
        {after}
      </p>
    );
  }
  return null;
}
