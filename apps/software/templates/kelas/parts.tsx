// Small pieces shared by the Kelas sections. No business or display text lives here.
// Used by server sections and client islands, so nothing here may be server-only.
import Image from "next/image";
import { asset } from "@/lib/site";
import { formatTime } from "../shared/format";
import { fromMinutes, toMinutes } from "../shared/schedule";
import type { KelasPhoto, Swatch } from "./schema";

export const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8";
export const button = "kelas-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-kelas-accent px-6 text-[16px] font-bold text-kelas-on-accent";
export const ghost = "kelas-press inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-kelas-text px-6 text-[16px] font-bold";

/** Background + text classes for each paint swatch. */
export const SWATCH: Record<Swatch, string> = {
  tomato: "bg-kelas-tomato text-kelas-on-tomato",
  cobalt: "bg-kelas-cobalt text-kelas-on-cobalt",
  sunflower: "bg-kelas-sunflower text-kelas-on-sunflower",
};

/** "09:00" + 90 minutes → "09.00–10.30". */
export const timeRange = (start: string, minutes: number) => `${formatTime(start)}–${formatTime(fromMinutes(toMinutes(start) + minutes))}`;

/** A handwritten note in the margin. */
export function Hand({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-kelas-hand text-[22px] leading-tight font-medium text-kelas-muted ${className}`}>{children}</p>;
}

export function SectionHead({ tag, title, id, swatch = "sunflower", children }: { tag: string; title: string; id: string; swatch?: Swatch; children?: React.ReactNode }) {
  return (
    <div className="max-w-[40rem]" data-reveal>
      <p className="text-[14px] font-bold tracking-[0.08em] uppercase">
        <span className={`kelas-blob inline-block px-3 py-1 ${SWATCH[swatch]}`}>{tag}</span>
      </p>
      <h2 id={id} className="mt-4 text-[38px] sm:text-[54px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export function Photo({ photo, sizes, className = "", lcp = false }: { photo: KelasPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={asset(photo.src)} alt={photo.alt} fill sizes={sizes} loading={lcp ? "eager" : "lazy"} fetchPriority={lcp ? "high" : "auto"} className="object-cover" />
    </div>
  );
}

/** Initials for a teacher's drawn avatar: "Laras Wening" → "LW". */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
