"use client";
// The questions of a form described in a content file (see formField in schema.ts), drawn with the
// template's own classes. Shared so every template asks questions the same accessible way: a real label
// for each field, a hint under it, and the missing ones marked after the visitor tries to send.
import { useId } from "react";
import type { FormFieldDef, FormValues } from "./form";

export type FieldClasses = {
  field?: string;
  label: string;
  hint: string;
  input: string;
  chip: string;
  /** Added to the field's wrapper when it is required and still empty after a send attempt. */
  missing?: string;
  optional: string;
};

export function FormFields({
  fields,
  values,
  onChange,
  missing,
  optionalLabel,
  classes,
}: {
  fields: readonly FormFieldDef[];
  values: FormValues;
  onChange: (id: string, value: string) => void;
  /** Ids of fields to mark as missing (empty until the visitor tries to send). */
  missing: readonly string[];
  optionalLabel: string;
  classes: FieldClasses;
}) {
  const uid = useId();
  return (
    <>
      {fields.map((f) => {
        const id = `${uid}-${f.id}`;
        const isMissing = missing.includes(f.id);
        const label = (
          <>
            {f.label}
            {!f.required && <span className={classes.optional}> ({optionalLabel})</span>}
          </>
        );
        const hint = f.hint ? <span id={`${id}-hint`} className={classes.hint}>{f.hint}</span> : null;
        const common = {
          id,
          "aria-invalid": isMissing || undefined,
          "aria-describedby": f.hint ? `${id}-hint` : undefined,
          required: f.required,
          className: classes.input,
          value: values[f.id] ?? "",
        };
        if (f.type === "chips") {
          return (
            <fieldset key={f.id} className={`min-w-0 ${classes.field ?? ""} ${isMissing ? (classes.missing ?? "") : ""}`}>
              <legend className={classes.label}>{label}</legend>
              {hint}
              <div role="radiogroup" aria-label={f.label} className="mt-2 flex flex-wrap gap-2">
                {f.options.map((o) => (
                  <button
                    key={o}
                    type="button"
                    role="radio"
                    aria-checked={values[f.id] === o}
                    data-on={values[f.id] === o}
                    onClick={() => onChange(f.id, values[f.id] === o && !f.required ? "" : o)}
                    className={classes.chip}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
          );
        }
        return (
          <div key={f.id} className={`${classes.field ?? ""} ${isMissing ? (classes.missing ?? "") : ""}`}>
            <label htmlFor={id} className={classes.label}>
              {label}
            </label>
            {hint}
            {f.type === "select" ? (
              <select {...common} onChange={(e) => onChange(f.id, e.target.value)}>
                <option value="">—</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={3} placeholder={"placeholder" in f ? f.placeholder : undefined} onChange={(e) => onChange(f.id, e.target.value)} />
            ) : (
              <input
                {...common}
                type="text"
                inputMode={f.type === "number" ? "numeric" : undefined}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                onChange={(e) => onChange(f.id, f.type === "number" ? e.target.value.replace(/[^\d.,]/g, "") : e.target.value)}
              />
            )}
          </div>
        );
      })}
    </>
  );
}
