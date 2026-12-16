// Small pieces shared by the Warung sections. No business or display text lives here.
import Image from "next/image";
import { asset } from "@/lib/site";
import type { WarungContent, WarungPhoto } from "./schema";

export const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8";

const TONES = {
  accent: "bg-warung-accent text-warung-on-accent",
  sign: "bg-warung-sign text-warung-on-sign",
  leaf: "bg-warung-leaf text-warung-on-leaf",
} as const;

export function Pill({ tone = "sign", children, className = "" }: { tone?: keyof typeof TONES; children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] leading-none font-extrabold tracking-[0.03em] uppercase ${TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function ItemTags({ ids, tags }: { ids: string[]; tags: WarungContent["tags"] }) {
  if (ids.length === 0) return null;
  return (
    <span className="flex flex-wrap gap-1.5">
      {ids.map((id) => {
        const t = tags.find((x) => x.id === id)!;
        return (
          <Pill key={id} tone={t.tone}>
            {t.name}
          </Pill>
        );
      })}
    </span>
  );
}

export function SectionHead({ tag, title, id, children, onLeaf = false }: { tag: string; title: string; id: string; children?: React.ReactNode; onLeaf?: boolean }) {
  return (
    <div className="max-w-[40rem]" data-reveal>
      <Pill tone={onLeaf ? "sign" : "sign"}>{tag}</Pill>
      <h2 id={id} className="mt-3 text-[34px] sm:text-[48px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

export function Photo({ photo, sizes, className = "", lcp = false }: { photo: WarungPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={asset(photo.src)}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={lcp ? "eager" : "lazy"}
        fetchPriority={lcp ? "high" : "auto"}
        className="object-cover"
      />
    </div>
  );
}
