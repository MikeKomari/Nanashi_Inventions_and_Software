import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { formatTime } from "../../shared/format";
import type { WarungContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Location({ c, chatHref }: { c: WarungContent; chatHref: string }) {
  const { business, labels, location } = c;
  return (
    <section id="lokasi" aria-labelledby="lokasi-title" className={`${container} scroll-mt-2 py-14 pb-28 sm:py-20 sm:pb-28`}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <SectionHead tag={location.tag} title={location.title} id="lokasi-title">
          {location.notes.length > 0 && (
            <ul className="mt-5 space-y-1.5 text-warung-muted">
              {location.notes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
          )}
        </SectionHead>
        <div data-reveal className="grid gap-5 rounded-warung bg-warung-panel p-5 sm:grid-cols-2 sm:p-7">
          <div>
            <address className="not-italic">
              {business.address.lines.map((l) => (
                <span key={l} className="block font-bold">
                  {l}
                </span>
              ))}
            </address>
            <a href={business.address.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-extrabold text-warung-accent underline decoration-warung-accent/30 underline-offset-4">
              <MapPin size={18} strokeWidth={2.5} aria-hidden="true" />
              {labels.openMap}
            </a>
          </div>
          <div>
            <p className="font-warung-display text-[19px] font-semibold">{labels.hours}</p>
            <dl className="mt-1">
              {business.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4 py-1">
                  <dt>{h.label}</dt>
                  <dd className="font-bold tabular-nums">
                    {formatTime(h.opens)}–{formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <a href={chatHref} target="_blank" rel="noopener noreferrer" className="warung-lift inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 border-warung-text/20 px-6 font-extrabold sm:col-span-2">
            <WhatsAppIcon size={20} />
            {labels.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
