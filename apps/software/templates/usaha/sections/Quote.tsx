import type { UsahaContent } from "../schema";
import { container, SectionHead } from "../parts";
import { QuoteForm } from "./QuoteForm";

export function Quote({ c, n }: { c: UsahaContent; n: number }) {
  const q = c.quote;
  return (
    <section id="penawaran" aria-labelledby="penawaran-title" className="scroll-mt-2 bg-usaha-band text-usaha-on-band">
      <div className={`${container} grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-14`}>
        <div className="min-w-0">
          <SectionHead n={n} tag={q.tag} title={q.title} id="penawaran-title" onBand>
            <p className="mt-4 text-[17px] opacity-90">{q.intro}</p>
          </SectionHead>
          {q.next.length > 0 && (
            <ol className="mt-8 space-y-3" data-reveal>
              {q.next.map((line, i) => (
                <li key={line} className="flex gap-3">
                  <span className="usaha-label mt-1 tabular-nums opacity-80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="opacity-95">{line}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="min-w-0" data-reveal>
          <QuoteForm fields={q.fields} whatsapp={c.business.whatsapp.number} message={q.message} labels={c.labels} />
        </div>
      </div>
    </section>
  );
}
