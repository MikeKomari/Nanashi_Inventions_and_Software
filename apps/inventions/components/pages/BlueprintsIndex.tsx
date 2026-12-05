import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import { BLUEPRINTS } from "@/content/blueprints";
import { INVENTIONS } from "@/content/inventions";
import { Reveal, Words } from "@/components/scroll/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";

/** Blueprints (W-19): what a blueprint is, then one card per invention that has one. English first. */
export function BlueprintsIndex({ t }: { t: Copy }) {
  const b = t.blueprints;
  return (
    <div className="eng-index">
      <JsonLd data={breadcrumbs([["Nanashi", "/"], [b.label, "/blueprints"]])} />
      <Reveal className="wrap">
        <p className="eyebrow">{b.label}</p>
        <h1 className="section-title">
          <Words text={b.title} />
        </h1>
        <p className="section-lead">{b.lead}</p>
        <ol className="bp-parts-inline" aria-label={b.label}>
          {b.parts.map((p, i) => (
            <li key={p.name}>
              <span className="bp-num">{String(i + 1).padStart(2, "0")}</span> {p.name}
            </li>
          ))}
        </ol>
      </Reveal>
      <h2 className="sr-only">{b.listLabel}</h2>
      <ul className="wrap eng-list">
        {BLUEPRINTS.map((bp) => {
          const inv = INVENTIONS.find((i) => i.slug === bp.slug);
          return (
            <li key={bp.slug}>
              <Reveal className="eng-row" accent={inv?.accent} amount={0.3}>
                <p className="article-meta">
                  <span className="status-dot">{inv?.status === "live" ? t.inventions.live : t.inventions.lab}</span>
                </p>
                <h3 className="eng-row-title">
                  <Link href={`/blueprints/${bp.slug}`} className="article-link">
                    {bp.name}
                  </Link>
                </h3>
                <p className="article-summary">{bp.oneLiner}</p>
                <p className="article-cta" aria-hidden="true">
                  {b.read}
                  <ArrowRight size={16} strokeWidth={2} />
                </p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
