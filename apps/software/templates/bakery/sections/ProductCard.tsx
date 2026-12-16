"use client";

import { Clock } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "../../shared/format";
import type { BakeryContent, BakeryProduct } from "../schema";
import { sizeKey, sizeName } from "../keys";
import { Photo } from "../parts";
import { Qty } from "./Qty";

/** One product: photo, sizes to pick from, the price of the chosen size, and + / −. */
export function ProductCard({ p, labels, defaultLead }: { p: BakeryProduct; labels: BakeryContent["labels"]; defaultLead: number }) {
  const [i, setI] = useState(0);
  const s = p.sizes[i]!;
  const longer = p.leadDays !== undefined && p.leadDays > defaultLead;
  return (
    <article className="bakery-card flex h-full flex-col overflow-hidden rounded-bakery bg-bakery-panel">
      {p.photo && (
        <div className="relative">
          <Photo photo={p.photo} sizes="(min-width: 1160px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="bakery-scallop-bottom aspect-[4/3]" />
          {longer && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-bakery-butter px-2.5 py-1 text-[12px] font-bold text-bakery-on-butter">
              <Clock size={13} strokeWidth={2.5} aria-hidden="true" />
              {labels.leadTag.replace("{n}", String(p.leadDays))}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-[19px]">{p.name}</h3>
        {p.description && <p className="mt-1 text-[15px] text-bakery-muted">{p.description}</p>}
        {!p.photo && longer && <p className="mt-1 text-[14px] font-bold">{labels.leadTag.replace("{n}", String(p.leadDays))}</p>}
        {p.sizes.length > 1 && (
          <div role="radiogroup" aria-label={`${labels.size}: ${p.name}`} className="mt-3 flex flex-wrap gap-2">
            {p.sizes.map((sz, j) => (
              <button
                key={sz.label}
                type="button"
                role="radio"
                aria-checked={i === j}
                data-on={i === j}
                onClick={() => setI(j)}
                className="bakery-press min-h-11 rounded-full border-2 border-bakery-text/15 px-3.5 text-[14px] font-bold data-[on=true]:border-bakery-text data-[on=true]:bg-bakery-text data-[on=true]:text-bakery-panel"
              >
                {sz.label}
              </button>
            ))}
          </div>
        )}
        {p.note && <p className="mt-3 text-[14px] text-bakery-muted italic">{p.note}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="font-bakery-display text-[24px] text-bakery-accent tabular-nums">{formatPrice(s.price)}</p>
          <Qty id={sizeKey(p.id, i)} name={sizeName(p, i)} labels={labels} />
        </div>
      </div>
    </article>
  );
}
