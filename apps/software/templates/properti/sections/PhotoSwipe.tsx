"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { asset } from "@/lib/site";
import type { PropertiPhoto } from "../schema";

/** A listing's photos: swipe on phones, arrows on bigger screens, and a "Foto 2 dari 5" counter. */
export function PhotoSwipe({ photos, photoOf, prev, next }: { photos: PropertiPhoto[]; photoOf: string; prev: string; next: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const n = photos.length;

  const onScroll = () => {
    const el = track.current;
    if (el) setAt(Math.min(n - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  };
  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  const arrow = "absolute top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-properti-panel/90 text-properti-text disabled:opacity-0 sm:grid";

  return (
    <div className="relative">
      <ul ref={track} onScroll={onScroll} className="properti-scroll-x flex overflow-x-auto rounded-properti">
        {photos.map((p, i) => (
          <li key={p.src} className="relative aspect-[4/3] w-full shrink-0 lg:aspect-[16/10]">
            <Image src={asset(p.src)} alt={p.alt} fill sizes="(min-width: 1180px) 720px, (min-width: 1024px) 60vw, 92vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="object-cover" />
          </li>
        ))}
      </ul>
      {n > 1 && (
        <>
          <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label={prev} className={`${arrow} left-3`}>
            <ChevronLeft size={22} strokeWidth={2} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(at + 1)} disabled={at === n - 1} aria-label={next} className={`${arrow} right-3`}>
            <ChevronRight size={22} strokeWidth={2} aria-hidden="true" />
          </button>
          <p aria-live="polite" className="absolute right-3 bottom-3 rounded-full bg-properti-text/80 px-3 py-1 text-[13px] font-semibold text-properti-bg tabular-nums">
            {photoOf.replace("{i}", String(at + 1)).replace("{n}", String(n))}
          </p>
        </>
      )}
    </div>
  );
}
