import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { formatTime } from "../../shared/format";
import type { KelasContent } from "../schema";
import { container, Photo, SectionHead } from "../parts";

export function Location({ c, chatHref }: { c: KelasContent; chatHref: string }) {
  const { business, labels, location } = c;
  return (
    <section id="lokasi" aria-labelledby="lokasi-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead tag={location.tag} title={location.title} id="lokasi-title" swatch="sunflower">
            {location.notes.length > 0 && (
              <ul className="mt-5 space-y-1.5 text-kelas-muted">
                {location.notes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            )}
          </SectionHead>
          <div className="mt-6 grid gap-5 rounded-kelas border-2 border-kelas-text bg-kelas-panel p-5 sm:grid-cols-2">
            <div>
              <address className="not-italic">
                {business.address.lines.map((l) => (
                  <span key={l} className="block font-bold">
                    {l}
                  </span>
                ))}
              </address>
              <a href={business.address.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-2 underline-offset-4">
                <MapPin size={18} strokeWidth={2.25} aria-hidden="true" />
                {labels.openMap}
              </a>
            </div>
            <div>
              <p className="font-bold">{labels.hours}</p>
              <dl className="mt-1 text-[15px]">
                {business.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-3 py-0.5">
                    <dt>{h.label}</dt>
                    <dd className="font-bold whitespace-nowrap tabular-nums">
                      {formatTime(h.opens)}–{formatTime(h.closes)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <a href={chatHref} target="_blank" rel="noopener noreferrer" className="kelas-press inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 border-kelas-text px-6 font-bold sm:col-span-2">
              <WhatsAppIcon size={20} />
              {labels.whatsapp}
            </a>
          </div>
        </div>
        {location.photo && <Photo photo={location.photo} sizes="(min-width: 1024px) 540px, 92vw" className="aspect-[4/3] rounded-kelas border-2 border-kelas-text lg:aspect-[4/5]" />}
      </div>
    </section>
  );
}
