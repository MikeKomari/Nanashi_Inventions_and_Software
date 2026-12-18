// Sales report maths for the Otomasi report demo. Pure functions, no browser APIs: runs on the page only.
// Input: CSV text with the columns tanggal, produk, jumlah, harga_satuan (comma or semicolon separated).

export const REPORT_COLUMNS = ["tanggal", "produk", "jumlah", "harga_satuan"] as const;
export const MAX_FILE_BYTES = 2 * 1024 * 1024;

export type Sale = { date: string; product: string; qty: number; price: number };

export type ParseResult =
  | { ok: true; sales: Sale[]; skipped: number[] }
  | { ok: false; error: "empty" | "missing"; missing?: string[] }
  | { ok: false; error: "noRows"; skipped: number[] };

export type Report = {
  from: string;
  to: string;
  total: number;
  items: number;
  /** Change against the 7 days before, as a fraction (0.08 = +8%). null when the file has no earlier week. */
  change: number | null;
  top: { product: string; qty: number; total: number }[];
  days: { date: string; total: number }[];
  busiest: { date: string; total: number };
};

/** Splits one CSV line, honouring "quoted, fields" and "" escapes. */
function splitLine(line: string, sep: string) {
  const out: string[] = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) {
      out.push(cur);
      cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out.map((c) => c.trim());
}

/** "28000", "28.000", "Rp 28.000", "28,000", "2,5" → number. NaN when it is not a number. */
export function parseNumber(raw: string) {
  const s = raw.replace(/rp/i, "").replace(/\s/g, "");
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) return Number(s.replace(/\./g, "").replace(",", "."));
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) return Number(s.replace(/,/g, ""));
  if (/^\d+([.,]\d+)?$/.test(s)) return Number(s.replace(",", "."));
  return NaN;
}

/** "2026-12-01", "01/12/2026", "1-12-2026" → "2026-12-01". null when it is not a real date. */
export function parseDate(raw: string) {
  let y: number, m: number, d: number;
  const iso = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  const dmy = raw.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (iso) [y, m, d] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
  else if (dmy) [d, m, y] = [Number(dmy[1]), Number(dmy[2]), Number(dmy[3])];
  else return null;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return dt.toISOString().slice(0, 10);
}

export function parseSales(text: string): ParseResult {
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim() !== "");
  const head = lines[0];
  if (!head || lines.length < 2) return { ok: false, error: "empty" };
  const sep = (head.match(/;/g)?.length ?? 0) > (head.match(/,/g)?.length ?? 0) ? ";" : ",";
  const cols = splitLine(head, sep).map((c) => c.toLowerCase().replace(/\s+/g, "_"));
  const missing = REPORT_COLUMNS.filter((c) => !cols.includes(c));
  if (missing.length) return { ok: false, error: "missing", missing };
  const at = Object.fromEntries(REPORT_COLUMNS.map((c) => [c, cols.indexOf(c)])) as Record<(typeof REPORT_COLUMNS)[number], number>;

  const sales: Sale[] = [];
  const skipped: number[] = [];
  lines.slice(1).forEach((line, i) => {
    const f = splitLine(line, sep);
    const date = parseDate(f[at.tanggal] ?? "");
    const product = f[at.produk] ?? "";
    const qty = parseNumber(f[at.jumlah] ?? "");
    const price = parseNumber(f[at.harga_satuan] ?? "");
    if (!date || !product || !Number.isFinite(qty) || !Number.isFinite(price) || qty < 0 || price < 0) skipped.push(i + 2);
    else sales.push({ date, product, qty, price });
  });
  if (!sales.length) return { ok: false, error: "noRows", skipped };
  return { ok: true, sales, skipped };
}

const shift = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** The last 7 days in the data (ending on its latest date), with the 7 days before for comparison. */
export function weeklyReport(sales: Sale[]): Report {
  const to = sales.reduce((max, s) => (s.date > max ? s.date : max), "");
  const from = shift(to, -6);
  const sum = (list: Sale[]) => list.reduce((t, s) => t + s.qty * s.price, 0);
  const week = sales.filter((s) => s.date >= from && s.date <= to);
  const prev = sales.filter((s) => s.date >= shift(from, -7) && s.date < from);

  const byProduct = new Map<string, { qty: number; total: number }>();
  for (const s of week) {
    const p = byProduct.get(s.product) ?? { qty: 0, total: 0 };
    p.qty += s.qty;
    p.total += s.qty * s.price;
    byProduct.set(s.product, p);
  }
  const top = [...byProduct].map(([product, v]) => ({ product, ...v })).sort((a, b) => b.qty - a.qty || b.total - a.total).slice(0, 3);
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = shift(from, i);
    return { date, total: sum(week.filter((s) => s.date === date)) };
  });
  const busiest = days.reduce((a, b) => (b.total > a.total ? b : a));
  const total = sum(week);
  const before = sum(prev);
  return { from, to, total, items: week.reduce((t, s) => t + s.qty, 0), change: before > 0 ? total / before - 1 : null, top, days, busiest };
}
