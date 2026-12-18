import type { WarungContent } from "../schema";
import { container } from "../parts";
import { CartButton } from "./Cart";

/** The painted signboard: name and kind on turmeric yellow, with a scalloped awning edge. */
export function Header({ c }: { c: WarungContent }) {
  const link = "inline-flex min-h-11 items-center font-bold opacity-80 transition-opacity hover:opacity-100";
  return (
    <header className="warung-awning bg-warung-sign pb-4 text-warung-on-sign">
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <a href="#top" className="flex min-h-11 flex-col justify-center leading-none">
          <span className="font-warung-display text-[24px] font-semibold sm:text-[28px]">{c.business.name}</span>
          <span className="mt-1 text-[12px] font-extrabold tracking-[0.08em] uppercase opacity-80">{c.business.kind}</span>
        </a>
        <nav aria-label={c.business.name} className="hidden items-center gap-7 md:flex">
          <a href="#menu" className={link}>{c.labels.nav.menu}</a>
          {c.packages && <a href="#paket" className={link}>{c.labels.nav.packages}</a>}
          <a href="#lokasi" className={link}>{c.labels.nav.location}</a>
        </nav>
        <CartButton label={c.labels.viewCart} />
      </div>
    </header>
  );
}
