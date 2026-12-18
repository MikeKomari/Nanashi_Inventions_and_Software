"use client";

import { useState } from "react";
import type { UsahaContent } from "../schema";
import { Photo } from "../parts";

/** Project cards with category chips (only when there are 2+ categories). Filtering happens on the page. */
export function ProjectGrid({ projects, all }: { projects: NonNullable<UsahaContent["projects"]>; all: string }) {
  const categories = [...new Set(projects.items.map((p) => p.category))];
  const [cat, setCat] = useState<string | null>(null);
  const shown = cat ? projects.items.filter((p) => p.category === cat) : projects.items;
  const chip = "inline-flex min-h-11 shrink-0 items-center border px-4 text-[15px] font-medium data-[on=true]:border-usaha-text data-[on=true]:bg-usaha-text data-[on=true]:text-usaha-bg border-usaha-line bg-usaha-panel";
  return (
    <>
      {categories.length > 1 && (
        <div role="radiogroup" aria-label={projects.title} className="usaha-scroll-x -mx-4 mt-8 flex scroll-px-4 gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {[null, ...categories].map((k) => (
            <button key={k ?? "all"} type="button" role="radio" aria-checked={cat === k} data-on={cat === k} onClick={() => setCat(k)} className={chip}>
              {k ?? all}
              <span className="usaha-label ml-2 opacity-60 tabular-nums">{k ? projects.items.filter((p) => p.category === k).length : projects.items.length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {shown.map((p) => (
          <li key={p.title} className="usaha-fade">
            <figure className="h-full border border-usaha-line bg-usaha-panel">
              <Photo photo={p.photo} sizes="(min-width: 1160px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="aspect-[4/3]" />
              <figcaption className="p-4">
                <p className="usaha-label flex justify-between gap-3 text-usaha-muted">
                  <span>{p.category}</span>
                  <span className="tabular-nums">{p.year}</span>
                </p>
                <p className="mt-2 text-[18px] font-semibold">{p.title}</p>
                <p className="text-[15px] text-usaha-muted">
                  {p.place}
                  {p.note && ` · ${p.note}`}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
