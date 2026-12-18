import { formatPrice } from "../../shared/format";
import type { UsahaContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Services({ c, n }: { c: UsahaContent; n: number }) {
  const s = c.services;
  return (
    <section id="layanan" aria-labelledby="layanan-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead n={n} tag={s.tag} title={s.title} id="layanan-title">
        {s.intro && <p className="mt-4 text-[17px] text-usaha-muted">{s.intro}</p>}
      </SectionHead>
      <ol className="mt-10 grid border-t border-l border-usaha-line sm:grid-cols-2 lg:grid-cols-3">
        {s.items.map((it, i) => (
          <li key={it.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex flex-col border-r border-b border-usaha-line bg-usaha-panel p-5 sm:p-6">
            <span className="usaha-label text-usaha-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-[21px]">{it.title}</h3>
            <p className="mt-2 text-usaha-muted">{it.body}</p>
            {it.price && (
              <p className="mt-auto pt-4 font-semibold">
                <span className="text-[14px] font-medium text-usaha-muted">{c.labels.from} </span>
                <span className="tabular-nums">{formatPrice(it.price)}</span>
                {it.unit && <span className="text-[14px] font-medium text-usaha-muted"> {it.unit}</span>}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
