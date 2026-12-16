"use client";

import { useId, useMemo, useState } from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { formatDate, formatDateShort, formatPrice, formatTime } from "../../shared/format";
import { hoursOn, openDates, timeSlots, toMinutes, type WeeklyOpening } from "../../shared/schedule";
import { useBusinessNow } from "../../shared/useBusinessNow";
import { waField, waLink, waMessage } from "../../shared/whatsapp";
import type { JasaContent, JasaService } from "../schema";

type Props = {
  booking: JasaContent["booking"];
  services: JasaService[];
  hours: WeeklyOpening[];
  timeZone: string;
  whatsapp: string;
  from: string;
  minutesLabel: string;
};

const chip =
  "jasa-pick inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-[15px] font-semibold data-[on=true]:border-jasa-accent data-[on=true]:bg-jasa-accent data-[on=true]:text-jasa-on-accent";

function Step({ n, title, children, missing }: { n: number; title: string; children: React.ReactNode; missing: boolean }) {
  return (
    <fieldset className="min-w-0 border-t-2 border-dashed border-jasa-text/12 py-5 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden="true" className="flex items-center gap-3 font-bold">
        <span className="jasa-wide grid size-7 place-items-center rounded-full bg-jasa-text text-[12px] text-jasa-panel">{n}</span>
        {title}
        {missing && <span className="ml-auto size-2 rounded-full bg-jasa-accent" />}
      </p>
      <div className="mt-3.5">{children}</div>
    </fieldset>
  );
}

/**
 * Pick a service, a day and a time (or a pick-up window), add a name, and the button opens WhatsApp with
 * everything written out. Nothing is booked here: the owner confirms the time in the chat.
 */
