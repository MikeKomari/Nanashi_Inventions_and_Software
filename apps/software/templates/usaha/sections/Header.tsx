import type { UsahaContent } from "../schema";
import { button, container } from "../parts";

export function Header({ c }: { c: UsahaContent }) {
  const link = "inline-flex min-h-11 items-center text-usaha-muted transition-colors hover:text-usaha-text";
  return (
    <header className="border-b border-usaha-line bg-usaha-bg">
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <a href="#top" className="flex min-h-11 items-center gap-3">
          {/* A drawn mark: a square with one corner cut, like a plan's title block. */}
          <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0">
            <path d="M2 2h24v16l-8 8H2z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M18 26v-8h8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="leading-tight">
            <span className="block text-[18px] font-semibold">{c.business.name}</span>
            <span className="usaha-label block text-[11px] text-usaha-muted">{c.business.kind}</span>
          </span>
        </a>
        <nav aria-label={c.business.name} className="hidden items-center gap-7 text-[15px] lg:flex">
          <a href="#layanan" className={link}>{c.labels.nav.services}</a>
          {c.projects && <a href="#proyek" className={link}>{c.labels.nav.projects}</a>}
          <a href="#cara-kerja" className={link}>{c.labels.nav.process}</a>
        </nav>
        <a href="#penawaran" className={`${button} min-h-11 px-4 text-sm`}>
          {c.labels.nav.quote}
        </a>
      </div>
    </header>
  );
}
