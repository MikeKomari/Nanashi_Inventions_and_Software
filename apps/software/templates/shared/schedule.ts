// Opening hours as data a page can reason about: which days are open, which time slots are free to pick,
// and the earliest date an order can be ready (lead time). Works in the business's own time zone, so a
// salon in Makassar (WITA) shows its own "today", whatever the visitor's phone is set to.
// Calendar dates are plain "YYYY-MM-DD" strings, so no time zone can shift them by a day.

/** 1 = Senin (Monday) … 7 = Minggu (Sunday), as Indonesian calendars count. */
export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type WeeklyOpening = {
  days: number[];
  /** Shown as written, e.g. "Selasa – Minggu". */
  label: string;
  opens: string;
  closes: string;
};

export const TIME_ZONES = ["Asia/Jakarta", "Asia/Makassar", "Asia/Jayapura"] as const;
export type TimeZone = (typeof TIME_ZONES)[number];

export const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
export const fromMinutes = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Today's date and the minutes since midnight, in the business's time zone. */
export function nowIn(timeZone: string, at: Date = new Date()): { date: string; minutes: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function weekdayOf(iso: string): Weekday {
  const js = new Date(`${iso}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  return (js === 0 ? 7 : js) as Weekday;
}

/** The opening hours that apply on a date, or null when the business is closed that day. */
export function hoursOn(hours: readonly WeeklyOpening[], iso: string): WeeklyOpening | null {
  const day = weekdayOf(iso);
  return hours.find((h) => h.days.includes(day)) ?? null;
}

/**
 * The next `count` open dates, starting `leadDays` after today (0 = today may be picked).
 * Looks at most 60 days ahead, so a business closed for a long stretch never loops forever.
 */
export function openDates(hours: readonly WeeklyOpening[], today: string, count: number, leadDays = 0): string[] {
  const out: string[] = [];
  for (let i = leadDays; i < leadDays + 60 && out.length < count; i++) {
    const d = addDays(today, i);
    if (hoursOn(hours, d)) out.push(d);
  }
  return out;
}

/**
 * Start times on a date: every `stepMinutes` from opening, as long as a service of `durationMinutes` ends by
 * closing. On today, slots that start within `bufferMinutes` from now are left out.
 */
export function timeSlots(
  hours: readonly WeeklyOpening[],
  iso: string,
  opts: { stepMinutes: number; durationMinutes?: number; now?: { date: string; minutes: number }; bufferMinutes?: number },
): string[] {
  const h = hoursOn(hours, iso);
  if (!h) return [];
  const open = toMinutes(h.opens);
  const close = toMinutes(h.closes);
  const duration = opts.durationMinutes ?? opts.stepMinutes;
  const earliest = opts.now && opts.now.date === iso ? opts.now.minutes + (opts.bufferMinutes ?? 30) : -1;
  const out: string[] = [];
  for (let m = open; m + duration <= close; m += opts.stepMinutes) {
    if (m >= earliest) out.push(fromMinutes(m));
  }
  return out;
}

/** "open" with today's hours, or "closed" (also after closing time). For the hero's "Buka hari ini" line. */
export function todayStatus(hours: readonly WeeklyOpening[], now: { date: string; minutes: number }) {
  const h = hoursOn(hours, now.date);
  if (!h) return { open: false as const };
  const isOpen = now.minutes >= toMinutes(h.opens) && now.minutes < toMinutes(h.closes);
  return { open: isOpen, opens: h.opens, closes: h.closes, laterToday: now.minutes < toMinutes(h.opens) };
}
