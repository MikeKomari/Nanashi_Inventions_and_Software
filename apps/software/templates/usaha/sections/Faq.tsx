import { Plus } from "lucide-react";
import type { UsahaContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Faq({ faq, n }: { faq: NonNullable<UsahaContent["faq"]>; n: number }) {
  return (
    <section aria-labelledby="faq-title" className={`${container} pb-14 sm:pb-20`}>
      <SectionHead n={n} tag={faq.tag} title={faq.title} id="faq-title" />
      <div className="mt-8 border-t border-usaha-line">
        {faq.items.map((f) => (
          <details key={f.q} className="group border-b border-usaha-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={20} strokeWidth={2} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-[46rem] pb-5 text-usaha-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
