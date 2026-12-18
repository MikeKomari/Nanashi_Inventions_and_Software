import type { PropertiContent } from "../schema";
import { button, container, ghost, Photo } from "../parts";

/** On the contour map: who we are, two doors (buy or rent) and one big photo. */
export function Hero({ c }: { c: PropertiContent }) {
  const areas = [...new Set(c.listings.items.map((l) => l.area))];
  const hasSale = c.listings.items.some((l) => l.type === "jual");
  const hasRent = c.listings.items.some((l) => l.type === "sewa");
  return (
    <section aria-labelledby="hero-title" className="properti-contours relative">
      <div className={`${container} grid items-center gap-10 pt-12 pb-4 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
        <div>
          <p className="properti-rise text-[13px] font-bold tracking-[0.1em] text-properti-muted uppercase">{c.hero.tag}</p>
          <h1 id="hero-title" className="properti-rise mt-4 text-[46px] sm:text-[68px]" style={{ "--i": 1 } as React.CSSProperties}>
            {c.hero.title}
          </h1>
          <p className="properti-rise mt-5 max-w-[32rem] text-[17px] text-properti-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
            {c.hero.lead}
          </p>
          <div className="properti-rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            {hasSale && (
              <a href="#listing-jual" className={button}>
                {c.labels.seeSale}
              </a>
            )}
            {hasRent && (
              <a href="#listing-sewa" className={hasSale ? ghost : button}>
                {c.labels.seeRent}
              </a>
            )}
          </div>
          {areas.length > 1 && (
            <p className="properti-rise mt-8 text-[15px] text-properti-muted" style={{ "--i": 4 } as React.CSSProperties}>
              <span className="font-bold text-properti-text">{c.labels.area}:</span> {areas.join(" · ")}
            </p>
          )}
        </div>
        <Photo photo={c.hero.photo} lcp sizes="(min-width: 1180px) 560px, (min-width: 1024px) 48vw, 92vw" className="aspect-[4/3] rounded-properti lg:aspect-[5/6]" />
      </div>
    </section>
  );
}
