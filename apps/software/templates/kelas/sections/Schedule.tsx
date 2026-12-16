"use client";

import { useState } from "react";
import type { KelasContent, KelasLesson, KelasSlot } from "../schema";
import { SWATCH, timeRange } from "../parts";
import { useSignup } from "./SignupState";

type Props = { slots: KelasSlot[]; lessons: KelasLesson[]; teachers: KelasContent["teachers"]["items"]; labels: KelasContent["labels"] };

/**
 * The week: day tabs on phones, a week grid from large screens. Each slot is a button that fills the
 * sign-up form with that class and time.
 */
export function Schedule({ slots, lessons, teachers, labels }: Props) {
  const { slot: picked, pick } = useSignup();
  const days = [...new Set(slots.map((s) => s.day))].sort((a, b) => a - b);
  const [day, setDay] = useState(days[0]!);
  const byDay = (d: number) => slots.filter((s) => s.day === d).sort((a, b) => a.start.localeCompare(b.start));

  const card = (s: KelasSlot) => {
    const l = lessons.find((x) => x.id === s.lesson)!;
    const t = teachers.find((x) => x.id === s.teacher)!;
    const on = picked === s.id;
    return (
      <button
        key={s.id}
        type="button"
        onClick={() => pick(l.id, s.id)}
        aria-pressed={on}
        aria-label={`${labels.pickSlot}: ${l.name}, ${labels.days[s.day - 1]} ${timeRange(s.start, l.minutes)}, ${t.name}`}
        className="kelas-press kelas-fade grid w-full gap-1 rounded-kelas border-2 border-kelas-text/15 bg-kelas-panel p-3 text-left aria-pressed:border-kelas-text"
      >
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className={`kelas-blob size-4 shrink-0 ${SWATCH[l.swatch]}`} />
          <span className="text-[14px] font-bold tabular-nums">{timeRange(s.start, l.minutes)}</span>
        </span>
        <span className="text-[16px] leading-snug font-bold">{l.name}</span>
        <span className="text-[14px] text-kelas-muted">
          {l.level} · {t.name}
        </span>
        <span className="mt-1 text-[13px] font-bold text-kelas-cobalt underline decoration-2 underline-offset-4">{labels.pickSlot} →</span>
      </button>
    );
  };

  return (
    <>
      {/* Phones and tablets: one day at a time. */}
      <div className="lg:hidden">
        <div role="tablist" aria-label={labels.nav.schedule} className="kelas-scroll-x -mx-4 mt-8 flex gap-2 overflow-x-auto px-4">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={day === d}
              aria-controls="jadwal-hari"
              onClick={() => setDay(d)}
              className="kelas-press min-h-11 shrink-0 rounded-full border-2 border-kelas-text/20 bg-kelas-panel px-4 font-bold aria-selected:border-kelas-text aria-selected:bg-kelas-text aria-selected:text-kelas-bg"
            >
              {labels.days[d - 1]}
            </button>
          ))}
        </div>
        <div id="jadwal-hari" role="tabpanel" aria-label={labels.days[day - 1]} className="mt-4 grid gap-3 sm:grid-cols-2">
          {byDay(day).map(card)}
        </div>
      </div>

      {/* Large screens: the whole week. */}
      <div className="mt-10 hidden gap-3 lg:grid" style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}>
        {days.map((d) => (
          <div key={d} className="min-w-0">
            <h3 className="border-b-2 border-kelas-text pb-2 text-[17px]">{labels.days[d - 1]}</h3>
            <div className="mt-3 grid gap-3">{byDay(d).map(card)}</div>
          </div>
        ))}
      </div>
    </>
  );
}
