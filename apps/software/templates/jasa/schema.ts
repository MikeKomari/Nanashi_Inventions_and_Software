// What a service business's content file must contain for the 05 Jasa template (barbershop, salon, laundry).
// Server only (see shared/schema.ts). Everything the visitor reads comes from the content file, labels included.
import { z } from "zod";
import {
  contrastPairs,
  hexColor,
  httpsUrl,
  photo,
  price,
  slug,
  text,
  time,
  timeZone,
  weeklyHours,
  whatsappNumber,
} from "../shared/schema";

const colors = z
  .strictObject({
    /** Page background (paper). */
    background: hexColor,
    /** Headings and body text. */
    text: hexColor,
    /** Secondary text. */
    textMuted: hexColor,
    /** Ticket cards (price list, booking card). */
    panel: hexColor,
    /** Buttons, prices and the stripe. */
    accent: hexColor,
    onAccent: hexColor,
    /** The dark band behind the booking card and the footer. */
    band: hexColor,
    onBand: hexColor,
  })
  // Client colour safety: every pair the template actually draws must reach 4.5:1.
  .superRefine(
    contrastPairs([
      ["text", "background"],
      ["textMuted", "background"],
      ["text", "panel"],
      ["textMuted", "panel"],
      ["accent", "background"],
      ["accent", "panel"],
      ["onAccent", "accent"],
      ["onBand", "band"],
    ]),
  );

const service = z.strictObject({
  id: slug,
  name: text,
  description: text.optional(),
  price,
  /** true: the price is a starting price ("mulai Rp120.000"). */
  priceFrom: z.boolean().default(false),
  /** Shown after the price, e.g. "per kg" or "per pasang". */
  unit: text.optional(),
  /** How long it takes, in minutes. Booking in "slot" mode only offers times that fit it before closing. */
  minutes: z.int().positive().optional(),
  tag: text.optional(),
});

const section = { tag: text, title: text };

/** A pick-up window for laundries: "09.00–12.00". */
const window = z.strictObject({ from: time, to: time }).refine((w) => w.to > w.from, { message: "to must be later than from", path: ["to"] });

export const jasaContentSchema = z
  .strictObject({
    template: z.literal("jasa"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      /** One short word or two for the header ticket stub, e.g. "Barbershop" or "Laundry kiloan". */
      kind: text,
      tagline: text,
      whatsapp: z.strictObject({ number: whatsappNumber, message: text }),
      address: z.strictObject({ lines: z.array(text).min(1), mapUrl: httpsUrl }),
      timeZone,
      hours: weeklyHours,
    }),
    colors,
    seo: z.strictObject({ title: text, description: text.max(170, "keep under 170 characters for search results") }),
    labels: z.strictObject({
      skipLink: text,
      nav: z.strictObject({ services: text, booking: text, location: text }),
      /** Header button, scrolls to the booking card. */
      bookShort: text,
      /** Main booking button in the hero. */
      book: text,
      seeServices: text,
      openToday: text,
      closedToday: text,
      opensLater: text,
      from: text,
      minutes: text,
      address: text,
      hours: text,
      openMap: text,
      whatsapp: text,
    }),
    hero: z.strictObject({ ...section, lead: text, photo }),
    services: z.strictObject({
      ...section,
      intro: text.optional(),
      categories: z.array(z.strictObject({ id: slug, name: text, items: z.array(service).min(1) })).min(1),
    }),
    booking: z.strictObject({
      ...section,
      intro: text.optional(),
      /** "slot": pick a start time (barbershop, salon). "pickup": pick a pick-up window and give an address (laundry). */
      mode: z.enum(["slot", "pickup"]),
      /** How many open days to offer, from today. */
      days: z.int().min(1).max(14).default(7),
      /** "slot" mode: minutes between start times. */
      stepMinutes: z.int().min(10).max(120).default(30),
      /** "pickup" mode: the windows a courier can come. */
      windows: z.array(window).default([]),
      steps: z.strictObject({ service: text, day: text, time: text, name: text, address: text.optional() }),
      namePlaceholder: text,
      addressPlaceholder: text.optional(),
      noTimes: text,
      submit: text,
      /** Shown under the button, e.g. "Jadwal dikonfirmasi lewat WhatsApp." */
      confirmNote: text,
      missing: text,
      message: z.strictObject({ intro: text, service: text, day: text, time: text, name: text, address: text.optional(), outro: text }),
    }),
    pickup: z.strictObject({ ...section, body: text, areas: z.array(text).min(1), fee: text }).optional(),
    gallery: z.strictObject({ ...section, photos: z.array(photo).min(3).max(5) }).optional(),
    reviews: z
      .strictObject({
        ...section,
        /** Says the reviews are samples, e.g. "Contoh ulasan. Ganti dengan ulasan pelangganmu sendiri." */
        note: text.optional(),
        items: z.array(z.strictObject({ quote: text, name: text.max(24) })).min(1),
      })
      .optional(),
    location: z.strictObject({ ...section, notes: z.array(text).default([]) }),
    footer: z.strictObject({ note: text.optional() }),
  })
  .superRefine((c, ctx) => {
    const ids = new Set<string>();
    for (const [ci, cat] of c.services.categories.entries()) {
      for (const [i, s] of cat.items.entries()) {
        if (ids.has(s.id)) ctx.addIssue({ code: "custom", path: ["services", "categories", ci, "items", i, "id"], message: `service id "${s.id}" is used twice` });
        ids.add(s.id);
      }
    }
    if (c.booking.mode === "pickup") {
      if (c.booking.windows.length === 0) ctx.addIssue({ code: "custom", path: ["booking", "windows"], message: 'pickup mode needs at least one window, e.g. { "from": "09:00", "to": "12:00" }' });
      if (!c.booking.steps.address) ctx.addIssue({ code: "custom", path: ["booking", "steps", "address"], message: "pickup mode needs the address step label" });
      if (!c.booking.message.address) ctx.addIssue({ code: "custom", path: ["booking", "message", "address"], message: "pickup mode needs the address label for the message" });
    }
  });

export type JasaContent = z.output<typeof jasaContentSchema>;
export type JasaService = JasaContent["services"]["categories"][number]["items"][number];
export type JasaPhoto = JasaContent["hero"]["photo"];
