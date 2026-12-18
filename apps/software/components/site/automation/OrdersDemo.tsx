"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, FileSpreadsheet, Minus, Plus } from "lucide-react";
import type { OrdersUi } from "@/content/site/automation";
import { rupiah } from "@/content/site/prices";

type Product = { id: string; name: string; size: string; price: number };

export type OrdersDemoProps = {
  ui: OrdersUi;
  business: string;
  products: Product[];
};

type Row = {
  n: number;
  time: string;
  name: string;
  product: string;
  qty: number;
  total: number;
};

const SAMPLE_QTY = [2, 1, 3, 1, 4];
const MAX_QTY = 20;
const clock = () =>
  new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

const field = "min-h-11 w-full rounded-md border border-border-strong bg-surface px-3 text-[16px] text-text";

/** B1: an order form beside a spreadsheet. Sending adds a row and pings the owner. State lives in memory only. */
export function OrdersDemo({ ui, business, products }: OrdersDemoProps) {
  const [name, setName] = useState("");
  const [productId, setProductId] = useState(products[1]?.id ?? products[0]?.id ?? "");
  const [qty, setQty] = useState(2);
  const [missing, setMissing] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [toast, setToast] = useState<{ key: number; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const next = useRef(1);
  const timers = useRef<number[]>([]);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Keep the newest row in view, like a sheet that scrolls as rows arrive.
  useEffect(() => {
    const el = sheet.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [rows.length]);

  const add = (who: string, id: string, count: number) => {
    const p = products.find((x) => x.id === id) ?? products[0];
    if (!p) return;
    const n = next.current++;
    setRows((r) => [
      ...r,
      {
        n,
        time: clock(),
        name: who,
        product: p.name,
        qty: count,
        total: p.price * count,
      },
    ]);
    setToast({ key: n, text: `${ui.notifyFrom} ${who}: ${count} ${p.name}` });
    timers.current.push(window.setTimeout(() => setToast((t) => (t?.key === n ? null : t)), 4000));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const who = name.trim();
    if (!who) {
      setMissing(true);
      return;
    }
    setMissing(false);
    add(who, productId, qty);
    setName("");
    // On phones the sheet sits under the form: bring it into view so the new row is seen arriving.
    if (window.matchMedia("(max-width: 1023px)").matches) sheet.current?.parentElement?.scrollIntoView({ block: "nearest" });
  };

  const samples = () => {
    setSending(true);
    ui.sampleNames.forEach((who, i) => {
      timers.current.push(
        window.setTimeout(() => {
          add(who, products[i % products.length]?.id ?? "", SAMPLE_QTY[i % SAMPLE_QTY.length] ?? 1);
          if (i === ui.sampleNames.length - 1) setSending(false);
        }, i * 550),
      );
    });
  };

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setRows([]);
    setToast(null);
    setSending(false);
    next.current = 1;
  };

  const sum = rows.reduce((s, r) => s + r.total, 0);

  return (
    <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
      {/* The customer's side: a short order form, framed like a phone screen. */}
      <form onSubmit={submit} noValidate className="rounded-[22px] border border-border-strong bg-bg p-4 sm:p-5">
        <p className="text-xs font-semibold tracking-[0.06em] text-text-muted uppercase">{business}</p>
        <p className="font-display text-xl">{ui.formTitle}</p>
        <div className="mt-4 grid gap-3">
          <label className="grid gap-1 text-sm font-semibold">
            {ui.name}
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={ui.namePlaceholder}
              maxLength={30}
              autoComplete="off"
              aria-invalid={missing}
              aria-describedby={missing ? "orders-name-missing" : undefined}
              className={`${field} font-normal`}
            />
            {missing && (
              <span id="orders-name-missing" className="font-normal text-danger">
                {ui.nameMissing}
              </span>
            )}
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            {ui.product}
            <select value={productId} onChange={(e) => setProductId(e.target.value)} className={`${field} font-normal`}>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.size}) · {rupiah(p.price)}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-1 text-sm font-semibold">
            <span id="orders-qty">{ui.qty}</span>
            <div className="flex items-center gap-2" role="group" aria-labelledby="orders-qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="−1" className="press grid size-11 place-items-center rounded-md border border-border-strong">
                <Minus size={18} aria-hidden="true" />
              </button>
              <output aria-live="polite" className="w-10 text-center text-lg tabular-nums">
                {qty}
              </output>
              <button type="button" onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} aria-label="+1" className="press grid size-11 place-items-center rounded-md border border-border-strong">
                <Plus size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
          <button type="submit" className="press mt-1 min-h-11 rounded-md bg-primary px-4 text-sm font-semibold text-on-primary hover:bg-primary-hover">
            {ui.submit}
          </button>
        </div>
      </form>

      {/* The owner's side: the spreadsheet the orders land in, and the notification. */}
      <div className="relative min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold">
            <FileSpreadsheet size={20} strokeWidth={1.75} aria-hidden="true" className="text-success" />
            {ui.sheetName}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={samples} disabled={sending} className="press min-h-11 rounded-md border border-border-strong px-4 text-sm font-semibold disabled:opacity-50">
              {ui.samples}
            </button>
            <button
              type="button"
              onClick={clear}
              disabled={rows.length === 0 && !sending}
              className="press min-h-11 rounded-md px-3 text-sm font-semibold text-text-muted underline-offset-4 hover:underline disabled:opacity-50"
            >
              {ui.clear}
            </button>
          </div>
        </div>

        <div className="relative mt-3">
          {/* Owner notification, like a phone banner. Read out to screen readers too. */}
          <div role="status" className="pointer-events-none absolute inset-x-2 top-2 z-10 sm:left-auto sm:w-80">
            {toast && (
              <div key={toast.key} className="demo-toast-in flex items-start gap-3 rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_rgb(31_26_43/0.14)]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-success text-moon-0">
                  <Bell size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0 text-sm">
                  <span className="block text-xs text-text-muted">{ui.notifyApp}</span>
                  {toast.text}
                </span>
              </div>
            )}
          </div>
          <div ref={sheet} className="max-h-[22rem] overflow-auto rounded-md border border-border bg-surface">
            <table className="w-full border-collapse text-sm whitespace-nowrap tabular-nums">
              <thead className="sticky top-0 bg-surface-raised text-left text-text-muted">
                <tr>
                  <th scope="col" className="w-9 border-r border-b border-border px-2 py-2 text-center font-normal">
                    <span className="sr-only">#</span>
                  </th>
                  {ui.columns.map((col) => (
                    <th key={col} scope="col" className="border-r border-b border-border px-3 py-2 font-semibold last:border-r-0">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-3 py-8 text-center text-text-muted">
                      {ui.empty}
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.n} className="demo-row-in">
                      <td className="border-r border-b border-border bg-surface-raised px-2 py-2 text-center text-text-muted">{r.n}</td>
                      <td className="border-r border-b border-border px-3 py-2">{r.time}</td>
                      <td className="border-r border-b border-border px-3 py-2">{r.name}</td>
                      <td className="border-r border-b border-border px-3 py-2">{r.product}</td>
                      <td className="border-r border-b border-border px-3 py-2 text-right">{r.qty}</td>
                      <td className="border-r border-b border-border px-3 py-2 text-right">{rupiah(r.total)}</td>
                      <td className="border-b border-border px-3 py-2">
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent-comet-subtle px-2 py-0.5 text-xs font-semibold text-accent-comet-subtle-text">{ui.statusNew}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              {rows.length > 0 && (
                <tfoot>
                  <tr className="font-semibold">
                    <td className="border-r border-border bg-surface-raised" />
                    <td colSpan={4} className="border-r border-border px-3 py-2">
                      {ui.total} ({rows.length})
                    </td>
                    <td className="border-r border-border px-3 py-2 text-right">{rupiah(sum)}</td>
                    <td />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
