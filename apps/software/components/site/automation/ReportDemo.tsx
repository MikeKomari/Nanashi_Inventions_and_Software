"use client";

import { useState } from "react";
import { ChartColumn, Download, FileUp, ShieldCheck } from "lucide-react";
import type { ReportUi } from "@/content/site/automation";
import { rupiah, rupiahShort } from "@/content/site/prices";
import { MAX_FILE_BYTES, parseSales, weeklyReport, type Report } from "./report";

export type ReportDemoProps = { ui: ReportUi; locale: "id" | "en"; sampleUrl: string };

type State = { report: Report; own: boolean; note?: string } | null;

const fill = (tpl: string, values: Record<string, string | number>) => tpl.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ""));

/** B3: a weekly sales report from a CSV, the bundled sample or the visitor's own file. Read in the browser only. */
export function ReportDemo({ ui, locale, sampleUrl }: ReportDemoProps) {
  const [state, setState] = useState<State>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const lang = locale === "id" ? "id-ID" : "en-GB";
  const date = (iso: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(lang, { ...opts, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

  const fail = (message: string) => {
    setError(message);
    setState(null);
  };

  const run = (text: string, own: boolean) => {
    const parsed = parseSales(text);
    if (!parsed.ok) {
      setState(null);
      setError(
        parsed.error === "missing" ? fill(ui.errors.missing, { cols: (parsed.missing ?? []).join(", ") }) : parsed.error === "noRows" ? ui.errors.noRows : ui.errors.empty,
      );
      return;
    }
    const rows = parsed.skipped;
    const note = rows.length ? fill(ui.errors.skipped, { rows: rows.slice(0, 5).join(", ") + (rows.length > 5 ? ", …" : "") }) : undefined;
    setError("");
    setState({ report: weeklyReport(parsed.sales), own, note });
  };

  const sample = async () => {
    setBusy(true);
    try {
      const res = await fetch(sampleUrl);
      run(await res.text(), false);
    } catch {
      setError(ui.errors.read);
    } finally {
      setBusy(false);
    }
  };

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so picking the same file again still runs
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) return fail(ui.errors.tooBig);
    if (!/\.csv$/i.test(file.name) && file.type !== "text/csv") return fail(ui.errors.notCsv);
    try {
      run(await file.text(), true);
    } catch {
      fail(ui.errors.read);
    }
  };

  const r = state?.report;
  const max = r ? Math.max(...r.days.map((d) => d.total), 1) : 1;
  const change = r?.change;
  const pct = change == null ? "" : `${Math.round(Math.abs(change) * 100)}%`;

  return (
    <div className="grid gap-6">
      <div className="grid gap-5 md:grid-cols-2 md:gap-8">
        <div className="min-w-0">
          <button
            type="button"
            onClick={sample}
            disabled={busy}
            className="press inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-on-primary hover:bg-primary-hover disabled:opacity-60"
          >
            <ChartColumn size={18} aria-hidden="true" />
            {ui.build}
          </button>
          <p className="mt-3 text-sm text-text-muted">{ui.sample}</p>
          <a href={sampleUrl} download className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
            <Download size={16} aria-hidden="true" />
            {ui.download}
          </a>
        </div>
        <div className="min-w-0">
          <label className="press inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-border-strong px-5 text-sm font-semibold focus-within:outline-2 focus-within:outline-focus-ring">
            <FileUp size={18} aria-hidden="true" />
            {ui.tryOwn}
            <input type="file" accept=".csv,text/csv" onChange={upload} className="sr-only" />
          </label>
          <p className="mt-3 text-sm text-text-muted">{ui.columns}</p>
          <p className="mt-2 flex items-start gap-2 text-sm text-text">
            <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
            {ui.privacy}
          </p>
        </div>
      </div>

      <div aria-live="polite">
        {error && (
          <p role="alert" className="rounded-md border border-danger px-4 py-3 text-sm text-danger">
            {error}
          </p>
        )}

        {r && state && (
          <div className="demo-row-in rounded-md border border-border bg-bg p-4 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-xl">{fill(ui.title, { from: date(r.from, { day: "numeric", month: "short" }), to: date(r.to, { day: "numeric", month: "short", year: "numeric" }) })}</h4>
              {state.own && <span className="rounded-sm bg-primary-subtle px-2 py-0.5 text-xs font-semibold text-primary-subtle-text">{ui.ownFile}</span>}
            </div>
            {state.note && <p className="mt-2 text-sm text-warning">{state.note}</p>}

            <dl className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-text-muted">{ui.total}</dt>
                <dd className="mt-1 font-display text-[28px] leading-none tabular-nums">{rupiah(r.total)}</dd>
                <dd className="mt-2 text-sm text-text-muted">{fill(ui.items, { n: r.items.toLocaleString(lang) })}</dd>
                {change != null && (
                  <dd className={`mt-1 text-sm font-semibold ${change > 0.005 ? "text-success" : change < -0.005 ? "text-danger" : "text-text-muted"}`}>
                    {change > 0.005 ? fill(ui.up, { pct }) : change < -0.005 ? fill(ui.down, { pct }) : ui.same}
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-sm text-text-muted">{ui.top}</dt>
                <dd className="mt-1">
                  <ol className="grid gap-1.5">
                    {r.top.map((p, i) => (
                      <li key={p.product} className="grid grid-cols-[1.25rem_1fr] gap-1">
                        <span className="font-semibold text-text-muted tabular-nums">{i + 1}</span>
                        <span className="min-w-0">
                          <span className="block font-semibold">{p.product}</span>
                          <span className="block text-sm text-text-muted tabular-nums">
                            {p.qty.toLocaleString(lang)} {ui.sold} · {rupiah(p.total)}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-text-muted">{ui.busiest}</dt>
                <dd className="mt-1 text-lg font-semibold">{date(r.busiest.date, { weekday: "long", day: "numeric", month: "long" })}</dd>
                <dd className="text-sm text-text-muted tabular-nums">{rupiah(r.busiest.total)}</dd>
              </div>
            </dl>

            <figure className="mt-6">
              <figcaption className="text-sm text-text-muted">{ui.chart}</figcaption>
              <ol className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-3">
                {r.days.map((d) => {
                  const top = d.date === r.busiest.date;
                  const h = Math.max(2, Math.round((d.total / max) * 100));
                  return (
                    <li key={d.date} className="flex min-w-0 flex-col items-center">
                      <div className="flex h-36 w-full flex-col items-center justify-end sm:h-44">
                        <span className={`mb-1 text-[11px] whitespace-nowrap tabular-nums sm:text-xs ${top ? "font-semibold text-text" : "text-text-muted max-sm:invisible"}`}>
                          {d.total ? rupiahShort(d.total) : "–"}
                        </span>
                        <svg
                          viewBox="0 0 10 10"
                          preserveAspectRatio="none"
                          style={{ height: `${h * 0.85}%` }}
                          className="w-full max-w-12"
                          role="img"
                          aria-label={`${date(d.date, { weekday: "long", day: "numeric", month: "long" })}: ${rupiah(d.total)}`}
                        >
                          <rect x="0" y="0" width="10" height="10" className={`demo-bar-in ${top ? "fill-primary" : "fill-violet-300"}`} />
                        </svg>
                      </div>
                      <span className="mt-1.5 text-center text-[11px] leading-tight text-text-muted sm:text-xs">
                        {date(d.date, { weekday: "short" })}
                        <span className="block tabular-nums">{date(d.date, { day: "numeric" })}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </figure>
          </div>
        )}
      </div>
    </div>
  );
}
