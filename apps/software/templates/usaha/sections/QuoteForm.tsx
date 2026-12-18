"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { formLines, missingFields, type FormFieldDef, type FormValues } from "../../shared/form";
import { FormFields } from "../../shared/FormFields";
import { waLink, waMessage } from "../../shared/whatsapp";

/** The quote request: questions from the content file, answers sent as one WhatsApp message. */
export function QuoteForm({
  fields,
  whatsapp,
  message,
  labels,
}: {
  fields: FormFieldDef[];
  whatsapp: string;
  message: { intro: string; outro: string };
  labels: { send: string; missing: string; optional: string };
}) {
  const [values, setValues] = useState<FormValues>({});
  const [tried, setTried] = useState(false);
  const missing = missingFields(fields, values);
  const href = missing.length === 0 ? waLink(whatsapp, waMessage([message.intro, formLines(fields, values), message.outro])) : undefined;
  const input = "mt-1.5 min-h-12 w-full border border-usaha-line bg-usaha-bg px-3.5 text-[16px] text-usaha-text placeholder:text-usaha-muted aria-[invalid=true]:border-usaha-text aria-[invalid=true]:border-2";

  return (
    <form
      className="grid gap-4 bg-usaha-panel p-5 text-usaha-text sm:grid-cols-2 sm:p-7"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
    >
      <FormFields
        fields={fields}
        values={values}
        onChange={(id, v) => setValues((prev) => ({ ...prev, [id]: v }))}
        missing={tried ? missing : []}
        optionalLabel={labels.optional}
        classes={{
          field: "min-w-0 [&:has(textarea)]:sm:col-span-2 [&:has([role=radiogroup])]:sm:col-span-2",
          label: "block text-[15px] font-semibold",
          hint: "block text-[14px] text-usaha-muted",
          input,
          chip: "inline-flex min-h-11 items-center border border-usaha-line px-3.5 text-[15px] font-medium data-[on=true]:border-usaha-text data-[on=true]:bg-usaha-text data-[on=true]:text-usaha-bg",
          missing: "[&_legend]:underline [&_label]:underline decoration-2 underline-offset-4",
          optional: "font-normal text-usaha-muted",
        }}
      />
      <div className="sm:col-span-2">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="usaha-lift inline-flex min-h-13 w-full items-center justify-center gap-2.5 bg-usaha-accent px-6 text-[16px] font-semibold text-usaha-on-accent">
            <WhatsAppIcon size={20} />
            {labels.send}
          </a>
        ) : (
          <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 bg-usaha-text/10 px-6 text-[16px] font-semibold text-usaha-muted">
            <WhatsAppIcon size={20} />
            {labels.send}
          </button>
        )}
        <p role="status" className="mt-2.5 min-h-6 text-center text-[14px] text-usaha-muted">
          {tried && missing.length > 0 ? labels.missing : ""}
        </p>
      </div>
    </form>
  );
}
