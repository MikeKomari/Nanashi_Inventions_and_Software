"use client";

import { Minus, Plus } from "lucide-react";
import { useCartContext } from "../../shared/cart";

/** "Tambah" until the item is in the cart, then − n +. 44 px high, for a thumb. */
export function Qty({ id, name, labels }: { id: string; name: string; labels: { add: string; decrease: string; increase: string } }) {
  const { lines, add, setQty } = useCartContext();
  const qty = lines[id] ?? 0;
  if (qty === 0) {
    return (
      <button type="button" onClick={() => add(id)} aria-label={`${labels.add} ${name}`} className="bakery-press inline-flex h-11 items-center gap-1.5 rounded-full bg-bakery-accent px-4 text-[15px] font-bold text-bakery-on-accent">
        <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
        {labels.add}
      </button>
    );
  }
  return (
    <div className="inline-flex h-11 items-center rounded-full border-2 border-bakery-accent bg-bakery-panel" role="group" aria-label={name}>
      <button type="button" onClick={() => setQty(id, qty - 1)} aria-label={`${labels.decrease} ${name}`} className="bakery-press grid h-11 w-11 place-items-center text-bakery-accent">
        <Minus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span key={qty} className="bakery-pop min-w-6 text-center font-bold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => add(id)} aria-label={`${labels.increase} ${name}`} className="bakery-press grid h-11 w-11 place-items-center text-bakery-accent">
        <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
}
