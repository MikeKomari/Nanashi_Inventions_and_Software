"use client";

import { formatPrice } from "../../shared/format";
import { weekdayOf } from "../../shared/schedule";
import { useBusinessNow } from "../../shared/useBusinessNow";
import type { WarungContent } from "../schema";
import { Qty } from "./Qty";

/** "Menu hari ini": the item set for today's weekday in the content file. Rendered after load (static page). */
export function TodaySpecial({
  today,
  timeZone,
  items,
  labels,
}: {
  today: NonNullable<WarungContent["today"]>;
  timeZone: string;
  items: Record<string, { name: string; price: number }>;
  labels: WarungContent["labels"];
}) {
  const now = useBusinessNow(timeZone);
  const entry = now ? today.days.find((d) => d.days.includes(weekdayOf(now.date))) : undefined;
  const item = entry ? items[entry.item] : undefined;
  // Before load it keeps its height so the page does not jump; on a day without a special it disappears.
  if (now && !item) return null;
  return (
    <div className={`min-h-[92px] rounded-[18px] bg-warung-sign p-4 text-warung-on-sign shadow-[0_18px_40px_-22px_rgb(0_0_0/0.55)] ${item ? "" : "invisible"}`}>
      {item && entry && (
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] font-extrabold tracking-[0.08em] uppercase">{today.tag}</p>
            <p className="mt-1 font-warung-display text-[21px] leading-tight font-semibold">{item.name}</p>
            <p className="text-[14px] font-bold">
              {formatPrice(item.price)}
              {entry.note && <span className="font-semibold opacity-80"> · {entry.note}</span>}
            </p>
          </div>
          <Qty id={entry.item} name={item.name} labels={labels} />
        </div>
      )}
    </div>
  );
}
