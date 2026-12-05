"use client";

import { useState, type FormEvent } from "react";
import type { Copy } from "@/content/i18n/en";
import { HONEYPOT, LIMITS, checkWaitlist, type Errors, type WaitlistInput } from "@/lib/submit";
import { Field, Honeypot, describedBy } from "./Field";
import { errorText, focusFirstError } from "./messages";
import { SendStatus } from "./SendStatus";
import { useSubmit } from "./useSubmit";

const ORDER: (keyof WaitlistInput)[] = ["name", "email", "role", "link", "note"];

/** Build with us (B-14): a waitlist, not an application, until the terms are written (principle 7). */
export function WaitlistForm({ f, email }: { f: Copy["forms"]; email: string }) {
  const w = f.waitlist;
  const { state, serverErrors, send } = useSubmit<keyof WaitlistInput>("waitlist", "waitlist_join");
  const [clientErrors, setClientErrors] = useState<Errors<keyof WaitlistInput>>({});
  const errors = { ...serverErrors, ...clientErrors };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fields = {
      name: data.get("name"),
      email: data.get("email"),
      role: data.get("role"),
      link: data.get("link"),
      note: data.get("note"),
      [HONEYPOT]: data.get(HONEYPOT),
    };
    const r = checkWaitlist(fields);
    if (!r.ok) {
      setClientErrors(r.errors);
      focusFirstError(form, ORDER.filter((k) => r.errors[k]));
      return;
    }
    setClientErrors({});
    await send(fields);
  }

  if (state === "sent") return <SendStatus state={state} f={f} email={email} success={w.success} />;

  const err = (k: keyof WaitlistInput & keyof typeof LIMITS) => errorText(f, errors[k], k);
  const roleError = errors.role ? f.errors.role : undefined;
  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="waitlist-form-lead">
      <p id="waitlist-form-lead" className="form-lead">
        {w.lead}
      </p>
      <Field id="wf-name" label={w.name} error={err("name")}>
        <input
          id="wf-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={LIMITS.name}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("wf-name", undefined, err("name"))}
          className="input"
        />
      </Field>
      <Field id="wf-email" label={w.email} hint={w.emailWhy} error={err("email")}>
        <input
          id="wf-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={LIMITS.email}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("wf-email", w.emailWhy, err("email"))}
          className="input"
        />
      </Field>
      <fieldset className="field" aria-describedby={roleError ? "wf-role-error" : undefined}>
        <legend className="field-label">{w.role}</legend>
        <div className="radios">
          {w.roles.map((r, i) => (
            <label key={r.value} className="radio">
              <input
                type="radio"
                name="role"
                value={r.value}
                required={i === 0}
                className="check-box"
              />
              {r.label}
            </label>
          ))}
        </div>
        {roleError && (
          <p id="wf-role-error" className="field-error">
            {roleError}
          </p>
        )}
      </fieldset>
      <Field id="wf-link" label={w.link} hint={w.linkHint} error={err("link")}>
        <input
          id="wf-link"
          name="link"
          type="url"
          inputMode="url"
          placeholder="https://"
          maxLength={LIMITS.link}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.link)}
          aria-describedby={describedBy("wf-link", w.linkHint, err("link"))}
          className="input"
        />
      </Field>
      <Field id="wf-note" label={w.note} optional={f.optional} error={err("note")}>
        <textarea
          id="wf-note"
          name="note"
          rows={4}
          maxLength={LIMITS.note}
          aria-invalid={Boolean(errors.note)}
          aria-describedby={describedBy("wf-note", undefined, err("note"))}
          className="input textarea"
        />
      </Field>
      <Honeypot name={HONEYPOT} label={f.honeypot} />
      <div className="form-actions">
        <button type="submit" className="btn-primary press" disabled={state === "sending"} aria-disabled={state === "sending"}>
          {state === "sending" ? f.sending : w.submit}
        </button>
      </div>
      <SendStatus state={state} f={f} email={email} />
    </form>
  );
}
