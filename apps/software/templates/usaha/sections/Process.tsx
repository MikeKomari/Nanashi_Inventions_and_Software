import type { UsahaContent } from "../schema";
import { container, SectionHead } from "../parts";

/** Steps on a line: vertical on phones, horizontal from tablets. */
export function Process({ c, n }: { c: UsahaContent; n: number }) {
  const p = c.process;
  return (
    <section id="cara-kerja" aria-labelledby="cara-title" className="scroll-mt-4 border-y border-usaha-line bg-usaha-panel py-14 sm:py-20">
      <div className={container}>
        <SectionHead n={n} tag={p.tag} title={p.title} id="cara-title" />
        <ol className="relative mt-10 grid gap-8 md:grid-flow-col md:auto-cols-fr md:gap-6">
          {p.steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="relative grid grid-cols-[2.75rem_1fr] gap-4 md:block">
              <span className="relative z-10 grid size-11 place-items-center border border-usaha-text bg-usaha-panel font-usaha-mono text-[15px] font-medium tabular-nums">
                {i + 1}
              </span>
              {/* The connecting line to the next step. */}
              {i < p.steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-11 bottom-[-2rem] left-[1.375rem] w-px bg-usaha-line md:top-[1.375rem] md:right-[-1.5rem] md:bottom-auto md:left-11 md:h-px md:w-auto" />
              )}
              <div className="md:mt-5">
                <h3 className="text-[19px]">{s.title}</h3>
                <p className="mt-1.5 text-usaha-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
