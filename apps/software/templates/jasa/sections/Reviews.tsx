import type { JasaContent } from "../schema";
import { container, SectionHead } from "../parts";

/** Optional: short reviews. In the demo they are marked as samples. */
export function Reviews({ reviews }: { reviews: NonNullable<JasaContent["reviews"]> }) {
  return (
    <section aria-labelledby="ulasan-title" className={`${container} py-12 sm:py-20`}>
      <SectionHead tag={reviews.tag} title={reviews.title} id="ulasan-title">
        {reviews.note && <p className="mt-3 text-[15px] text-jasa-muted italic">{reviews.note}</p>}
      </SectionHead>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {reviews.items.map((r, i) => (
          <li key={r.quote} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <figure className="h-full border-l-4 border-jasa-accent bg-jasa-panel p-5 sm:p-6">
              <blockquote className="text-[17px] leading-relaxed">
                <p>{r.quote}</p>
              </blockquote>
              <figcaption className="jasa-wide mt-4 text-[12px] text-jasa-muted">{r.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
