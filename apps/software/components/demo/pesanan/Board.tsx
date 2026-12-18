"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { rupiah } from "@/content/site/prices";

type Status = "baru" | "diproses" | "siap" | "selesai";
type Use = { stock: string; amount: number };
type MenuItem = { id: string; name: string; price: number; uses: Use[] };
type StockItem = { id: string; name: string; unit: string; start: number; low: number };

export type BoardData = {
  business: string;
  everySeconds: number;
  menu: MenuItem[];
  stock: StockItem[];
  customers: string[];
  start: Record<Status, [string, number][][]>;
};

type Line = { id: string; name: string; qty: number };
type Order = { no: number; customer: string; lines: Line[]; total: number; status: Status; at: number; doneAt?: number };

const COLUMNS: { key: Status; label: string; action?: string; next?: Status; pill: string; button?: string }[] = [
  { key: "baru", label: "Baru", action: "Mulai proses", next: "diproses", pill: "bg-dash-accent text-dash-on-accent", button: "bg-dash-accent text-dash-on-accent" },
  { key: "diproses", label: "Diproses", action: "Tandai siap", next: "siap", pill: "bg-dash-tag text-dash-on-tag", button: "bg-dash-tag text-dash-on-tag" },
  { key: "siap", label: "Siap diambil", action: "Selesai", next: "selesai", pill: "bg-dash-band text-dash-on-band", button: "bg-dash-band text-dash-on-band" },
  { key: "selesai", label: "Selesai", pill: "bg-dash-panel text-dash-text" },
];
const LABEL = Object.fromEntries(COLUMNS.map((c) => [c.key, c.label])) as Record<Status, string>;
const DONE_SHOWN = 6;

const clock = (t: number) => new Date(t).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const amount = (n: number) => Math.max(0, Math.round(n)).toLocaleString("id-ID");
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)] as T;

