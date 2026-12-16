import type { KelasContent } from "../schema";
import { container, initials, SectionHead, SWATCH } from "../parts";

/** Teachers without photos: initials on a paint blob, a role and a short bio. */
export function Teachers({ c }: { c: KelasContent }) {
  const x = c.teachers;
  return (
    <section id="pengajar" aria-labelledby="pengajar-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={x.tag} title={x.title} id="pengajar-title" swatch="sunflower" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {x.items.map((t, i) => (
          <li key={t.id} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex gap-4">
            <span aria-hidden="true" className={`kelas-blob grid size-16 shrink-0 place-items-center text-[22px] font-bold ${SWATCH[t.swatch]}`}>
              {initials(t.name)}
            </span>
            <div>
              <h3 className="text-[19px]">{t.name}</h3>
              <p className="text-[14px] font-bold text-kelas-muted">{t.role}</p>
              <p className="mt-1.5">{t.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
