// Forms whose answers go to WhatsApp: which required answers are missing, and the answers as message lines.
// The questions come from the content file (see formField in schema.ts). No answer is stored or sent anywhere
// except in the WhatsApp message the visitor sends themselves.
import { waField } from "./whatsapp";

export type FormFieldDef =
  | ({ type: "text" | "textarea"; placeholder?: string } & FieldBase)
  | ({ type: "number"; placeholder?: string; unit?: string; min?: number } & FieldBase)
  | ({ type: "select" | "chips"; options: string[] } & FieldBase);

type FieldBase = { id: string; label: string; short?: string; required: boolean; hint?: string };

export type FormValues = Readonly<Record<string, string>>;

/** Ids of required questions that are still empty. */
export function missingFields(fields: readonly FormFieldDef[], values: FormValues): string[] {
  return fields.filter((f) => f.required && !values[f.id]?.trim()).map((f) => f.id);
}

/** "Label: answer" lines, in the form's order; unanswered optional questions drop out. */
export function formLines(fields: readonly FormFieldDef[], values: FormValues): (string | undefined)[] {
  return fields.map((f) => {
    const v = values[f.id]?.trim();
    return waField(f.short ?? f.label, v && f.type === "number" && f.unit ? `${v} ${f.unit}` : v);
  });
}
