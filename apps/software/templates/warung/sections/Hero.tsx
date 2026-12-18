import { ArrowDown } from "lucide-react";
import type { WarungContent } from "../schema";
import { container, Photo, Pill } from "../parts";
import { TodaySpecial } from "./TodaySpecial";

export function Hero({ c }: { c: WarungContent }) {
  const items = [...c.menu.categories.flatMap((cat) => cat.items), ...(c.packages?.items ?? [])];
  return (
    <section aria-labelledby="hero-title" className={`${container} pt-6 pb-12 sm:pt-10 sm:pb-20`}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <Pill className="warung-rise">{c.hero.tag}</Pill>
          <h1 id="hero-title" className="warung-rise mt-4 text-[42px] sm:text-[60px] lg:text-[66px]" style={{ "--i": 1 } as React.CSSProperties}>
            {c.hero.title}
          </h1>
          <p className="warung-rise mt-5 max-w-[32rem] text-[17px] text-warung-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
            {c.hero.lead}
          </p>
          <div className="warung-rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <a href="#menu" className="warung-lift inline-flex min-h-12 items-center gap-2 rounded-full bg-warung-accent px-6 text-[16px] font-extrabold text-warung-on-accent">
              {c.labels.seeMenu}
              <ArrowDown size={18} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="relative">
          <Photo
            photo={c.hero.photo}
            lcp
            sizes="(min-width: 1160px) 520px, (min-width: 1024px) 46vw, 92vw"
            className="aspect-[4/3] rounded-warung"
          />
          {c.today && (
            <div className="relative z-10 mx-3 -mt-10 sm:mx-6">
              <TodaySpecial
                today={c.today}
                timeZone={c.business.timeZone}
                items={Object.fromEntries(items.map((i) => [i.id, { name: i.name, price: i.price }]))}
                labels={c.labels}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
