import { formatPrice } from "../../shared/format";
import type { KelasContent } from "../schema";
import { container, SectionHead } from "../parts";

export function Packages({ c }: { c: KelasContent }) {
  const x = c.packages;
  return (
    <section id="paket" aria-labelledby="paket-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={x.tag} title={x.title} id="paket-title" swatch="cobalt">
        {x.intro && <p className="mt-4 text-[17px] text-kelas-muted">{x.intro}</p>}
      </SectionHead>
      <ul className="mt-10 grid gap-5 md:grid-flow-col md:auto-cols-fr">
        {x.items.map((p, i) => (
          <li key={p.id} data-reveal style={{ "--i": i } as React.CSSProperties} className="rounded-kelas border-2 border-kelas-text bg-kelas-panel p-5">
            <h3 className="text-[20px]">{p.name}</h3>
            <p className="mt-2">
              <span className="text-[34px] leading-none font-bold tracking-[-0.03em] tabular-nums">{formatPrice(p.price)}</span>
              <span className="text-kelas-muted"> {p.unit}</span>
            </p>
            <p className="mt-3 text-kelas-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
