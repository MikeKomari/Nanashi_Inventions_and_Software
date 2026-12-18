import { Truck } from "lucide-react";
import type { JasaContent } from "../schema";
import { container, SectionHead } from "../parts";

/** Optional: pick-up and delivery areas (laundry). */
export function Pickup({ pickup }: { pickup: NonNullable<JasaContent["pickup"]> }) {
  return (
    <section aria-labelledby="antar-title" className={`${container} py-12 sm:py-20`}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <SectionHead tag={pickup.tag} title={pickup.title} id="antar-title">
          <p className="mt-4 text-[17px] text-jasa-muted">{pickup.body}</p>
        </SectionHead>
        <div data-reveal className="jasa-ticket p-5 sm:p-6" style={{ "--notch": "50%" } as React.CSSProperties}>
          <p className="flex items-center gap-2 font-bold">
            <Truck size={20} strokeWidth={2} aria-hidden="true" className="text-jasa-accent" />
            {pickup.fee}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pickup.areas.map((a) => (
              <li key={a} className="rounded-full border border-jasa-text/20 px-3 py-1.5 text-[14px] font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
