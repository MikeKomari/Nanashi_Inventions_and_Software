"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { monthly } from "../listing";
import type { Listing, PropertiContent } from "../schema";
import { ListingCard } from "../parts";

type Type = "all" | "jual" | "sewa";

/**
 * Listings with three filters: Jual / Sewa, area, and a price range (brackets from the content file, per type).
 * Everything happens on the page. "#listing-jual" or "#listing-sewa" in the address (the hero's buttons)
 * picks the type.
 */
export function Listings({ listings, labels }: { listings: PropertiContent["listings"]; labels: PropertiContent["labels"] }) {
  const ids = useId();
  const [type, setType] = useState<Type>("all");
  const [area, setArea] = useState("");
  const [range, setRange] = useState("");

  useEffect(() => {
    const fromHash = () => {
      const m = /^#listing-(jual|sewa)$/.exec(window.location.hash);
      if (m) {
        setType(m[1] as Type);
        setRange("");
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const areas = useMemo(() => [...new Set(listings.items.map((l) => l.area))].sort((a, b) => a.localeCompare(b, "id")), [listings.items]);
  const brackets = type === "all" ? [] : listings.priceRanges[type];
  const bracket = range === "" ? undefined : brackets[Number(range)]; // Number("") is 0, so check first

  const shown = listings.items.filter((l: Listing) => {
    if (type !== "all" && l.type !== type) return false;
    if (area && l.area !== area) return false;
    if (bracket) {
      const v = l.type === "sewa" ? monthly(l) : l.price;
      if (bracket.min !== undefined && v < bracket.min) return false;
      if (bracket.max !== undefined && v >= bracket.max) return false;
    }
    return true;
  });
  const filtered = type !== "all" || area !== "" || range !== "";
  const reset = () => {
    setType("all");
    setArea("");
    setRange("");
  };

  const chip = "inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] font-bold data-[on=true]:border-properti-accent data-[on=true]:bg-properti-accent data-[on=true]:text-properti-on-accent border-properti-text/20 bg-properti-panel";
  const select = "min-h-11 w-full rounded-full border border-properti-text/20 bg-properti-panel px-4 text-[15px] font-semibold disabled:opacity-60";

  return (
    <>
      <div className="mt-8 grid gap-3 rounded-properti bg-properti-panel/70 p-3 sm:grid-cols-[auto_1fr_1fr] sm:items-end sm:p-4">
        <div role="radiogroup" aria-label={`${labels.sale} / ${labels.rent}`} className="flex gap-2">
          {(["all", "jual", "sewa"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={type === t}
              data-on={type === t}
              onClick={() => {
                setType(t);
                setRange(""); // brackets differ between sale and rent
              }}
              className={chip}
            >
              {t === "all" ? labels.all : t === "jual" ? labels.sale : labels.rent}
            </button>
          ))}
        </div>
        <label className="grid gap-1 text-[13px] font-bold tracking-[0.04em] text-properti-muted uppercase" htmlFor={`${ids}-area`}>
          {labels.area}
          <select id={`${ids}-area`} className={`${select} tracking-normal text-properti-text normal-case`} value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">{labels.allAreas}</option>
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-[13px] font-bold tracking-[0.04em] text-properti-muted uppercase" htmlFor={`${ids}-price`}>
          {labels.priceRange}
          <select id={`${ids}-price`} className={`${select} tracking-normal text-properti-text normal-case`} value={range} disabled={type === "all"} onChange={(e) => setRange(e.target.value)}>
            <option value="">{type === "all" ? labels.pickTypeFirst : labels.allPrices}</option>
            {brackets.map((b, i) => (
              <option key={b.label} value={String(i)}>
                {b.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 flex min-h-11 items-center justify-between gap-3">
        <p role="status" className="font-bold">
          {labels.count.replace("{n}", String(shown.length))}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-properti-accent underline decoration-properti-accent/30 underline-offset-4">
            <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
            {labels.reset}
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p className="properti-fade mt-4 rounded-properti border border-dashed border-properti-text/25 p-8 text-center text-properti-muted">{labels.none}</p>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l) => (
            <li key={l.code} className="properti-fade">
              <ListingCard l={l} labels={labels} sizes="(min-width: 1180px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" />
            </li>
          ))}
        </ul>
      )}
      <p className="mt-6 text-center text-[14px] text-properti-muted">{labels.sampleNote}</p>
    </>
  );
}
