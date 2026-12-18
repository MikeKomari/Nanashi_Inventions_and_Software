import type { BakeryContent } from "../schema";
import { container } from "../parts";
import { OrderLink } from "./OrderBar";

export function Header({ c }: { c: BakeryContent }) {
  const link = "inline-flex min-h-11 items-center font-bold text-bakery-muted transition-colors hover:text-bakery-text";
  return (
    <header className="bg-bakery-bg">
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <a href="#top" className="flex min-h-11 flex-col justify-center leading-tight">
          <span className="font-bakery-display text-[24px]">{c.business.name}</span>
          <span className="text-[12px] font-bold tracking-[0.06em] text-bakery-muted uppercase">{c.business.kind}</span>
        </a>
        <nav aria-label={c.business.name} className="hidden items-center gap-7 md:flex">
          <a href="#produk" className={link}>{c.labels.nav.products}</a>
          {c.catering && <a href="#katering" className={link}>{c.labels.nav.catering}</a>}
          <a href="#lokasi" className={link}>{c.labels.hours}</a>
        </nav>
        <OrderLink label={c.labels.nav.order} />
      </div>
    </header>
  );
}
