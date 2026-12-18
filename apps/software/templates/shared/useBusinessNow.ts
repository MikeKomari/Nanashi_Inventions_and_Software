// "Now" in the business's time zone, for parts of a page that depend on the clock (open today, free slots).
// Pages are built ahead of time, so the server snapshot is null: those parts render after the page loads,
// never with a stale build-time clock, and never with a hydration mismatch.
import { useSyncExternalStore } from "react";
import { nowIn } from "./schedule";

function subscribe(onChange: () => void) {
  const t = setInterval(onChange, 30_000);
  return () => clearInterval(t);
}

export function useBusinessNow(timeZone: string): { date: string; minutes: number } | null {
  // A string snapshot, so React sees the same value until the minute changes.
  const snap = useSyncExternalStore(
    subscribe,
    () => {
      const n = nowIn(timeZone);
      return `${n.date}|${n.minutes}`;
    },
    () => null,
  );
  if (!snap) return null;
  const [date, minutes] = snap.split("|");
  return { date: date!, minutes: Number(minutes) };
}
