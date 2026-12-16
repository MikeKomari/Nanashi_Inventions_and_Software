"use client";

import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { useCartContext } from "../../shared/cart";
import { formatPrice } from "../../shared/format";
import type { BakeryContent } from "../schema";

/** Header link to the order form, with the item count. */
export function OrderLink({ label }: { label: string }) {
  const { count: n } = useCartContext();
  return (
    <a href="#pesan" className="bakery-press relative inline-flex min-h-11 items-center gap-2 rounded-full bg-bakery-accent px-4 text-[15px] font-bold text-bakery-on-accent">
      <ShoppingBag size={18} strokeWidth={2} aria-hidden="true" />
      {label}
      {n > 0 && (
        <span key={n} className="bakery-pop grid min-w-5 place-items-center rounded-full bg-bakery-butter px-1 text-[12px] text-bakery-on-butter tabular-nums">
          {n}
        </span>
      )}
    </a>
  );
}

/** A bar at the bottom once something is in the order, hidden while the order form itself is on screen. */
export function OrderBar({ labels }: { labels: BakeryContent["labels"] }) {
  const { count: n, total } = useCartContext();
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    const el = document.getElementById("pesan");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setFormInView(e!.isIntersecting), { rootMargin: "0px 0px -30% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const shown = n > 0 && !formInView;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center p-3 sm:p-4">
      <a
        href="#pesan"
        data-shown={shown}
        aria-hidden={!shown}
        tabIndex={shown ? 0 : -1}
        className="bakery-bar pointer-events-auto flex min-h-14 w-full max-w-md items-center justify-between gap-3 rounded-full bg-bakery-cocoa px-5 text-bakery-on-cocoa shadow-[0_14px_34px_-12px_rgb(0_0_0/0.6)]"
      >
        <span className="flex items-center gap-2.5 font-bold">
          <ShoppingBag size={20} strokeWidth={2} aria-hidden="true" />
          {labels.itemCount.replace("{n}", String(n))} · <span className="tabular-nums">{formatPrice(total)}</span>
        </span>
        <span className="font-bold">{labels.goToOrder} →</span>
      </a>
    </div>
  );
}
