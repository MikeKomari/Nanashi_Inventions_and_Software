import type { BakeryContent } from "../schema";
import { container, SectionHead } from "../parts";
import { ProductCard } from "./ProductCard";

export function Products({ c }: { c: BakeryContent }) {
  const p = c.products;
  return (
    <section id="produk" aria-labelledby="produk-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
      <SectionHead tag={p.tag} title={p.title} id="produk-title">
        {p.intro && <p className="mt-4 text-[17px] text-bakery-muted">{p.intro}</p>}
      </SectionHead>
      {p.categories.length > 1 && (
        <nav aria-label={p.title} className="bakery-scroll-x -mx-4 mt-6 flex scroll-px-4 gap-2 overflow-x-auto px-4">
          {p.categories.map((cat) => (
            <a key={cat.id} href={`#kategori-${cat.id}`} className="bakery-press inline-flex min-h-11 shrink-0 items-center rounded-full border-2 border-bakery-text/15 bg-bakery-panel px-4 font-bold">
              {cat.name}
            </a>
          ))}
        </nav>
      )}
      {p.categories.map((cat) => (
        <div key={cat.id} id={`kategori-${cat.id}`} className="mt-10 scroll-mt-4">
          <h3 className="font-bakery-display text-[26px] font-normal">{cat.name}</h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((item, i) => (
              <li key={item.id} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                <ProductCard p={item} labels={c.labels} defaultLead={c.order.leadDays} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
