"use client";

import { formatTime } from "../../shared/format";
import { todayStatus, type WeeklyOpening } from "../../shared/schedule";
import { useBusinessNow } from "../../shared/useBusinessNow";

/** "Buka hari ini · 10.00–21.00" with a dot, or "Tutup hari ini". Rendered after load (the page is static). */
export function OpenToday({
  hours,
  timeZone,
  labels,
}: {
  hours: WeeklyOpening[];
  timeZone: string;
  labels: { openToday: string; closedToday: string; opensLater: string };
}) {
  const now = useBusinessNow(timeZone);
  // Same height before and after load, so nothing shifts.
  if (!now) return <p className="min-h-8" aria-hidden="true" />;
  const s = todayStatus(hours, now);
  const range = s.opens ? `${formatTime(s.opens)}–${formatTime(s.closes)}` : "";
  const label = s.open ? labels.openToday : s.laterToday ? labels.opensLater : labels.closedToday;
  return (
    <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-jasa-text/20 bg-jasa-panel px-3 text-sm font-semibold">
      <span aria-hidden="true" className={`size-2 rounded-full ${s.open ? "bg-[#1F8A4C]" : "bg-jasa-muted"}`} />
      {label}
      {range && (s.open || s.laterToday) && <span className="font-normal text-jasa-muted tabular-nums">· {range}</span>}
    </p>
  );
}
