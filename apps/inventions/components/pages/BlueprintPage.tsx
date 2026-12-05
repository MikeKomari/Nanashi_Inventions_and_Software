import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import type { Blueprint } from "@/content/blueprints";
import { getInvention } from "@/content/inventions";
import { slugify } from "@/lib/slug";
import { FOUNDER } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { article, breadcrumbs } from "@/lib/seo";

/**
 * One blueprint (W-19), in the Engineering reading layout (D-16): narrow column, side contents with
 * the six parts, almost no motion. The "written after the build" note sits at the top. No role labels.
 */
export function BlueprintPage({ t, blueprint }: { t: Copy; blueprint: Blueprint }) {
  const b = t.blueprints;
  const inv = getInvention(blueprint.slug);
  const path = `/blueprints/${blueprint.slug}`;
  const title = `${blueprint.name}: blueprint`;
  const { Body } = blueprint;
  return (
    <article className="art bp" data-accent={inv?.accent}>
      <JsonLd
        data={[
          article({ title, description: blueprint.oneLiner, date: blueprint.date, path, author: FOUNDER }),
          breadcrumbs([["Nanashi", "/"], [b.label, "/blueprints"], [blueprint.name, path]]),
        ]}
      />
      <header className="wrap art-head">
        <Link href="/blueprints" className="link-quiet">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          {b.back}
        </Link>
        <p className="eyebrow art-eyebrow">
          <span className="art-product">{blueprint.name}</span>
          <span aria-hidden="true">·</span>
          <span>{b.label}</span>
        </p>
        <h1 className="art-title">{title}</h1>
        <p className="art-dek">{blueprint.oneLiner}</p>
        <p className="bp-meta">{blueprint.meta}</p>
        {blueprint.note && <p className="art-note bp-note">{blueprint.note}</p>}
      </header>
      <div className="wrap art-layout">
        <nav className="art-toc" aria-label={b.contents}>
          <p className="eyebrow">{b.contents}</p>
          <ol>
            {blueprint.toc.map((h) => (
              <li key={h}>
                <a href={`#${slugify(h)}`}>{h}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="art-body">
          <Body />
          {inv && (
            <aside className="art-end" data-accent={inv.accent}>
              <p className="eyebrow">{b.invention}</p>
              <Link href={`/inventions/${inv.slug}`} className="iend-link iend-next">
                {inv.name}
                <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
              </Link>
              <p className="art-end-line">{inv.oneLiner}</p>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
}
