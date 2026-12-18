import type { JasaContent } from "../schema";
import { container, SectionHead, ServicePrice } from "../parts";

/** Price list: one ticket card per category, each service with its time and price. */
export function Services({ c }: { c: JasaContent }) {
  const { services, labels } = c;
  return (
    <section id="layanan" aria-labelledby="layanan-title" className={`${container} scroll-mt-4 py-12 sm:py-20`}>
      <SectionHead tag={services.tag} title={services.title} id="layanan-title">
        {services.intro && <p className="mt-4 text-[17px] text-jasa-muted">{services.intro}</p>}
      </SectionHead>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.categories.map((cat, i) => (
          <div
            key={cat.id}
            data-reveal
            style={{ "--i": i, "--notch": "64px" } as React.CSSProperties}
            className="jasa-ticket px-5 pt-5 pb-3 sm:px-6"
          >
            <h3 className="text-[20px] sm:text-[22px]">{cat.name}</h3>
            {/* The dashed tear line sits level with the notches. */}
            <div aria-hidden="true" className="mt-5 border-t-2 border-dashed border-jasa-text/15" />
            <ul className="divide-y divide-jasa-text/10">
              {cat.items.map((s) => (
                <li key={s.id} className="py-3.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-bold">
                      {s.name}
                      {s.tag && (
                        <span className="ml-2 inline-block translate-y-[-2px] rounded-full bg-jasa-accent px-2 py-0.5 align-middle text-[11px] leading-none font-bold tracking-[0.04em] text-jasa-on-accent uppercase">
                          {s.tag}
                        </span>
                      )}
                    </p>
                    <ServicePrice s={s} from={labels.from} className="shrink-0 font-bold text-jasa-accent" />
                  </div>
                  {(s.description || s.minutes) && (
                    <p className="mt-0.5 text-[15px] leading-normal text-jasa-muted">
                      {s.minutes && (
                        <span className="tabular-nums">
                          {s.minutes} {labels.minutes}
                        </span>
                      )}
                      {s.minutes && s.description && " · "}
                      {s.description}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
