"use client";

import { useState, type FormEvent } from "react";
import type { Copy } from "@/content/i18n/en";
import { HONEYPOT, LIMITS, checkProblem, type Errors, type ProblemInput } from "@/lib/submit";
import { Field, Honeypot, describedBy } from "./Field";
import { errorText, focusFirstError } from "./messages";
import { SendStatus } from "./SendStatus";
import { useSubmit } from "./useSubmit";

const ORDER: (keyof ProblemInput)[] = ["problem", "name", "email"];

/** Send a problem (B-14, B-15): the problem is the only required field (principle 4). */
export function ProblemForm({ f, email }: { f: Copy["forms"]; email: string }) {
  const p = f.problem;
  const { state, serverErrors, send, reset } = useSubmit<keyof ProblemInput>("problem", "problem_submit");
  const [clientErrors, setClientErrors] = useState<Errors<keyof ProblemInput>>({});
  const errors = { ...serverErrors, ...clientErrors };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fields = {
      problem: data.get("problem"),
      name: data.get("name"),
      email: data.get("email"),
      credit: data.get("credit") === "on",
      [HONEYPOT]: data.get(HONEYPOT),
    };
    const r = checkProblem(fields);
    if (!r.ok) {
      setClientErrors(r.errors);
      focusFirstError(form, ORDER.filter((k) => r.errors[k]));
      return;
    }
    setClientErrors({});
    await send(fields);
  }

  if (state === "sent") {
    return <SendStatus state={state} f={f} email={email} success={p.success} onAgain={reset} />;
  }

  const err = (k: keyof ProblemInput & keyof typeof LIMITS) => errorText(f, errors[k], k);
  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="problem-form-lead">
      <p id="problem-form-lead" className="form-lead">
        {p.lead}
      </p>
      <Field id="pf-problem" label={p.problem} hint={p.problemHint} error={err("problem")}>
        <textarea
          id="pf-problem"
          name="problem"
          rows={6}
          maxLength={LIMITS.problem}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.problem)}
          aria-describedby={describedBy("pf-problem", p.problemHint, err("problem"))}
          className="input textarea"
        />
      </Field>
      <Field id="pf-name" label={p.name} optional={f.optional} error={err("name")}>
        <input
          id="pf-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={LIMITS.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy("pf-name", undefined, err("name"))}
          className="input"
        />
      </Field>
      <Field id="pf-email" label={p.email} optional={f.optional} hint={p.emailWhy} error={err("email")}>
        <input
          id="pf-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={LIMITS.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describedBy("pf-email", p.emailWhy, err("email"))}
          className="input"
        />
      </Field>
      <div className="check">
        <input id="pf-credit" name="credit" type="checkbox" className="check-box" />
        <label htmlFor="pf-credit">{p.credit}</label>
      </div>
      <Honeypot name={HONEYPOT} label={f.honeypot} />
      <div className="form-actions">
        <button type="submit" className="btn-primary press" disabled={state === "sending"} aria-disabled={state === "sending"}>
          {state === "sending" ? f.sending : p.submit}
        </button>
      </div>
      <SendStatus state={state} f={f} email={email} />
    </form>
  );
}
