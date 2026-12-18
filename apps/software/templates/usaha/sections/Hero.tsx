import { Check } from "lucide-react";
import type { UsahaContent } from "../schema";
import { button, container, ghost, Photo } from "../parts";

/** On the measuring grid: what we do and where, the quote button, and a photo with a dimension line. */
export function Hero({ c }: { c: UsahaContent }) {
  return (
    <section aria-labelledby="hero-title" className="relative border-b border-usaha-line">
      {/* The measuring grid fills the drawing area around the photo and fades out behind the text. */}
      <div
        aria-hidden="true"
        className="usaha-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_42%,black_68%)] lg:[mask-image:linear-gradient(to_right,transparent_38%,black_62%)]"
      />
      <div className={`${container} relative grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-14`}>
        <div>
          <p className="usaha-rise usaha-label text-usaha-muted">{c.hero.tag}</p>
          <h1 id="hero-title" className="usaha-rise mt-4 text-[38px] sm:text-[56px]" style={{ "--i": 1 } as React.CSSProperties}>
            {c.hero.title}
          </h1>
          <p className="usaha-rise mt-5 max-w-[34rem] text-[17px] text-usaha-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
            {c.hero.lead}
          </p>
          <div className="usaha-rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <a href="#penawaran" className={button}>
              {c.labels.quote}
            </a>
            {c.projects && (
              <a href="#proyek" className={ghost}>
                {c.labels.seeProjects}
              </a>
            )}
          </div>
          {c.hero.facts.length > 0 && (
            <ul className="usaha-rise mt-8 grid gap-2 sm:grid-cols-3" style={{ "--i": 4 } as React.CSSProperties}>
              {c.hero.facts.map((f) => (
                <li key={f} className="flex items-start gap-2 border border-usaha-line bg-usaha-panel px-3 py-2.5 text-[15px] font-medium">
                  <Check size={18} strokeWidth={2.25} aria-hidden="true" className="mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
        <figure>
          <Photo photo={c.hero.photo} lcp sizes="(min-width: 1160px) 500px, (min-width: 1024px) 44vw, 92vw" className="aspect-[4/3] border border-usaha-line" />
          <figcaption className="usaha-dim usaha-label mt-3 text-[11px] text-usaha-muted">{c.hero.photo.alt}</figcaption>
        </figure>
      </div>
    </section>
  );
}
