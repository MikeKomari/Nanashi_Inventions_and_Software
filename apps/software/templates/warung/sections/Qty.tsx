"use client";

import { Minus, Plus } from "lucide-react";
import { useCartContext } from "../../shared/cart";

/** "Tambah" until the item is in the cart, then − n +. Big enough for a thumb (44 px). */
export function Qty({ id, name, labels, size = "md" }: { id: string; name: string; labels: { add: string; decrease: string; increase: string }; size?: "md" | "lg" }) {
  const { lines, add, setQty } = useCartContext();
  const qty = lines[id] ?? 0;
  const h = size === "lg" ? "h-12" : "h-11";
  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => add(id)}
        aria-label={`${labels.add} ${name}`}
        className={`warung-press inline-flex ${h} items-center gap-1.5 rounded-full bg-warung-accent px-4 text-[15px] font-extrabold text-warung-on-accent`}
      >
        <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
        {labels.add}
      </button>
    );
  }
  return (
    <div className={`inline-flex ${h} items-center rounded-full border-2 border-warung-accent bg-warung-panel`} role="group" aria-label={name}>
      <button type="button" onClick={() => setQty(id, qty - 1)} aria-label={`${labels.decrease} ${name}`} className={`warung-press grid ${h} w-11 place-items-center text-warung-accent`}>
        <Minus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span key={qty} className="warung-pop min-w-6 text-center font-extrabold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" onClick={() => add(id)} aria-label={`${labels.increase} ${name}`} className={`warung-press grid ${h} w-11 place-items-center text-warung-accent`}>
        <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
}
