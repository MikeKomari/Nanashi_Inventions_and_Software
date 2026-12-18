import type { JasaContent } from "../schema";
import { container, Photo, SectionHead } from "../parts";

/** Optional: a few photos of the place and tools. Phones swipe; desktop shows a row. */
export function Gallery({ gallery }: { gallery: NonNullable<JasaContent["gallery"]> }) {
  return (
    <section aria-labelledby="galeri-title" className="py-12 sm:py-20">
      <div className={container}>
        <SectionHead tag={gallery.tag} title={gallery.title} id="galeri-title" />
      </div>
      {/* Desktop: one row, as many columns as photos (up to 5), so no photo is left alone on a second row. */}
      <ul
        style={{ "--n": Math.min(gallery.photos.length, 5) } as React.CSSProperties}
        className={`${container} jasa-scroll-x mt-8 flex scroll-px-4 gap-3 overflow-x-auto pb-2 sm:scroll-px-6 lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:overflow-visible`}
      >
        {gallery.photos.slice(0, 5).map((p, i) => (
          <li key={p.src} data-reveal style={{ "--i": i } as React.CSSProperties} className="w-[72%] shrink-0 sm:w-[42%] lg:w-auto">
            <Photo photo={p} sizes="(min-width: 1160px) 270px, (min-width: 1024px) 23vw, (min-width: 640px) 42vw, 72vw" className="aspect-[4/5] rounded-jasa" />
          </li>
        ))}
      </ul>
    </section>
  );
}
