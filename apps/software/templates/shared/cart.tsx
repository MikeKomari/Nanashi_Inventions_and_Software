"use client";
// A small shopping cart for templates that take orders by WhatsApp (warung, bakery). Lives in memory only:
// nothing is stored or sent anywhere until the visitor taps the WhatsApp button.
// The provider wraps server-rendered sections, so only the +/− buttons and the cart itself are client code.
import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type CartLines = Readonly<Record<string, number>>;
/** What the cart needs to know about each item that can be added. */
/** `leadDays` and `min` are for pre-orders (bakery): days of notice the item needs, and its minimum quantity. */
export type Catalog = Readonly<Record<string, { name: string; price: number; leadDays?: number; min?: number }>>;

/** Quantities by item id, kept between 0 and `max`. Items at 0 drop out of the cart. */
export function useCart(max = 99) {
  const [lines, setLines] = useState<CartLines>({});

  const setQty = useCallback(
    (id: string, qty: number) =>
      setLines((prev) => {
        const next = { ...prev };
        const q = Math.max(0, Math.min(max, Math.floor(qty)));
        if (q === 0) delete next[id];
        else next[id] = q;
        return next;
      }),
    [max],
  );
  const add = useCallback((id: string, n = 1) => setLines((prev) => ({ ...prev, [id]: Math.min(max, (prev[id] ?? 0) + n) })), [max]);
  const remove = useCallback((id: string) => setQty(id, 0), [setQty]);
  const clear = useCallback(() => setLines({}), []);

  const count = useMemo(() => Object.values(lines).reduce((a, b) => a + b, 0), [lines]);
  return { lines, add, setQty, remove, clear, count, isEmpty: count === 0 };
}

/** Total in rupiah. Lines whose id has no price are ignored (the schema guarantees ids exist). */
export function cartTotal(lines: CartLines, priceOf: (id: string) => number | undefined): number {
  return Object.entries(lines).reduce((sum, [id, qty]) => sum + (priceOf(id) ?? 0) * qty, 0);
}

type CartContextValue = ReturnType<typeof useCart> & { catalog: Catalog; total: number; open: boolean; setOpen: (o: boolean) => void };

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ catalog, max, children }: { catalog: Catalog; max?: number; children: React.ReactNode }) {
  const cart = useCart(max);
  const [open, setOpen] = useState(false);
  const total = cartTotal(cart.lines, (id) => catalog[id]?.price);
  return <CartContext value={{ ...cart, catalog, total, open, setOpen }}>{children}</CartContext>;
}

export function useCartContext(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext must be used inside <CartProvider>");
  return ctx;
}
