import { Check } from "lucide-react";
import { formatPrice } from "../../shared/format";
import type { BakeryContent } from "../schema";
import { container, Photo, Sticker } from "../parts";
import { ChoosePackage } from "./ChoosePackage";

/** Catering packages on the cocoa band: price per pax, the minimum, and what is in the box. */
export function Catering({ c, catering }: { c: BakeryContent; catering: NonNullable<BakeryContent["catering"]> }) {
  const L = c.labels;
  return (
    <section id="katering" aria-labelledby="katering-title" className="bakery-scallop-top scroll-mt-4 bg-bakery-cocoa text-bakery-on-cocoa">
      <div className={`${container} py-14 sm:py-20`}>
        <div className="max-w-[40rem]" data-reveal>
          <Sticker>{catering.tag}</Sticker>
          <h2 id="katering-title" className="mt-4 text-[36px] sm:text-[50px]">
            {catering.title}
          </h2>
          {catering.intro && <p className="mt-4 text-[17px] opacity-90">{catering.intro}</p>}
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {catering.items.map((p, i) => (
            <li key={p.id} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <article className="flex h-full flex-col overflow-hidden rounded-bakery bg-bakery-panel text-bakery-text">
                {p.photo && <Photo photo={p.photo} sizes="(min-width: 1160px) 360px, (min-width: 768px) 31vw, 92vw" className="bakery-scallop-bottom aspect-[3/2]" />}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[20px]">{p.name}</h3>
                  <p className="mt-1">
                    <span className="font-bakery-display text-[26px] text-bakery-accent tabular-nums">{formatPrice(p.pricePerPax)}</span>
                    <span className="text-bakery-muted"> {L.perPax}</span>
                  </p>
                  <p className="text-[14px] font-bold text-bakery-muted">
                    {L.minPax.replace("{n}", String(p.minPax))}
                    {p.leadDays !== undefined && p.leadDays > c.order.leadDays && ` · ${L.leadTag.replace("{n}", String(p.leadDays))}`}
                  </p>
                  <ul className="mt-3 mb-5 grid gap-1.5 text-[15px]">
                    {p.includes.map((x) => (
                      <li key={x} className="flex items-start gap-2">
                        <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-bakery-accent" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <ChoosePackage id={p.id} min={p.minPax} name={p.name} labels={L} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
