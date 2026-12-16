"use client";

import { CalendarDays, Trash2 } from "lucide-react";
import { useId, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { useCartContext } from "../../shared/cart";
import { formatDate, formatDateShort, formatPrice } from "../../shared/format";
import { openDates, type WeeklyOpening } from "../../shared/schedule";
import { useBusinessNow } from "../../shared/useBusinessNow";
import { waField, waLink, waMessage } from "../../shared/whatsapp";
import type { BakeryContent } from "../schema";
import { Qty } from "./Qty";

type Method = "pickup" | "delivery";

/**
 * The order form, on the page (not a pop-up): what is in the cart, the date (the earliest follows the
 * longest lead time in the cart), pick-up or delivery, name and a note, then one WhatsApp message.
 */
export function PreOrder({ c }: { c: BakeryContent }) {
  const { lines, catalog, total, count: n, setQty, remove } = useCartContext();
  const now = useBusinessNow(c.business.timeZone);
  const ids = useId();
  const [date, setDate] = useState("");
  const [method, setMethod] = useState<Method>("pickup");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const L = c.labels;
  const M = c.message;

  const entries = Object.entries(lines);
  // The item that needs the most notice decides the earliest date.
  let lead = c.order.leadDays;
  let because: { name: string; days: number } | null = null;
  for (const [id] of entries) {
    const d = catalog[id]?.leadDays;
    if (d !== undefined && d > lead) {
      lead = d;
      because = { name: catalog[id]!.name, days: d };
    }
  }
  const dates = now ? openDates(c.business.hours as WeeklyOpening[], now.date, c.order.dates, lead) : [];
  const chosen = dates.includes(date) ? date : ""; // a date drops out when the cart needs more notice
  const paxIssues = entries.filter(([id, q]) => catalog[id]?.min !== undefined && q < catalog[id]!.min!);

  const delivery = c.order.delivery && method === "delivery";
  const ready = n > 0 && chosen !== "" && paxIssues.length === 0 && name.trim() !== "" && (!delivery || (area.trim() !== "" && address.trim() !== ""));
  const href = ready
    ? waLink(
        c.business.whatsapp.number,
        waMessage([
          M.intro,
          entries.map(([id, q]) => {
            const it = catalog[id]!;
            return it.min !== undefined ? `${it.name}: ${q} ${L.pax} (${formatPrice(it.price * q)})` : `${q}x ${it.name} (${formatPrice(it.price * q)})`;
          }),
          [waField(M.total, formatPrice(total))],
          [
            waField(M.date, formatDate(chosen)),
            waField(M.method, delivery ? L.delivery : L.pickup),
            delivery ? waField(M.area, area) : undefined,
            delivery ? waField(M.address, address) : undefined,
            waField(M.name, name),
            waField(M.note, note),
          ],
          M.outro,
        ]),
      )
    : undefined;

  const input = "min-h-12 w-full min-w-0 rounded-[14px] border-2 border-bakery-text/15 bg-bakery-bg/40 px-3.5 text-[16px] placeholder:text-bakery-muted";
  const choice = "bakery-press flex min-h-12 flex-1 items-center justify-center rounded-full border-2 px-3 font-bold border-bakery-text/15 data-[on=true]:border-bakery-accent data-[on=true]:bg-bakery-accent data-[on=true]:text-bakery-on-accent";
  const label = "grid min-w-0 gap-1.5 text-[15px] font-bold";

  return (
    <div className="mt-8 grid gap-6 rounded-bakery bg-bakery-panel p-4 sm:p-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:p-8">
      {/* What is in the order */}
      <div className="min-w-0">
        {n === 0 ? (
          <p className="rounded-[16px] border-2 border-dashed border-bakery-text/20 p-6 text-center text-bakery-muted">{L.empty}</p>
        ) : (
          <>
            <ul className="divide-y divide-bakery-text/10">
              {entries.map(([id, q]) => {
                const it = catalog[id]!;
                const isPax = it.min !== undefined;
                return (
                  <li key={id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{it.name}</p>
                      <p className="text-[14px] text-bakery-muted tabular-nums">{formatPrice(it.price * q)}</p>
                    </div>
                    {isPax ? (
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-2 text-[14px] font-bold">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={it.min}
                            value={q}
                            onChange={(e) => setQty(id, Number(e.target.value) || 1)}
                            aria-invalid={q < it.min!}
                            className="h-11 w-20 rounded-[12px] border-2 border-bakery-text/15 bg-bakery-bg/40 px-2 text-center text-[16px] tabular-nums aria-[invalid=true]:border-bakery-accent"
                          />
                          {L.pax}
                        </label>
                        <button type="button" onClick={() => remove(id)} aria-label={`${L.remove} ${it.name}`} className="grid size-11 place-items-center rounded-full text-bakery-muted hover:bg-bakery-text/5">
                          <Trash2 size={18} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <Qty id={id} name={it.name} labels={L} />
                    )}
                  </li>
                );
              })}
            </ul>
            {paxIssues.map(([id]) => (
              <p key={id} className="mt-2 rounded-[12px] bg-bakery-butter px-3 py-2 text-[14px] font-bold text-bakery-on-butter">
                {L.paxBelow.replace("{item}", catalog[id]!.name).replace("{n}", String(catalog[id]!.min))}
              </p>
            ))}
            <p className="mt-3 flex items-baseline justify-between border-t-2 border-dashed border-bakery-text/15 pt-3">
              <span className="font-bold">{L.total}</span>
              <span className="font-bakery-display text-[28px] text-bakery-accent tabular-nums">{formatPrice(total)}</span>
            </p>
          </>
        )}
      </div>

      {/* When, how, who */}
      <div className="grid min-w-0 content-start gap-4">
        <fieldset className="min-w-0">
          <legend className="flex items-center gap-2 text-[15px] font-bold">
            <CalendarDays size={18} strokeWidth={2} aria-hidden="true" />
            {L.date}
          </legend>
          {dates.length > 0 && (
            <p className="mt-1 text-[14px] text-bakery-muted">
              {L.earliest.replace("{date}", formatDate(dates[0]!))}
              {because && ` ${L.earliestBecause.replace("{item}", because.name).replace("{n}", String(because.days))}`}
            </p>
          )}
          <div role="radiogroup" aria-label={L.date} className="bakery-scroll-x -mx-4 mt-2 flex min-h-[64px] scroll-px-4 gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {dates.map((d) => {
              const [wd, day, mon] = formatDateShort(d).replace(",", "").split(" ");
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={chosen === d}
                  aria-label={formatDate(d)}
                  data-on={chosen === d}
                  onClick={() => setDate(d)}
                  className="bakery-press grid min-h-16 w-16 shrink-0 place-items-center rounded-[16px] border-2 border-bakery-text/15 py-1.5 leading-tight data-[on=true]:border-bakery-accent data-[on=true]:bg-bakery-accent data-[on=true]:text-bakery-on-accent"
                >
                  <span className="text-[12px] font-bold uppercase">{wd}</span>
                  <span className="text-[20px] font-bold tabular-nums">{day}</span>
                  <span className="text-[12px]">{mon}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {c.order.delivery && (
          <div role="radiogroup" aria-label={M.method} className="flex gap-2">
            {(["pickup", "delivery"] as const).map((m) => (
              <button key={m} type="button" role="radio" aria-checked={method === m} data-on={method === m} onClick={() => setMethod(m)} className={choice}>
                {m === "pickup" ? L.pickup : L.delivery}
              </button>
            ))}
          </div>
        )}
        {delivery && (
          <>
            <label className={label}>
              {L.deliveryArea}
              <input className={input} value={area} onChange={(e) => setArea(e.target.value)} placeholder={L.deliveryAreaPlaceholder} />
            </label>
            <label className={label}>
              {L.address}
              <textarea className={`${input} py-3`} rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder={L.addressPlaceholder} autoComplete="street-address" />
            </label>
            <p className="-mt-2 text-[14px] text-bakery-muted">{L.deliveryNote}</p>
          </>
        )}
        <label className={label} htmlFor={`${ids}-name`}>
          {L.name}
          <input id={`${ids}-name`} className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder={L.namePlaceholder} autoComplete="given-name" />
        </label>
        <label className={label}>
          {L.note}
          <input className={input} value={note} onChange={(e) => setNote(e.target.value)} placeholder={L.notePlaceholder} />
        </label>

        <div>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="bakery-press inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-bakery-accent px-6 text-[16px] font-bold text-bakery-on-accent">
              <WhatsAppIcon size={20} />
              {L.send}
            </a>
          ) : (
            <button type="button" onClick={() => setTried(true)} className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-bakery-text/10 px-6 text-[16px] font-bold text-bakery-muted">
              <WhatsAppIcon size={20} />
              {L.send}
            </button>
          )}
          <p role="status" className="mt-2.5 text-center text-[14px] text-bakery-muted">
            {tried && !ready ? L.missing : L.confirmNote}
          </p>
        </div>
      </div>
    </div>
  );
}
