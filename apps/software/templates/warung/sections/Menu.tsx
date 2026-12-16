import { formatPrice } from "../../shared/format";
import type { WarungContent, WarungItem } from "../schema";
import { container, ItemTags, Photo, SectionHead } from "../parts";
import { Qty } from "./Qty";

function Row({ item, c }: { item: WarungItem; c: WarungContent }) {
  return (
    <li className="flex gap-3.5 py-4">
      {item.photo && (
        <Photo photo={item.photo} sizes="88px" className="size-[88px] shrink-0 rounded-[14px] sm:size-24" />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <ItemTags ids={item.tags} tags={c.tags} />
        <h4 className={`font-warung-display text-[19px] leading-snug font-semibold ${item.tags.length ? "mt-1.5" : ""}`}>{item.name}</h4>
        {item.description && <p className="mt-0.5 text-[15px] leading-normal text-warung-muted">{item.description}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-2.5">
          <p className="font-extrabold text-warung-accent tabular-nums">{formatPrice(item.price)}</p>
          <Qty id={item.id} name={item.name} labels={c.labels} />
        </div>
      </div>
    </li>
  );
}

/** The price board: category chips, then each category as a list with + / − buttons. */
export function Menu({ c }: { c: WarungContent }) {
  const { menu } = c;
  return (
    <section id="menu" aria-labelledby="menu-title" className={`${container} scroll-mt-2 py-14 sm:py-20`}>
      <SectionHead tag={menu.tag} title={menu.title} id="menu-title">
        {menu.intro && <p className="mt-4 text-[17px] text-warung-muted">{menu.intro}</p>}
      </SectionHead>
      <nav aria-label={menu.title} className="warung-scroll-x -mx-4 mt-8 flex scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {menu.categories.map((cat) => (
          <a
            key={cat.id}
            href={`#menu-${cat.id}`}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border-2 border-warung-text/15 bg-warung-panel px-4 text-[15px] font-bold transition-colors hover:border-warung-text/40"
          >
            {cat.name}
          </a>
        ))}
      </nav>
      <div className="mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-2">
        {menu.categories.map((cat, i) => (
          <div key={cat.id} id={`menu-${cat.id}`} data-reveal style={{ "--i": i } as React.CSSProperties} className="scroll-mt-4 rounded-warung bg-warung-panel px-4 pt-4 pb-1 sm:px-6">
            <h3 className="border-b-2 border-dashed border-warung-text/15 pb-3 text-[26px]">{cat.name}</h3>
            <ul className="divide-y divide-warung-text/10">
              {cat.items.map((item) => (
                <Row key={item.id} item={item} c={c} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
