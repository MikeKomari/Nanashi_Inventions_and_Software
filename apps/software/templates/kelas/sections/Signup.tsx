"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { formatPrice } from "../../shared/format";
import { formLines, missingFields, type FormFieldDef, type FormValues } from "../../shared/form";
import { FormFields } from "../../shared/FormFields";
import { waField, waLink, waMessage } from "../../shared/whatsapp";
import type { KelasContent } from "../schema";
import { SWATCH, timeRange } from "../parts";
import { useSignup } from "./SignupState";

/** Class → slot → package → child's age (kids' classes) → the questions from the content file → WhatsApp. */
export function Signup({ c }: { c: KelasContent }) {
  const { lesson, slot, flash, setLesson, setSlot } = useSignup();
  const [pkg, setPkg] = useState("");
  const [age, setAge] = useState("");
  const [values, setValues] = useState<FormValues>({});
  const [tried, setTried] = useState(false);
  const L = c.labels;
  const M = c.message;
  const fields = c.signup.fields as FormFieldDef[];

  const l = c.lessons.items.find((x) => x.id === lesson);
  const s = c.schedule.slots.find((x) => x.id === slot);
  const t = s && c.teachers.items.find((x) => x.id === s.teacher);
  const p = c.packages.items.find((x) => x.id === pkg);
  const slots = l ? c.schedule.slots.filter((x) => x.lesson === l.id).sort((a, b) => a.day - b.day || a.start.localeCompare(b.start)) : [];
  const missing = [
    ...(l ? [] : ["lesson"]),
    ...(s ? [] : ["slot"]),
    ...(p ? [] : ["package"]),
    ...(l?.forKids && !age.trim() ? ["age"] : []),
    ...missingFields(fields, values),
  ];
  const ready = missing.length === 0;
  const href =
    ready && l && s && p
      ? waLink(
          c.business.whatsapp.number,
          waMessage([
            M.intro,
            [
              waField(M.lesson, l.name),
              waField(M.slot, `${L.days[s.day - 1]}, ${timeRange(s.start, l.minutes)}`),
              waField(M.teacher, t?.name),
              waField(M.package, `${p.name} (${formatPrice(p.price)} ${p.unit})`),
              l.forKids ? waField(M.childAge, age) : undefined,
            ],
            formLines(fields, values),
            M.outro,
          ]),
        )
      : undefined;

  const show = (id: string) => tried && missing.includes(id);
  const chip = "kelas-press inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-kelas-text/20 px-3.5 text-left text-[15px] font-bold aria-checked:border-kelas-text aria-checked:bg-kelas-text aria-checked:text-kelas-bg";
  const legend = "text-[15px] font-bold";
  const bad = "rounded-kelas outline-2 outline-offset-4 outline-kelas-tomato outline-dashed";
  const input = "mt-1.5 min-h-12 w-full min-w-0 rounded-[10px] border-2 border-kelas-text/20 bg-kelas-bg px-3.5 text-[16px] placeholder:text-kelas-muted aria-[invalid=true]:border-kelas-tomato";

  return (
    <form
      key={flash /* a fresh flash animation each time a slot is picked from the schedule */}
      className={`mt-8 grid gap-6 rounded-kelas border-2 border-kelas-text bg-kelas-panel p-4 sm:p-7 ${flash ? "kelas-flash" : ""}`}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
      }}
    >
      <fieldset className={`min-w-0 ${show("lesson") ? bad : ""}`}>
        <legend className={legend}>{L.lesson}</legend>
        <div role="radiogroup" aria-label={L.lesson} className="mt-2 flex flex-wrap gap-2">
          {c.lessons.items.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={lesson === x.id} onClick={() => setLesson(x.id)} className={chip}>
              <span aria-hidden="true" className={`kelas-blob size-3.5 shrink-0 ${SWATCH[x.swatch]}`} />
              {x.name}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={`min-w-0 ${show("slot") ? bad : ""}`}>
        <legend className={legend}>{L.slot}</legend>
        {l ? (
          <div role="radiogroup" aria-label={L.slot} className="mt-2 flex flex-wrap gap-2">
            {slots.map((x) => {
              const tt = c.teachers.items.find((y) => y.id === x.teacher)!;
              return (
                <button key={x.id} type="button" role="radio" aria-checked={slot === x.id} onClick={() => setSlot(x.id)} className={`${chip} tabular-nums`}>
                  {L.daysShort[x.day - 1]} {timeRange(x.start, l.minutes)} · {tt.name}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="mt-1 text-[15px] text-kelas-muted">{L.pickLessonFirst}</p>
        )}
      </fieldset>

      <fieldset className={`min-w-0 ${show("package") ? bad : ""}`}>
        <legend className={legend}>{L.package}</legend>
        <div role="radiogroup" aria-label={L.package} className="mt-2 grid gap-2 sm:grid-cols-3">
          {c.packages.items.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={pkg === x.id} onClick={() => setPkg(x.id)} className={`${chip.replace("rounded-full", "rounded-[12px]")} min-h-14 flex-col items-start justify-center gap-0 py-2`}>
              <span>{x.name}</span>
              <span className="text-[14px] font-medium tabular-nums opacity-80">
                {formatPrice(x.price)} {x.unit}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        {l?.forKids && (
          <div className="min-w-0">
            <label htmlFor="umur-anak" className="block text-[15px] font-bold">
              {L.childAge}
            </label>
            <input id="umur-anak" className={input} inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} placeholder={L.childAgePlaceholder} aria-invalid={show("age") || undefined} />
          </div>
        )}
        <FormFields
          fields={fields}
          values={values}
          onChange={(id, v) => setValues((prev) => ({ ...prev, [id]: v }))}
          missing={tried ? missing : []}
          optionalLabel={L.optional}
          classes={{
            field: "min-w-0 [&:has(textarea)]:sm:col-span-2 [&:has([role=radiogroup])]:sm:col-span-2",
            label: "block text-[15px] font-bold",
            hint: "block text-[14px] text-kelas-muted",
            input,
            chip,
            optional: "font-normal text-kelas-muted",
          }}
        />
      </div>

      <div>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="kelas-press inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-kelas-accent px-6 text-[16px] font-bold text-kelas-on-accent">
            <WhatsAppIcon size={20} />
            {L.send}
          </a>
        ) : (
          <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-kelas-text/10 px-6 text-[16px] font-bold text-kelas-muted">
            <WhatsAppIcon size={20} />
            {L.send}
          </button>
        )}
        <p role="status" className="mt-2.5 text-center text-[14px] text-kelas-muted">
          {tried && !ready ? L.missing : L.confirmNote}
        </p>
      </div>
    </form>
  );
}
