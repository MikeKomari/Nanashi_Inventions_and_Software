import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import { lp } from "@/lib/i18n";
import { PROBLEMS } from "@/content/problems";
import { getInvention } from "@/content/inventions";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { Reveal, Words } from "@/components/scroll/Reveal";

/**
 * The public problem board (B-15, W-21), from content/problems.json. Status is text plus colour,
 * never colour alone. A sender's name shows only when they ticked "Show my name".
 */
export function BoardPage({ t }: { t: Copy }) {
  const b = t.board;
  const join = lp(t.locale, "/join");
  const date = (iso: string) => new Date(iso).toLocaleDateString(b.dateLocale, { day: "numeric", month: "short", year: "numeric" });
  return (
    <div className="board">
      <JsonLd
        data={breadcrumbs([
          ["Nanashi", lp(t.locale, "/")],
          [t.join.label, join],
          [b.label, lp(t.locale, "/join/problems")],
        ])}
      />
      <Reveal className="wrap">
        <Link href={join} className="link-quiet">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          {b.back}
        </Link>
        <p className="eyebrow board-eyebrow">{b.label}</p>
        <h1 className="section-title">
          <Words text={b.title} />
        </h1>
        <p className="board-note">{b.note}</p>
        <Link href={`${join}#send`} className="btn-primary press board-send">
          {b.send}
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </Reveal>
      <div className="wrap">
        {PROBLEMS.length === 0 ? (
          <p className="board-empty">{b.empty}</p>
        ) : (
          <ul className="board-list">
            {PROBLEMS.map((p) => {
              const inv = p.invention ? getInvention(p.invention, t.locale) : undefined;
              return (
                <li key={p.id} className="board-item">
                  <p className="board-meta">
                    <span className="board-status" data-status={p.status}>
                      <span className="sr-only">{b.statusLabel}: </span>
                      {b.status[p.status]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {b.received} <time dateTime={p.date}>{date(p.date)}</time>
                    </span>
                    {p.name && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>
                          {b.sentBy} {p.name}
                        </span>
                      </>
                    )}
                  </p>
                  <p className="board-problem" lang={p.lang}>
                    {p.problem}
                  </p>
                  {inv && p.status === "shipped" && (
                    <p className="board-shipped">
                      {b.shippedAs}{" "}
                      <Link href={lp(t.locale, `/inventions/${inv.slug}`)} className="text-link">
                        {inv.name}
                      </Link>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
