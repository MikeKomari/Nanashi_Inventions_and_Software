import { formatWhatsAppDisplay } from "../../shared/format";
import type { Credit } from "../../shared/kind";
import type { JasaContent } from "../schema";
import { container, Stripe } from "../parts";

export function Footer({ c, orderHref, credit }: { c: JasaContent; orderHref: string; credit?: Credit }) {
  const { business } = c;
  const year = new Date().getFullYear();
  return (
    <footer className="bg-jasa-band text-jasa-on-band">
      <Stripe />
      <div className={`${container} flex flex-wrap items-end justify-between gap-6 py-10`}>
        <div>
          <p className="jasa-wide text-[26px] leading-none">{business.name}</p>
          <p className="mt-3 max-w-[26rem] opacity-85">{c.footer.note ?? business.tagline}</p>
        </div>
        <a href={orderHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline decoration-current/40 underline-offset-4">
          {c.labels.whatsapp} {formatWhatsAppDisplay(business.whatsapp.number)}
        </a>
      </div>
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-current/20 py-4 text-sm opacity-85`}>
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
