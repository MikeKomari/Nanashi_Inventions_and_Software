"use client";

import { ShoppingBag, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { useCartContext } from "../../shared/cart";
import { formatPrice } from "../../shared/format";
import { waField, waLink, waMessage } from "../../shared/whatsapp";
import type { WarungContent } from "../schema";
import { Qty } from "./Qty";

const count = (tpl: string, n: number) => tpl.replace("{n}", String(n));

/** Header button: the bag with a count. Opens the cart sheet. */
export function CartButton({ label }: { label: string }) {
  const { count: n, setOpen } = useCartContext();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`${label} (${n})`}
      className="warung-press relative grid size-11 place-items-center rounded-full bg-warung-panel text-warung-text"
    >
      <ShoppingBag size={22} strokeWidth={2} aria-hidden="true" />
      {n > 0 && (
        <span key={n} className="warung-pop absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-warung-accent px-1 text-[12px] font-extrabold text-warung-on-accent tabular-nums">
          {n}
        </span>
      )}
    </button>
  );
}

/** Phones and desktop: a bar fixed to the bottom once something is in the cart. */
export function CartBar({ labels }: { labels: WarungContent["labels"] }) {
  const { count: n, total, setOpen } = useCartContext();
  const shown = n > 0;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 sm:p-4">
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-shown={shown}
        aria-hidden={!shown}
        tabIndex={shown ? 0 : -1}
        className="warung-bar pointer-events-auto flex min-h-14 w-full max-w-md items-center justify-between gap-3 rounded-full bg-warung-text px-5 text-warung-bg shadow-[0_14px_34px_-12px_rgb(0_0_0/0.6)]"
      >
        <span className="flex items-center gap-2.5 font-extrabold">
          <ShoppingBag size={20} strokeWidth={2} aria-hidden="true" />
          {count(labels.itemCount, n)} · <span className="tabular-nums">{formatPrice(total)}</span>
        </span>
        <span className="font-extrabold">{labels.viewCart} →</span>
      </button>
    </div>
  );
}

type Method = "pickup" | "delivery";

/** The cart as a sheet (bottom sheet on phones, side panel on desktop) with the order form. */
export function CartSheet({ c }: { c: WarungContent }) {
  const { lines, catalog, total, count: n, open, setOpen } = useCartContext();
  const ref = useRef<HTMLDialogElement>(null);
  const ids = useId();
  const [method, setMethod] = useState<Method>("pickup");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const L = c.labels;
  const M = c.message;

  // The native dialog gives a focus trap, Esc to close and a backdrop for free.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const delivery = c.delivery.enabled && method === "delivery";
  const ready = n > 0 && name.trim() !== "" && (!delivery || (area.trim() !== "" && address.trim() !== ""));
  const entries = Object.entries(lines);
  const href = ready
    ? waLink(
        c.business.whatsapp.number,
        waMessage([
          M.intro,
          entries.map(([id, q]) => `${q}x ${catalog[id]!.name} (${formatPrice(catalog[id]!.price * q)})`),
          [waField(M.total, formatPrice(total))],
          [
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

  const input = "min-h-12 w-full rounded-[12px] border-2 border-warung-text/15 bg-warung-bg px-3.5 text-[16px] placeholder:text-warung-muted";
  const choice = "warung-press flex min-h-12 flex-1 items-center justify-center rounded-full border-2 px-3 font-extrabold data-[on=true]:border-warung-accent data-[on=true]:bg-warung-accent data-[on=true]:text-warung-on-accent border-warung-text/15";

  return (
    <dialog
      ref={ref}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === ref.current && setOpen(false)}
      aria-labelledby={`${ids}-title`}
      className="warung-sheet m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-[26px] bg-warung-panel p-0 text-warung-text sm:mr-0 sm:ml-auto sm:h-dvh sm:max-h-none sm:w-[440px] sm:rounded-none sm:rounded-l-[26px]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-warung-text/10 bg-warung-panel px-5 py-3">
        <h2 id={`${ids}-title`} className="text-[24px]">
          {L.cartTitle}
        </h2>
        <button type="button" onClick={() => setOpen(false)} aria-label={L.close} className="grid size-11 place-items-center rounded-full hover:bg-warung-text/5">
          <X size={22} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div className="px-5 pt-2 pb-6">
        {n === 0 ? (
          <p className="py-8 text-center text-warung-muted">{L.empty}</p>
        ) : (
          <>
            <ul className="divide-y divide-warung-text/10">
              {entries.map(([id, q]) => (
                <li key={id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-bold">{catalog[id]!.name}</p>
                    <p className="text-[14px] text-warung-muted tabular-nums">{formatPrice(catalog[id]!.price * q)}</p>
                  </div>
                  <Qty id={id} name={catalog[id]!.name} labels={L} />
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-baseline justify-between border-t-2 border-dashed border-warung-text/15 pt-3">
              <span className="font-bold">{L.total}</span>
              <span className="font-warung-display text-[26px] font-semibold text-warung-accent tabular-nums">{formatPrice(total)}</span>
            </p>

            {c.delivery.enabled && (
              <div role="radiogroup" aria-label={M.method} className="mt-5 flex gap-2">
                {(["pickup", "delivery"] as const).map((m) => (
                  <button key={m} type="button" role="radio" aria-checked={method === m} data-on={method === m} onClick={() => setMethod(m)} className={choice}>
                    {m === "pickup" ? L.pickup : L.delivery}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 grid gap-3">
              {delivery && (
                <>
                  <label className="grid gap-1.5 text-[15px] font-bold">
                    {L.deliveryArea}
                    <input className={input} value={area} onChange={(e) => setArea(e.target.value)} placeholder={L.deliveryAreaPlaceholder} />
                  </label>
                  <label className="grid gap-1.5 text-[15px] font-bold">
                    {L.address}
                    <textarea className={`${input} py-3`} rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder={L.addressPlaceholder} autoComplete="street-address" />
                  </label>
                  <p className="-mt-1 text-[14px] text-warung-muted">{L.deliveryNote}</p>
                </>
              )}
              <label className="grid gap-1.5 text-[15px] font-bold">
                {L.name}
                <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder={L.namePlaceholder} autoComplete="given-name" />
              </label>
              <label className="grid gap-1.5 text-[15px] font-bold">
                {L.note}
                <input className={input} value={note} onChange={(e) => setNote(e.target.value)} placeholder={L.notePlaceholder} />
              </label>
            </div>

            <div className="mt-5">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="warung-press inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-warung-accent px-6 text-[16px] font-extrabold text-warung-on-accent">
                  <WhatsAppIcon size={20} />
                  {L.send}
                </a>
              ) : (
                <button type="button" onClick={() => setTried(true)} className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-warung-text/10 px-6 text-[16px] font-extrabold text-warung-muted">
                  <WhatsAppIcon size={20} />
                  {L.send}
                </button>
              )}
              <p role="status" className="mt-2.5 text-center text-[14px] text-warung-muted">
                {tried && !ready ? L.missing : ""}
              </p>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
