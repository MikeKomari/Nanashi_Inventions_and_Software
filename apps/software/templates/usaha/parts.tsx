// Small pieces shared by the Usaha sections. No business or display text lives here.
import Image from "next/image";
import { asset } from "@/lib/site";
import type { UsahaPhoto } from "./schema";

export const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8";

/** "02 / LAYANAN" with a short rule, then the title. Numbers come from the section's place on the page. */
export function SectionHead({ n, tag, title, id, onBand = false, children }: { n: number; tag: string; title: string; id: string; onBand?: boolean; children?: React.ReactNode }) {
  return (
    <div className="max-w-[42rem]" data-reveal>
      <p className={`usaha-label flex items-center gap-3 ${onBand ? "text-usaha-on-band" : "text-usaha-muted"}`}>
        <span className="tabular-nums">{String(n).padStart(2, "0")}</span>
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
        {tag}
      </p>
      <h2 id={id} className="mt-4 text-[30px] sm:text-[42px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export function Photo({ photo, sizes, className = "", lcp = false }: { photo: UsahaPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={asset(photo.src)} alt={photo.alt} fill sizes={sizes} loading={lcp ? "eager" : "lazy"} fetchPriority={lcp ? "high" : "auto"} className="object-cover" />
    </div>
  );
}

export const button = "usaha-lift inline-flex min-h-12 items-center justify-center gap-2 bg-usaha-accent px-6 text-[15px] font-semibold text-usaha-on-accent";
export const ghost = "inline-flex min-h-12 items-center justify-center gap-2 border border-usaha-text/30 px-6 text-[15px] font-semibold transition-colors hover:border-usaha-text";
