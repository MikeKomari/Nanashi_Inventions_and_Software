import { MapPin } from "lucide-react";
import { formatTime, formatWhatsAppDisplay } from "../../shared/format";
import type { Credit } from "../../shared/kind";
import type { PropertiContent } from "../schema";
import { container } from "../parts";

export function Footer({ c, chatHref, credit }: { c: PropertiContent; chatHref: string; credit?: Credit }) {
  const { business, labels } = c;
  const year = new Date().getFullYear();
  const head = "text-[13px] font-bold tracking-[0.08em] text-properti-muted uppercase";
  return (
    <footer id="kontak" className="scroll-mt-4 border-t border-properti-text/10">
      <div className={`${container} grid gap-8 py-12 sm:grid-cols-[1.3fr_1fr_1fr]`}>
        <div>
          <p className="font-properti-serif text-[30px] leading-tight">{business.name}</p>
          <p className="mt-2 max-w-[24rem] text-properti-muted">{c.footer.note ?? business.tagline}</p>
          <a href={chatHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-bold underline decoration-properti-text/30 underline-offset-4">
            WhatsApp {formatWhatsAppDisplay(business.whatsapp.number)}
          </a>
        </div>
        <div className="text-[15px]">
          <p className={head}>{labels.address}</p>
          <address className="mt-2 not-italic">
            {business.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <a href={business.address.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1.5 underline decoration-properti-text/30 underline-offset-4">
            <MapPin size={16} strokeWidth={2} aria-hidden="true" />
            {labels.openMap}
          </a>
        </div>
        <div className="text-[15px]">
          <p className={head}>{labels.hours}</p>
          <dl className="mt-2">
            {business.hours.map((h) => (
              <div key={h.label}>
                <dt className="inline">{h.label}: </dt>
                <dd className="inline tabular-nums">
                  {formatTime(h.opens)}–{formatTime(h.closes)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-properti-text/10 py-4 text-sm text-properti-muted`}>
        <p>
          © {year} {business.name}
        </p>
        {credit && (
          <a href={credit.href} className="inline-flex min-h-11 items-center underline decoration-current/40 underline-offset-4">
            {credit.label}
          </a>
        )}
      </div>
    </footer>
  );
}
