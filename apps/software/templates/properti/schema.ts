// What a property agent's content file must contain for the 08 Properti template (agent, kos or kontrakan
// owner, small developer). Server only. Listings are data: an agent with 40 houses just has a longer list.
import { z } from "zod";
import { contrastPairs, hexColor, httpsUrl, photo, price, text, weeklyHours, whatsappNumber } from "../shared/schema";

const colors = z
  .strictObject({
    background: hexColor,
    text: hexColor,
    textMuted: hexColor,
    panel: hexColor,
    /** Buttons and the dark band. */
    accent: hexColor,
    onAccent: hexColor,
    /** Prices (brass). */
    price: hexColor,
  })
  .superRefine(
    contrastPairs([
      ["text", "background"],
      ["textMuted", "background"],
      ["text", "panel"],
      ["textMuted", "panel"],
      ["accent", "background"],
      ["accent", "panel"],
      ["onAccent", "accent"],
      ["price", "background"],
      ["price", "panel"],
    ]),
  );

/** Land certificate types, as Indonesian buyers know them. */
export const CERTIFICATES = ["SHM", "HGB", "AJB", "Girik", "Strata", "PPJB"] as const;

const listing = z.strictObject({
  /** Listing code, shown to the visitor and used in the page address, e.g. "ARH-012". */
  code: z.string().regex(/^[A-Z]{2,4}-\d{3}$/, 'must look like "ARH-012" (2–4 capital letters, a dash, 3 digits)'),
  type: z.enum(["jual", "sewa"]),
  title: text,
  /** The area name used by the filter, e.g. "Jatiasih". */
  area: text,
  /** A rough location line, e.g. "5 menit ke stasiun". Never a full street address in a listing. */
  location: text,
  price,
  /** For "sewa": the price is per "bulan" or per "tahun". */
  period: z.enum(["bulan", "tahun"]).optional(),
  /** Land and building area in m². Land is optional (a kos room or apartment has none). */
  land: z.int().positive().optional(),
  building: z.int().positive(),
  bedrooms: z.int().min(0),
  bathrooms: z.int().min(0),
  certificate: z.enum(CERTIFICATES).optional(),
  photos: z.array(photo).min(1).max(12),
  description: z.array(text).min(1),
  features: z.array(text).default([]),
  mapUrl: httpsUrl.optional(),
});

/** A price bracket for the filter. For sewa, amounts are per month (yearly rents are divided by 12). */
const bracket = z.strictObject({ label: text, min: z.int().min(0).optional(), max: z.int().positive().optional() });

const section = { tag: text, title: text };

export const propertiContentSchema = z
  .strictObject({
    template: z.literal("properti"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      /** Two letters for the round mark, e.g. "AH". */
      monogram: z.string().regex(/^[A-Z]{1,3}$/, "1–3 capital letters"),
      kind: text,
      tagline: text,
      whatsapp: z.strictObject({ number: whatsappNumber, message: text }),
      address: z.strictObject({ lines: z.array(text).min(1), mapUrl: httpsUrl }),
      hours: weeklyHours,
    }),
    colors,
    seo: z.strictObject({ title: text, description: text.max(170, "keep under 170 characters for search results") }),
    labels: z.strictObject({
      skipLink: text,
      nav: z.strictObject({ listings: text, about: text, contact: text }),
      chat: text,
      seeSale: text,
      seeRent: text,
      sale: text,
      rent: text,
      all: text,
      area: text,
      allAreas: text,
      priceRange: text,
      allPrices: text,
      pickTypeFirst: text,
      /** "{n}" is replaced by the number of listings shown. */
      count: text.refine((s) => s.includes("{n}"), 'must contain "{n}"'),
      reset: text,
      none: text,
      sample: text,
      sampleNote: text,
      perMonth: text,
      perYear: text,
      land: text,
      building: text,
      bedrooms: text,
      bathrooms: text,
      certificate: text,
      code: text,
      details: text,
      features: text,
      openMap: text,
      ask: text,
      back: text,
      more: text,
      prevPhoto: text,
      nextPhoto: text,
      photoOf: text.refine((s) => s.includes("{i}") && s.includes("{n}"), 'must contain "{i}" and "{n}", e.g. "Foto {i} dari {n}"'),
      hours: text,
      address: text,
    }),
    /** "{title}" and "{code}" are filled in for each listing. */
    askMessage: text.refine((s) => s.includes("{title}") && s.includes("{code}"), 'must contain "{title}" and "{code}"'),
    hero: z.strictObject({ ...section, lead: text, photo }),
    listings: z.strictObject({
      ...section,
      intro: text.optional(),
      priceRanges: z.strictObject({ jual: z.array(bracket).min(2), sewa: z.array(bracket).min(2) }),
      items: z.array(listing).min(1),
    }),
    about: z.strictObject({ ...section, body: z.array(text).min(1), areas: z.array(text).default([]) }),
    steps: z.strictObject({ ...section, items: z.array(z.strictObject({ title: text, body: text })).min(2).max(5) }).optional(),
    footer: z.strictObject({ note: text.optional() }),
  })
  .superRefine((c, ctx) => {
    const seen = new Set<string>();
    c.listings.items.forEach((l, i) => {
      if (seen.has(l.code)) ctx.addIssue({ code: "custom", path: ["listings", "items", i, "code"], message: `listing code "${l.code}" is used twice` });
      seen.add(l.code);
      if (l.type === "sewa" && !l.period) ctx.addIssue({ code: "custom", path: ["listings", "items", i, "period"], message: 'a "sewa" listing needs a period: "bulan" or "tahun"' });
      if (l.type === "jual" && l.period) ctx.addIssue({ code: "custom", path: ["listings", "items", i, "period"], message: 'a "jual" listing has no period' });
    });
  });

export type PropertiContent = z.output<typeof propertiContentSchema>;
export type Listing = PropertiContent["listings"]["items"][number];
export type PropertiPhoto = PropertiContent["hero"]["photo"];

export { listingSlug, monthly } from "./listing";
