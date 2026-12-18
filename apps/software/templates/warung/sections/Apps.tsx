import { ArrowUpRight } from "lucide-react";
import type { WarungContent } from "../schema";
import { container } from "../parts";

/** Optional: links to the warung's pages on delivery apps. Plain text buttons: no app logos. */
export function Apps({ apps }: { apps: NonNullable<WarungContent["apps"]> }) {
  return (
    <section aria-label={apps.title} className={`${container} pb-4`}>
      <div data-reveal className="flex flex-col gap-3 rounded-warung border-2 border-dashed border-warung-text/20 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-warung-display text-[20px] font-semibold">{apps.title}</p>
        <ul className="flex flex-wrap gap-2">
          {apps.links.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-warung-text px-4 font-bold text-warung-bg">
                {l.name}
                <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
