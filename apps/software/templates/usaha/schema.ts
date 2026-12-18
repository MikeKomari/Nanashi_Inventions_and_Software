// What a company's content file must contain for the 07 Usaha template (contractor, consultant, printing,
// workshop, small firm). Server only. No team or people section on purpose: it must work for one person too.
import { z } from "zod";
import { contrastPairs, formFields, hexColor, httpsUrl, photo, price, text, weeklyHours, whatsappNumber } from "../shared/schema";

const colors = z
  .strictObject({
    background: hexColor,
    text: hexColor,
    textMuted: hexColor,
    panel: hexColor,
    /** Fine grid lines and borders (decoration only, never text). */
    line: hexColor,
    /** Button background (used only behind onAccent text). */
    accent: hexColor,
    onAccent: hexColor,
    /** The dark band (quote form, footer). */
    band: hexColor,
    onBand: hexColor,
  })
  .superRefine(
    contrastPairs([
      ["text", "background"],
      ["textMuted", "background"],
      ["text", "panel"],
      ["textMuted", "panel"],
      ["onAccent", "accent"],
      ["onBand", "band"],
    ]),
  );

const section = { tag: text, title: text };

export const usahaContentSchema = z
  .strictObject({
    template: z.literal("usaha"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      /** e.g. "Kontraktor renovasi". */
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
      nav: z.strictObject({ services: text, projects: text, process: text, quote: text }),
      quote: text,
      seeProjects: text,
      all: text,
      from: text,
      optional: text,
      send: text,
      missing: text,
      hours: text,
      address: text,
      openMap: text,
      whatsapp: text,
    }),
    hero: z.strictObject({ ...section, lead: text, photo, facts: z.array(text).max(3).default([]) }),
    services: z.strictObject({
      ...section,
      intro: text.optional(),
      items: z.array(z.strictObject({ title: text, body: text, price: price.optional(), unit: text.optional() })).min(1),
    }),
    projects: z
      .strictObject({
        ...section,
        intro: text.optional(),
        /** Category chips appear when there are 2 or more categories. */
        items: z.array(z.strictObject({ title: text, category: text, place: text, year: z.int().min(1990).max(2100), photo, note: text.optional() })).min(1),
      })
      .optional(),
    process: z.strictObject({ ...section, steps: z.array(z.strictObject({ title: text, body: text })).min(2).max(6) }),
    areas: z.strictObject({ ...section, body: text.optional(), items: z.array(text).min(1) }).optional(),
    faq: z.strictObject({ ...section, items: z.array(z.strictObject({ q: text, a: text })).min(1) }).optional(),
    quote: z.strictObject({
      ...section,
      intro: text,
      /** What happens after sending, one short line each. */
      next: z.array(text).max(4).default([]),
      fields: formFields,
      message: z.strictObject({ intro: text, outro: text }),
    }),
    footer: z.strictObject({ note: text.optional() }),
  });

export type UsahaContent = z.output<typeof usahaContentSchema>;
export type UsahaPhoto = UsahaContent["hero"]["photo"];
