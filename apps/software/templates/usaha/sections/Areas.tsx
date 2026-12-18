import { MapPin } from "lucide-react";
import type { UsahaContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Areas({ areas, n }: { areas: NonNullable<UsahaContent["areas"]>; n: number }) {
  return (
    <section aria-labelledby="area-title" className={`${container} py-14 sm:py-20`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <SectionHead n={n} tag={areas.tag} title={areas.title} id="area-title">
          {areas.body && <p className="mt-4 text-[17px] text-usaha-muted">{areas.body}</p>}
        </SectionHead>
        <ul className="flex flex-wrap gap-2" data-reveal>
          {areas.items.map((a) => (
            <li key={a} className="inline-flex min-h-11 items-center gap-1.5 border border-usaha-line bg-usaha-panel px-3.5 font-medium">
              <MapPin size={16} strokeWidth={2} aria-hidden="true" className="text-usaha-muted" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