export function BookingCard({ booking, services, hours, timeZone, whatsapp, from, minutesLabel }: Props) {
  const now = useBusinessNow(timeZone);
  const ids = useId();
  const [serviceId, setServiceId] = useState<string>();
  const [day, setDay] = useState<string>();
  const [time, setTime] = useState<string>();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [tried, setTried] = useState(false);

  const service = services.find((s) => s.id === serviceId);
  const pickup = booking.mode === "pickup";
  const days = useMemo(() => (now ? openDates(hours, now.date, booking.days) : []), [now, hours, booking.days]);

  // Times for the picked day: start times that fit the service before closing, or the pick-up windows
  // that are still ahead and inside the opening hours.
  const times = useMemo(() => {
    if (!day || !now) return [];
    if (!pickup) {
      return timeSlots(hours, day, { stepMinutes: booking.stepMinutes, durationMinutes: service?.minutes, now }).map((t) => ({ value: t, label: formatTime(t) }));
    }
    const h = hoursOn(hours, day);
    if (!h) return [];
    const earliest = day === now.date ? now.minutes + 60 : 0;
    return booking.windows
      .filter((w) => w.from >= h.opens && w.to <= h.closes && toMinutes(w.from) >= earliest)
      .map((w) => ({ value: `${w.from}-${w.to}`, label: `${formatTime(w.from)}–${formatTime(w.to)}` }));
  }, [day, now, pickup, hours, booking.stepMinutes, booking.windows, service?.minutes]);

  const timeLabel = times.find((t) => t.value === time)?.label;
  const missing = {
    service: !service,
    day: !day,
    time: !timeLabel,
    name: !name.trim(),
    address: pickup && !address.trim(),
  };
  const ready = !Object.values(missing).some(Boolean);

  const m = booking.message;
  const href = ready
    ? waLink(
        whatsapp,
        waMessage([
          m.intro,
          [
            waField(m.service, `${service!.name}${service!.minutes ? ` (${service!.minutes} ${minutesLabel})` : ""}`),
            waField(m.day, formatDate(day!)),
            waField(m.time, timeLabel),
            waField(m.name, name),
            pickup && m.address ? waField(m.address, address) : undefined,
          ],
          m.outro,
        ]),
      )
    : undefined;

  const show = (k: keyof typeof missing) => tried && missing[k];

  return (
    <div className="jasa-ticket min-w-0 p-5 text-jasa-text sm:p-7" style={{ "--notch": "calc(100% - 124px)" } as React.CSSProperties} data-reveal>
      <Step n={1} title={booking.steps.service} missing={show("service")}>
        <div role="radiogroup" aria-label={booking.steps.service} className="grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={s.id === serviceId}
              data-on={s.id === serviceId}
              onClick={() => {
                setServiceId(s.id);
                setTime(undefined); // a longer service may not fit the time picked before
              }}
              className="jasa-pick flex min-h-12 items-center justify-between gap-3 rounded-[10px] border border-jasa-text/15 px-3.5 py-2 text-left text-[15px] data-[on=true]:border-jasa-accent data-[on=true]:bg-jasa-accent data-[on=true]:text-jasa-on-accent"
            >
              <span className="font-semibold">{s.name}</span>
              <span className="shrink-0 text-[14px] tabular-nums opacity-80">
                {s.priceFrom ? `${from} ` : ""}
                {formatPrice(s.price)}
                {s.unit ? ` ${s.unit}` : ""}
              </span>
            </button>
          ))}
        </div>
      </Step>

      <Step n={2} title={booking.steps.day} missing={show("day")}>
        {/* Before the page knows today's date it keeps the row's height, so nothing jumps. */}
        <div role="radiogroup" aria-label={booking.steps.day} className="jasa-scroll-x -mx-1 flex min-h-[72px] gap-2 overflow-x-auto px-1 pb-1">
          {days.map((d) => {
            const [wd, rest] = formatDateShort(d).split(", ");
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={d === day}
                aria-label={formatDate(d)}
                data-on={d === day}
                onClick={() => {
                  setDay(d);
                  setTime(undefined);
                }}
                className="jasa-pick flex w-[74px] shrink-0 flex-col items-center justify-center rounded-[10px] border border-jasa-text/15 py-2 data-[on=true]:border-jasa-accent data-[on=true]:bg-jasa-accent data-[on=true]:text-jasa-on-accent"
              >
                <span className="text-[12px] font-semibold uppercase opacity-75">{wd}</span>
                <span className="font-bold tabular-nums">{rest}</span>
              </button>
            );
          })}
        </div>
      </Step>

      <Step n={3} title={booking.steps.time} missing={show("time")}>
        {!day ? (
          <p className="text-[15px] text-jasa-muted">—</p>
        ) : times.length === 0 ? (
          <p className="text-[15px] text-jasa-muted">{booking.noTimes}</p>
        ) : (
          <div role="radiogroup" aria-label={booking.steps.time} className="flex flex-wrap gap-2">
            {times.map((t) => (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={t.value === time}
                data-on={t.value === time}
                onClick={() => setTime(t.value)}
                className={`${chip} border-jasa-text/15 tabular-nums`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </Step>

      <Step n={4} title={booking.steps.name} missing={show("name") || show("address")}>
        <label htmlFor={`${ids}-name`} className="sr-only">
          {booking.steps.name}
        </label>
        <input
          id={`${ids}-name`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={booking.namePlaceholder}
          autoComplete="given-name"
          className="min-h-12 w-full rounded-[10px] border border-jasa-text/20 bg-transparent px-3.5 text-[16px] placeholder:text-jasa-muted"
        />
        {pickup && booking.steps.address && (
          <>
            <label htmlFor={`${ids}-address`} className="mt-3 block text-[15px] font-semibold">
              {booking.steps.address}
            </label>
            <textarea
              id={`${ids}-address`}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={booking.addressPlaceholder}
              rows={2}
              autoComplete="street-address"
              className="mt-2 w-full rounded-[10px] border border-jasa-text/20 bg-transparent px-3.5 py-3 text-[16px] placeholder:text-jasa-muted"
            />
          </>
        )}
      </Step>

      <div className="border-t-2 border-dashed border-jasa-text/12 pt-5">
        {/* A real link once everything is picked; before that a button that points at what is missing. */}
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="jasa-lift inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-jasa-accent px-6 text-[16px] font-bold text-jasa-on-accent"
          >
            <WhatsAppIcon size={20} />
            {booking.submit}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setTried(true)}
            className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full bg-jasa-text/12 px-6 text-[16px] font-bold text-jasa-muted"
          >
            <WhatsAppIcon size={20} />
            {booking.submit}
          </button>
        )}
        <p role="status" className="mt-3 text-center text-[14px] text-jasa-muted">
          {tried && !ready ? booking.missing : booking.confirmNote}
        </p>
      </div>
    </div>
  );
}
