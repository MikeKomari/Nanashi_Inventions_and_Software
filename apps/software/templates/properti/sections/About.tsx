import { MapPin } from "lucide-react";
import type { PropertiContent } from "../schema";
import { container } from "../parts";
import { Monogram } from "./Header";

/** The agent, without a photo: a big monogram, a few honest lines, and the areas they know. */
export function About({ c }: { c: PropertiContent }) {
  const a = c.about;
  return (
    <section id="tentang" aria-labelledby="tentang-title" className="scroll-mt-4 bg-properti-accent text-properti-on-accent">
      <div className={`${container} grid gap-10 py-14 sm:py-20 md:grid-cols-[auto_1fr] md:gap-16`}>
        <Monogram text={c.business.monogram} className="size-28 text-[48px] sm:size-40 sm:text-[68px]" />
        <div className="max-w-[40rem]" data-reveal>
          <p className="text-[13px] font-bold tracking-[0.1em] uppercase opacity-80">{a.tag}</p>
          <h2 id="tentang-title" className="mt-3 text-[40px] sm:text-[56px]">
            {a.title}
          </h2>
          {a.body.map((p) => (
            <p key={p} className="mt-4 text-[17px] opacity-90">
              {p}
            </p>
          ))}
          {a.areas.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {a.areas.map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-current/30 px-3 py-1.5 text-[14px] font-semibold">
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
