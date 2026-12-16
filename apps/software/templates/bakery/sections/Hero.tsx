import { Clock } from "lucide-react";
import type { BakeryContent } from "../schema";
import { button, container, ghost, Photo, Sticker } from "../parts";

/** The signature cake under a dome-shaped window, the lead time up front, and two ways in. */
export function Hero({ c }: { c: BakeryContent }) {
  return (
    <section aria-labelledby="hero-title" className={`${container} grid items-center gap-10 pt-6 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
      <div>
        <Sticker className="bakery-rise">{c.hero.tag}</Sticker>
        <h1 id="hero-title" className="bakery-rise mt-5 text-[46px] sm:text-[68px]" style={{ "--i": 1 } as React.CSSProperties}>
          {c.hero.title}
        </h1>
        <p className="bakery-rise mt-5 max-w-[32rem] text-[17px] text-bakery-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
          {c.hero.lead}
        </p>
        <div className="bakery-rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
          <a href="#produk" className={button}>
            {c.labels.seeProducts}
          </a>
          <a href="#pesan" className={ghost}>
            {c.labels.orderNow}
          </a>
        </div>
        {c.order.leadDays > 0 && (
          <p className="bakery-rise mt-6 inline-flex items-center gap-2 font-bold" style={{ "--i": 4 } as React.CSSProperties}>
            <Clock size={18} strokeWidth={2.25} aria-hidden="true" />
            {c.labels.leadTag.replace("{n}", String(c.order.leadDays))}
          </p>
        )}
      </div>
      <div className="relative mx-auto w-full max-w-[460px]">
        {/* The dome: a cake-cover shape, with a scalloped doily edge underneath. */}
        <Photo photo={c.hero.photo} lcp sizes="(min-width: 1024px) 460px, 88vw" className="aspect-[4/5] rounded-t-[999px] rounded-b-bakery" />
        <div aria-hidden="true" className="bakery-scallop-top absolute inset-x-[-12px] -bottom-3 h-7 bg-bakery-panel" />
      </div>
    </section>
  );
}
