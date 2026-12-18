"use client";

import { Check } from "lucide-react";
import { useCartContext } from "../../shared/cart";
import type { BakeryContent } from "../schema";

/** Adds a catering package at its minimum pax; the pax are changed in the order form. */
export function ChoosePackage({ id, min, name, labels }: { id: string; min: number; name: string; labels: BakeryContent["labels"] }) {
  const { lines, add } = useCartContext();
  const qty = lines[id] ?? 0;
  if (qty > 0) {
    return (
      <a href="#pesan" className="bakery-press inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-bakery-accent px-5 font-bold text-bakery-accent">
        <Check size={18} strokeWidth={2.5} aria-hidden="true" />
        {labels.chosen} · {qty} {labels.pax}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => add(id, min)} aria-label={`${labels.choosePackage}: ${name}`} className="bakery-press inline-flex min-h-12 w-full items-center justify-center rounded-full bg-bakery-accent px-5 font-bold text-bakery-on-accent">
      {labels.choosePackage}
    </button>
  );
}
