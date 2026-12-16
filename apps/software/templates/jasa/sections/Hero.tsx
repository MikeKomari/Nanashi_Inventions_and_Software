import { ArrowDown } from "lucide-react";
import type { JasaContent } from "../schema";
import { container, Label, Photo } from "../parts";
import { OpenToday } from "./OpenToday";

/** Headline and today's hours on the left; the photo on a ticket-like frame with the drawn stripe on the right. */
export function Hero({ c }: { c: JasaContent }) {
  return (
    <section aria-labelledby="hero-title" className={`${container} pt-4 pb-12 sm:pt-8 sm:pb-20`}>
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <Label className="jasa-rise">{c.hero.tag}</Label>
          <h1 id="hero-title" className="jasa-rise mt-4 text-[40px] sm:text-[64px] lg:text-[72px]" style={{ "--i": 1 } as React.CSSProperties}>
            {c.hero.title}
          </h1>
          <p className="jasa-rise mt-5 max-w-[32rem] text-[17px] text-jasa-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
            {c.hero.lead}
          </p>
          <div className="jasa-rise mt-6" style={{ "--i": 3 } as React.CSSProperties}>
            <OpenToday hours={c.business.hours} timeZone={c.business.timeZone} labels={c.labels} />
          </div>
          <div className="jasa-rise mt-7 flex flex-wrap items-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
            <a
              href="#booking"
              className="jasa-lift inline-flex min-h-12 items-center rounded-full bg-jasa-accent px-6 text-[15px] font-bold text-jasa-on-accent"
            >
              {c.labels.book}
            </a>
            <a
              href="#layanan"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-jasa-text/25 px-6 text-[15px] font-bold transition-colors hover:border-jasa-text/60"
            >
              {c.labels.seeServices}
              <ArrowDown size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="jasa-stripe absolute inset-y-6 -right-2 w-5 rounded-full sm:-right-3 sm:w-6" aria-hidden="true" />
          <Photo
            photo={c.hero.photo}
            lcp
            sizes="(min-width: 1160px) 470px, (min-width: 1024px) 42vw, 92vw"
            className="aspect-[4/5] rounded-jasa border-[6px] border-jasa-panel shadow-[0_24px_48px_-28px_rgb(0_0_0/0.5)] sm:aspect-[5/6]"
          />
        </div>
      </div>
    </section>
  );
}
