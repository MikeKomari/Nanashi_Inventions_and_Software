import { Check } from "lucide-react";
import type { KelasContent } from "../schema";
import { container, Hand, SectionHead } from "../parts";

export function Bring({ bring }: { bring: NonNullable<KelasContent["bring"]> }) {
  return (
    <section id="bawa" aria-labelledby="bawa-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <SectionHead tag={bring.tag} title={bring.title} id="bawa-title" swatch="tomato">
          {bring.note && <Hand className="mt-4 -rotate-1">{bring.note}</Hand>}
        </SectionHead>
        <ul className="grid gap-2 rounded-kelas border-2 border-dashed border-kelas-text/30 bg-kelas-panel p-5 sm:grid-cols-2">
          {bring.items.map((x) => (
            <li key={x} className="flex items-start gap-2">
              <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0" />
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
