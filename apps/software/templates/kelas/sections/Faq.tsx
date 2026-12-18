import { Plus } from "lucide-react";
import type { KelasContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Faq({ faq }: { faq: NonNullable<KelasContent["faq"]> }) {
  return (
    <section id="tanya" aria-labelledby="tanya-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={faq.tag} title={faq.title} id="tanya-title" swatch="cobalt" />
      <div className="mt-8 grid max-w-[48rem] gap-3">
        {faq.items.map((f) => (
          <details key={f.q} className="group rounded-kelas border-2 border-kelas-text/15 bg-kelas-panel">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={20} strokeWidth={2.25} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-45" />
            </summary>
            <p className="px-4 pb-4 text-kelas-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
