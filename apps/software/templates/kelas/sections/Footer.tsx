import type { Credit } from "../../shared/kind";
import type { KelasContent } from "../schema";
import { container } from "../parts";

export function Footer({ c, credit }: { c: KelasContent; credit?: Credit }) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-kelas-text text-kelas-bg">
      <div className={`${container} py-10`}>
        <p className="text-[26px] font-bold tracking-[-0.02em]">{c.business.name}</p>
        <p className="mt-2 max-w-[28rem] opacity-85">{c.footer.note ?? c.business.tagline}</p>
      </div>
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-current/20 py-4 text-sm opacity-85`}>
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
