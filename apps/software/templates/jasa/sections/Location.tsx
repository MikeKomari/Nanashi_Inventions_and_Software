import { MapPin } from "lucide-react";
import { formatTime } from "../../shared/format";
import type { JasaContent } from "../schema";
import { container, SectionHead, WaButton } from "../parts";

export function Location({ c, orderHref }: { c: JasaContent; orderHref: string }) {
  const { business, labels, location } = c;
  return (
    <section id="lokasi" aria-labelledby="lokasi-title" className={`${container} scroll-mt-4 py-12 sm:py-20`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <SectionHead tag={location.tag} title={location.title} id="lokasi-title">
          {location.notes.length > 0 && (
            <ul className="mt-5 space-y-1.5 text-jasa-muted">
              {location.notes.map((n) => (
                <li key={n} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-jasa-accent" />
                  {n}
                </li>
              ))}
            </ul>
          )}
        </SectionHead>
        <div data-reveal className="jasa-ticket grid gap-6 p-5 sm:grid-cols-2 sm:p-7" style={{ "--notch": "calc(100% - 92px)" } as React.CSSProperties}>
          <div>
            <p className="jasa-wide text-[12px] text-jasa-muted">{labels.address}</p>
            <address className="mt-2 not-italic">
              {business.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              href={business.address.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold text-jasa-accent underline decoration-jasa-accent/30 underline-offset-4"
            >
              <MapPin size={18} strokeWidth={2} aria-hidden="true" />
              {labels.openMap}
            </a>
          </div>
          <div>
            <p className="jasa-wide text-[12px] text-jasa-muted">{labels.hours}</p>
            <dl className="mt-2">
              {business.hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-4 border-b border-jasa-text/10 py-1.5">
                  <dt>{h.label}</dt>
                  <dd className="tabular-nums">
                    {formatTime(h.opens)}–{formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <WaButton href={orderHref} className="sm:col-span-2">
            {labels.whatsapp}
          </WaButton>
        </div>
      </div>
    </section>
  );
}
