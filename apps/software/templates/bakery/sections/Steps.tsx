import type { BakeryContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Steps({ steps }: { steps: NonNullable<BakeryContent["steps"]> }) {
  return (
    <section id="cara-pesan" aria-labelledby="cara-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={steps.tag} title={steps.title} id="cara-title" />
      <ol className="mt-10 grid gap-5 md:grid-flow-col md:auto-cols-fr">
        {steps.items.map((s, i) => (
          <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="rounded-bakery bg-bakery-panel p-5">
            <span className="grid size-11 place-items-center rounded-full bg-bakery-butter font-bakery-display text-[22px] text-bakery-on-butter">{i + 1}</span>
            <h3 className="mt-4 text-[19px]">{s.title}</h3>
            <p className="mt-1.5 text-bakery-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
