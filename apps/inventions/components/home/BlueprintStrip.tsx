import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import { Reveal } from "@/components/scroll/Reveal";

/**
 * Home (D-08): the six parts of a blueprint as one quiet line, linking to /blueprints (English first).
 * Desktop: a horizontal strip joined by a hairline. Phones: the same list, vertical. No cards, no icons.
 */
export function BlueprintStrip({ t }: { t: Copy }) {
  const b = t.blueprints;
  return (
    <section className="bp-strip" aria-labelledby="bp-strip-title">
      <Reveal className="wrap">
        <p className="eyebrow">{b.label}</p>
        <h2 id="bp-strip-title" className="bp-strip-title">
          {b.stripTitle}
        </h2>
        <ol className="bp-steps">
          {b.parts.map((p, i) => (
            <li key={p.name} className="bp-step" style={{ "--i": i } as React.CSSProperties}>
              <span className="bp-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="bp-step-name">{p.name}</span>
              <span className="bp-step-line">{p.line}</span>
            </li>
          ))}
        </ol>
        <Link href="/blueprints" className="link-arrow bp-strip-link">
          {b.all}
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
