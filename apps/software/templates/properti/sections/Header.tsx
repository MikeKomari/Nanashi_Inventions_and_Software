import { MessageCircle } from "lucide-react";
import type { PropertiContent } from "../schema";
import { container } from "../parts";

/** The round monogram, used in the header and on the About section. */
export function Monogram({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full border border-current font-properti-serif leading-none ${className}`}>
      {text}
    </span>
  );
}

/** `home` is the main page's address, so the header works the same on a listing page. */
export function Header({ c, home, chatHref }: { c: PropertiContent; home: string; chatHref: string }) {
  const link = "inline-flex min-h-11 items-center text-properti-muted transition-colors hover:text-properti-text";
  return (
    <header className="border-b border-properti-text/10">
      <div className={`${container} flex items-center justify-between gap-4 py-3`}>
        <a href={`${home}#top`} className="flex min-h-11 items-center gap-3">
          <Monogram text={c.business.monogram} className="size-10 text-[17px]" />
          <span className="leading-tight">
            <span className="block font-properti-serif text-[22px]">{c.business.name}</span>
            <span className="block text-[12px] font-semibold tracking-[0.06em] text-properti-muted uppercase">{c.business.kind}</span>
          </span>
        </a>
        <nav aria-label={c.business.name} className="hidden items-center gap-7 text-[15px] font-semibold md:flex">
          <a href={`${home}#listing`} className={link}>{c.labels.nav.listings}</a>
          <a href={`${home}#tentang`} className={link}>{c.labels.nav.about}</a>
          <a href={`${home}#kontak`} className={link}>{c.labels.nav.contact}</a>
        </nav>
        <a href={chatHref} target="_blank" rel="noopener noreferrer" className="properti-lift inline-flex min-h-11 items-center gap-2 rounded-full bg-properti-accent px-4 text-sm font-bold text-properti-on-accent">
          <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
          {c.labels.chat}
        </a>
      </div>
    </header>
  );
}
