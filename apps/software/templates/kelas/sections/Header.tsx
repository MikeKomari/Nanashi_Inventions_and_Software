import type { KelasContent } from "../schema";
import { container } from "../parts";

export function Header({ c }: { c: KelasContent }) {
  const link = "inline-flex min-h-11 items-center font-bold text-kelas-muted transition-colors hover:text-kelas-text";
  return (
    <header>
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <a href="#top" className="flex min-h-11 items-center gap-2.5">
          {/* Three swatches as the mark. */}
          <span aria-hidden="true" className="flex -space-x-1.5">
            <span className="kelas-blob size-5 bg-kelas-tomato" />
            <span className="kelas-blob size-5 bg-kelas-cobalt" />
            <span className="kelas-blob size-5 bg-kelas-sunflower" />
          </span>
          <span className="leading-tight">
            <span className="block text-[19px] font-bold tracking-[-0.02em]">{c.business.name}</span>
            <span className="block text-[12px] font-bold tracking-[0.06em] text-kelas-muted uppercase">{c.business.kind}</span>
          </span>
        </a>
        <nav aria-label={c.business.name} className="hidden items-center gap-7 md:flex">
          <a href="#jadwal" className={link}>{c.labels.nav.schedule}</a>
          <a href="#kelas" className={link}>{c.labels.nav.classes}</a>
          <a href="#paket" className={link}>{c.labels.nav.packages}</a>
        </nav>
        <a href="#daftar" className="kelas-press inline-flex min-h-11 items-center rounded-full bg-kelas-accent px-4 text-[15px] font-bold text-kelas-on-accent">
          {c.labels.nav.signup}
        </a>
      </div>
    </header>
  );
}
