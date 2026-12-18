import { Check } from "lucide-react";
import { formatPrice } from "../../shared/format";
import type { WarungContent } from "../schema";
import { container, Photo, SectionHead } from "../parts";
import { Qty } from "./Qty";

/** Optional: "paket hemat" on the leaf-green band. Packages go into the same cart as menu items. */
export function Packages({ c }: { c: WarungContent }) {
  const p = c.packages!;
  return (
    <section id="paket" aria-labelledby="paket-title" className="warung-leaf scroll-mt-2 py-14 text-warung-on-leaf sm:py-20">
      <div className={container}>
        <SectionHead tag={p.tag} title={p.title} id="paket-title" onLeaf>
          {p.intro && <p className="mt-4 text-[17px] opacity-90">{p.intro}</p>}
        </SectionHead>
        <ul className="warung-scroll-x -mx-4 mt-8 flex scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {p.items.map((pk, i) => (
            <li key={pk.id} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex w-[82%] shrink-0 flex-col overflow-hidden rounded-warung bg-warung-panel text-warung-text sm:w-auto">
              <div className="flex flex-1 flex-col p-5">
                {/* A photo is optional and small, so packages with and without one keep the same shape. */}
                <div className="flex items-center gap-3.5">
                  {pk.photo && <Photo photo={pk.photo} sizes="72px" className="size-[72px] shrink-0 rounded-[14px]" />}
                  <h3 className="text-[24px]">{pk.name}</h3>
                </div>
                <ul className="mt-3 space-y-1 text-[15px] text-warung-muted">
                  {pk.includes.map((line) => (
                    <li key={line} className="flex gap-2">
                      <Check size={18} strokeWidth={2.5} aria-hidden="true" className="mt-0.5 shrink-0 text-warung-leaf" />
                      {line}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <p className="font-warung-display text-[26px] font-semibold text-warung-accent tabular-nums">{formatPrice(pk.price)}</p>
                  <Qty id={pk.id} name={pk.name} labels={c.labels} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
