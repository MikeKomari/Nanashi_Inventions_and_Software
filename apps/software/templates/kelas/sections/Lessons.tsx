import { Clock, Users } from "lucide-react";
import type { KelasContent } from "../schema";
import { container, Hand, Photo, SectionHead, SWATCH } from "../parts";

export function Lessons({ c }: { c: KelasContent }) {
  const x = c.lessons;
  return (
    <section id="kelas" aria-labelledby="kelas-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={x.tag} title={x.title} id="kelas-title" swatch="tomato" />
      <ul className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {x.items.map((l, i) => (
          <li key={l.id} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <article className="kelas-tape flex h-full flex-col rounded-kelas border-2 border-kelas-text/15 bg-kelas-panel p-3">
              {l.photo && <Photo photo={l.photo} sizes="(min-width: 1160px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw" className="aspect-[4/3] rounded-[8px]" />}
              <div className="flex flex-1 flex-col p-2 pt-4">
                <p className="flex flex-wrap gap-1.5">
                  <span className={`kelas-blob px-2.5 py-0.5 text-[13px] font-bold ${SWATCH[l.swatch]}`}>{l.level}</span>
                </p>
                <h3 className="mt-2 text-[20px]">{l.name}</h3>
                <p className="mt-1 text-[15px] text-kelas-muted">{l.description}</p>
                <dl className="mt-3 grid gap-1 text-[14px] font-bold">
                  <div className="flex items-center gap-1.5">
                    <dt>
                      <Users size={15} strokeWidth={2.25} aria-hidden="true" />
                    </dt>
                    <dd>{l.audience}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <dt>
                      <Clock size={15} strokeWidth={2.25} aria-hidden="true" />
                    </dt>
                    <dd>
                      {l.minutes} {c.labels.minutes}
                    </dd>
                  </div>
                </dl>
                {l.note && <Hand className="mt-auto -rotate-2 pt-3">{l.note}</Hand>}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
