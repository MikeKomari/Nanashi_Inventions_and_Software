import type { JasaContent } from "../schema";
import { container } from "../parts";

export function Header({ c }: { c: JasaContent }) {
  const { business, labels } = c;
  const link = "inline-flex min-h-11 items-center text-jasa-muted transition-colors hover:text-jasa-text";
  return (
    <header className={`${container} flex items-center justify-between gap-4 py-3`}>
      <a href="#top" className="flex min-h-11 items-center gap-2.5">
        <span className="jasa-wide text-[19px] leading-none sm:text-[22px]">{business.name}</span>
        <span className="hidden rounded-full border border-jasa-text/25 px-2 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-jasa-muted uppercase sm:inline">
          {business.kind}
        </span>
      </a>
      <nav aria-label={business.name} className="hidden items-center gap-7 text-[15px] font-medium md:flex">
        <a href="#layanan" className={link}>{labels.nav.services}</a>
        <a href="#booking" className={link}>{labels.nav.booking}</a>
        <a href="#lokasi" className={link}>{labels.nav.location}</a>
      </nav>
      <a
        href="#booking"
        className="jasa-lift inline-flex min-h-11 items-center rounded-full bg-jasa-accent px-5 text-sm font-bold text-jasa-on-accent"
      >
        {labels.bookShort}
      </a>
    </header>
  );
}
