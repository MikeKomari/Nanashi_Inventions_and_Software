import type { Credit } from "../../shared/kind";
import type { BakeryContent } from "../schema";
import { container } from "../parts";

export function Footer({ c, credit }: { c: BakeryContent; credit?: Credit }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bakery-scallop-top bg-bakery-cocoa text-bakery-on-cocoa">
      <div className={`${container} py-10`}>
        <p className="font-bakery-display text-[30px]">{c.business.name}</p>
        <p className="mt-2 max-w-[28rem] opacity-90">{c.footer.note ?? c.business.tagline}</p>
      </div>
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-current/20 py-4 pb-24 text-sm opacity-90 sm:pb-4`}>
        <p>
          © {year} {c.business.name}
        </p>
        {credit && (
          <a href={credit.href} className="inline-flex min-h-11 items-center underline decoration-current/40 underline-offset-4">
            {credit.label}
          </a>
        )}
      </div>
    </footer>
  );
}
