import type { JasaContent } from "../schema";
import { container, SectionHead, Stripe } from "../parts";
import { BookingCard } from "./BookingCard";

/** The dark band with the booking ticket: the reason to buy this template. */
export function Booking({ c }: { c: JasaContent }) {
  const { booking, business } = c;
  const services = c.services.categories.flatMap((cat) => cat.items);
  return (
    <section id="booking" aria-labelledby="booking-title" className="scroll-mt-2 bg-jasa-band text-jasa-on-band">
      <Stripe />
      <div className={`${container} grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-14`}>
        <div className="min-w-0 lg:pt-4">
          <SectionHead tag={booking.tag} title={booking.title} id="booking-title" onBand>
            {booking.intro && <p className="mt-4 text-[17px] opacity-85">{booking.intro}</p>}
          </SectionHead>
        </div>
        <BookingCard
          booking={booking}
          services={services}
          hours={business.hours}
          timeZone={business.timeZone}
          whatsapp={business.whatsapp.number}
          from={c.labels.from}
          minutesLabel={c.labels.minutes}
        />
      </div>
    </section>
  );
}