/** C1: a kitchen order board for Kopi Elysia. Sample orders arrive on a timer; finishing one takes its recipe out of stock. */
export function Board({ data }: { data: BoardData }) {
  const byId = useMemo(() => new Map(data.menu.map((m) => [m.id, m])), [data.menu]);
  const makeLines = (pairs: [string, number][]) => pairs.flatMap(([id, qty]) => (byId.get(id) ? [{ id, name: byId.get(id)!.name, qty }] : []));
  const totalOf = (lines: Line[]) => lines.reduce((t, l) => t + (byId.get(l.id)?.price ?? 0) * l.qty, 0);

  const [orders, setOrders] = useState<Order[]>(() => {
    const now = Date.now();
    const seeded: Order[] = [];
    let no = 1;
    let minutes = 48;
    for (const status of ["selesai", "siap", "diproses", "baru"] as Status[])
      for (const pairs of data.start[status]) {
        const lines = makeLines(pairs);
        const at = now - minutes * 60_000;
        seeded.push({ no, customer: data.customers[(no - 1) % data.customers.length] ?? "Pelanggan", lines, total: totalOf(lines), status, at, doneAt: status === "selesai" ? at + 9 * 60_000 : undefined });
        no++;
        minutes -= 7;
      }
    return seeded;
  });
  const [stock, setStock] = useState<Record<string, number>>(() => Object.fromEntries(data.stock.map((s) => [s.id, s.start])));
  const [paused, setPaused] = useState(false);
  const [tab, setTab] = useState<Status>("baru");
  const [toast, setToast] = useState<{ key: number; text: string } | null>(null);
  const next = useRef(orders.length + 1);
  const toastKey = useRef(0);

  const say = useCallback((text: string) => {
    const key = ++toastKey.current;
    setToast({ key, text });
    window.setTimeout(() => setToast((t) => (t?.key === key ? null : t)), 3000);
  }, []);

  const addSample = useCallback(() => {
    const count = Math.random() < 0.6 ? 1 : 2;
    const items = [...data.menu].sort(() => Math.random() - 0.5).slice(0, count);
    const lines = items.map((m) => ({ id: m.id, name: m.name, qty: Math.random() < 0.7 ? 1 : 2 }));
    const order: Order = { no: next.current++, customer: pick(data.customers), lines, total: lines.reduce((t, l) => t + (byId.get(l.id)?.price ?? 0) * l.qty, 0), status: "baru", at: Date.now() };
    setOrders((o) => [...o, order]);
    say(`Pesanan baru #${order.no} dari ${order.customer}`);
  }, [data.menu, data.customers, byId, say]);

  // A sample order every few seconds, only while the tab is visible and not paused.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") addSample();
    }, data.everySeconds * 1000);
    return () => window.clearInterval(timer);
  }, [paused, addSample, data.everySeconds]);

  const advance = (order: Order) => {
    const col = COLUMNS.find((c) => c.key === order.status);
    if (!col?.next) return;
    const to = col.next;
    setOrders((list) => list.map((o) => (o.no === order.no ? { ...o, status: to, doneAt: to === "selesai" ? Date.now() : o.doneAt } : o)));
    if (to !== "selesai") return say(`Pesanan #${order.no} → ${LABEL[to]}`);

    // Finished: take each portion's recipe out of stock, and say which items just ran low.
    const used = new Map<string, number>();
    for (const l of order.lines) for (const u of byId.get(l.id)?.uses ?? []) used.set(u.stock, (used.get(u.stock) ?? 0) + u.amount * l.qty);
    const after = { ...stock };
    for (const [id, n] of used) after[id] = Math.max(0, (after[id] ?? 0) - n);
    const nowLow = data.stock.filter((s) => (stock[s.id] ?? 0) >= s.low && (after[s.id] ?? 0) < s.low);
    setStock(after);
    say(nowLow.length ? `Stok menipis: ${nowLow.map((s) => `${s.name} (${amount(after[s.id] ?? 0)} ${s.unit})`).join(", ")}` : `Pesanan #${order.no} selesai`);
  };

  const count = (s: Status) => orders.filter((o) => o.status === s).length;
  const sales = orders.filter((o) => o.status === "selesai").reduce((t, o) => t + o.total, 0);

  return (
    <>
      <header className="bg-dash-band text-dash-on-band">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-x-8 gap-y-4 px-4 py-5 sm:px-6">
          <div>
            <p className="text-sm tracking-[0.08em] uppercase opacity-80">Dapur · Sistem pesanan</p>
            <h1 className="text-3xl sm:text-4xl">{data.business}</h1>
          </div>
          <dl className="flex gap-8">
            <div>
              <dt className="text-sm opacity-80">Pesanan hari ini</dt>
              <dd className="font-dash-display text-2xl tabular-nums">{orders.length}</dd>
            </div>
            <div>
              <dt className="text-sm opacity-80">Penjualan selesai</dt>
              <dd className="font-dash-display text-2xl tabular-nums">{rupiah(sales)}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3 py-4">
          <button type="button" onClick={addSample} className="dash-press min-h-11 rounded-full bg-dash-accent px-5 text-sm font-semibold text-dash-on-accent">
            Tambah pesanan contoh
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="dash-press min-h-11 rounded-full border border-dash-text px-5 text-sm font-semibold"
          >
            {paused ? "Lanjutkan pesanan otomatis" : "Jeda pesanan otomatis"}
          </button>
          <p className="text-sm text-dash-muted">{paused ? "Pesanan otomatis dijeda." : `Pesanan contoh masuk sendiri tiap ${data.everySeconds} detik.`}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            {/* Phones: one column at a time, picked with tabs. Tablets and up: all four side by side. */}
            <div role="tablist" aria-label="Status pesanan" className="mb-3 grid grid-cols-4 gap-1 rounded-full bg-dash-panel p-1 md:hidden">
              {COLUMNS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  id={`tab-${c.key}`}
                  aria-selected={tab === c.key}
                  aria-controls={`col-${c.key}`}
                  onClick={() => setTab(c.key)}
                  className={`min-h-11 rounded-full px-1 text-[13px] leading-tight font-semibold ${tab === c.key ? "bg-dash-card text-dash-text" : "text-dash-muted"}`}
                >
                  {c.key === "siap" ? "Siap" : c.label}
                  <span className="block text-xs font-normal tabular-nums">{count(c.key)}</span>
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {COLUMNS.map((c) => {
                const list = orders.filter((o) => o.status === c.key);
                const shown = c.key === "selesai" ? [...list].reverse().slice(0, DONE_SHOWN) : list;
                return (
                  <section
                    key={c.key}
                    id={`col-${c.key}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${c.key}`}
                    className={`min-w-0 rounded-2xl bg-dash-panel/60 p-2 md:p-3 ${tab === c.key ? "" : "max-md:hidden"}`}
                  >
                    <h2 className="flex items-center justify-between px-1 pb-2 font-dash-body text-base font-semibold max-md:sr-only">
                      {c.label}
                      <span className={`rounded-full px-2.5 text-sm tabular-nums ${c.pill}`}>{list.length}</span>
                    </h2>
                    {list.length === 0 ? (
                      <p className="px-1 py-6 text-center text-sm text-dash-muted">Kosong</p>
                    ) : (
                      <ul className="grid gap-2">
                        {shown.map((o) => (
                          <li key={o.no} className={`dash-in rounded-xl border border-dash-panel bg-dash-card p-3 ${c.key === "selesai" ? "opacity-80" : ""}`}>
                            <div className="flex items-baseline justify-between gap-2">
                              <p className="min-w-0 truncate font-semibold">
                                #{o.no} · {o.customer}
                              </p>
                              <p className="shrink-0 text-sm text-dash-muted tabular-nums">{clock(c.key === "selesai" && o.doneAt ? o.doneAt : o.at)}</p>
                            </div>
                            <ul className="mt-1.5 text-[15px]">
                              {o.lines.map((l) => (
                                <li key={l.id}>
                                  <span className="font-semibold tabular-nums">{l.qty}×</span> {l.name}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-1.5 text-sm text-dash-muted tabular-nums">{rupiah(o.total)}</p>
                            {c.action && (
                              <button
                                type="button"
                                onClick={() => advance(o)}
                                className={`dash-press mt-3 min-h-12 w-full rounded-lg px-3 font-semibold ${c.button}`}
                                aria-label={`${c.action}: pesanan #${o.no}`}
                              >
                                {c.action}
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.key === "selesai" && list.length > DONE_SHOWN && <p className="px-1 pt-2 text-sm text-dash-muted">+{list.length - DONE_SHOWN} pesanan sebelumnya</p>}
                  </section>
                );
              })}
            </div>
          </div>

          <aside aria-labelledby="stock-title" className="self-start rounded-2xl bg-dash-card p-4 lg:sticky lg:top-4">
            <h2 id="stock-title" className="text-xl">
              Stok bahan
            </h2>
            <p className="mt-1 text-sm text-dash-muted">Berkurang sendiri setiap pesanan selesai, sesuai resep tiap menu.</p>
            <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-x-8 lg:grid-cols-1">
              {data.stock.map((s) => {
                const left = stock[s.id] ?? 0;
                const low = left < s.low;
                return (
                  <li key={s.id}>
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-semibold">{s.name}</span>
                      <span className="tabular-nums">
                        {amount(left)} {s.unit}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-dash-panel">
                      <div className={`h-full rounded-full ${low ? "bg-dash-accent" : "bg-dash-tag"}`} style={{ width: `${Math.min(100, (left / s.start) * 100)}%` }} />
                    </div>
                    {low && <p className="mt-1 text-xs font-semibold text-dash-accent">{left <= 0 ? "Habis" : "Stok menipis"}</p>}
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-4">
        {toast && (
          <p key={toast.key} className="dash-in rounded-full bg-dash-band px-5 py-2.5 text-sm font-semibold text-dash-on-band">
            {toast.text}
          </p>
        )}
      </div>
    </>
  );
}
