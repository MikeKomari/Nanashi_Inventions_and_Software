import type { PropertiContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Steps({ steps }: { steps: NonNullable<PropertiContent["steps"]> }) {
  return (
    <section id="cara" aria-labelledby="cara-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={steps.tag} title={steps.title} id="cara-title" />
      <ol className="mt-10 grid gap-6 md:grid-flow-col md:auto-cols-fr">
        {steps.items.map((s, i) => (
          <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-t border-properti-text/20 pt-5">
            <span className="font-properti-serif text-[44px] leading-none text-properti-price tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-[19px]">{s.title}</h3>
            <p className="mt-1.5 text-properti-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
