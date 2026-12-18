// Small pieces shared by the Bakery sections. No business or display text lives here.
import Image from "next/image";
import { asset } from "@/lib/site";
import type { BakeryPhoto } from "./schema";

export const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8";
export const button = "bakery-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-bakery-accent px-6 text-[16px] font-bold text-bakery-on-accent";
export const ghost = "bakery-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-bakery-text/20 bg-bakery-panel px-6 text-[16px] font-bold";

/** A butter-yellow label, slightly tilted like a sticker on a box. */
export function Sticker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block -rotate-2 rounded-[10px] bg-bakery-butter px-3 py-1 text-[13px] font-bold tracking-[0.06em] text-bakery-on-butter uppercase ${className}`}>
      {children}
    </span>
  );
}

export function SectionHead({ tag, title, id, children }: { tag: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-[40rem]" data-reveal>
      <Sticker>{tag}</Sticker>
      <h2 id={id} className="mt-4 text-[36px] sm:text-[50px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export function Photo({ photo, sizes, className = "", lcp = false }: { photo: BakeryPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={asset(photo.src)} alt={photo.alt} fill sizes={sizes} loading={lcp ? "eager" : "lazy"} fetchPriority={lcp ? "high" : "auto"} className="object-cover" />
    </div>
  );
}
