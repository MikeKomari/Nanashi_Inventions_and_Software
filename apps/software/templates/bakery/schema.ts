// What a bakery, dessert shop or caterer's content file must contain for the 03 Bakery template. Server only.
// Everything is ordered ahead (pre-order): products have sizes, catering is priced per pax with a minimum,
// and the earliest date follows the lead time ("H-2"), which a product may raise (a custom cake: H-3).
import { z } from "zod";
import { contrastPairs, hexColor, httpsUrl, photo, price, slug, text, timeZone, weeklyHours, whatsappNumber } from "../shared/schema";

const colors = z
  .strictObject({
    /** Page background (strawberry milk). */
    background: hexColor,
    text: hexColor,
    textMuted: hexColor,
    /** Product cards and the order form. */
    panel: hexColor,
    /** Buttons and prices. */
    accent: hexColor,
    onAccent: hexColor,
    /** Butter-yellow labels. */
    butter: hexColor,
    onButter: hexColor,
    /** The cocoa band (catering, footer). */
    cocoa: hexColor,
    onCocoa: hexColor,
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
      ["onButter", "butter"],
      ["onCocoa", "cocoa"],
    ]),
  );

/** Days of notice, 0–14. 2 means "H-2": order by Monday, ready on Wednesday. */
const lead = z.int().min(0).max(14);

const size = z.strictObject({
  /** e.g. "16 cm", "Isi 6", "Loyang 20×20". Leave out when there is only one size. */
  label: text.optional(),
  price,
});

const product = z.strictObject({
  id: slug,
  name: text,
  description: text.optional(),
  photo: photo.optional(),
  sizes: z.array(size).min(1).max(4),
  /** More notice than the shop's default, e.g. 3 for a custom cake. */
  leadDays: lead.optional(),
  /** A short extra line, e.g. "Tulisan dan warna bisa request". */
  note: text.optional(),
});

const cateringPackage = z.strictObject({
  id: slug,
  name: text,
  pricePerPax: price,
  minPax: z.int().min(1),
  includes: z.array(text).min(1),
  photo: photo.optional(),
  leadDays: lead.optional(),
});

const section = { tag: text, title: text };

export const bakeryContentSchema = z
  .strictObject({
    template: z.literal("bakery"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      kind: text,
      tagline: text,
      whatsapp: z.strictObject({ number: whatsappNumber, message: text }),
      address: z.strictObject({ lines: z.array(text).min(1), mapUrl: httpsUrl }),
      timeZone,
      hours: weeklyHours,
    }),
    colors,
    seo: z.strictObject({ title: text, description: text.max(170, "keep under 170 characters for search results") }),
    order: z.strictObject({
      /** The shop's normal notice in days ("H-2" = 2). */
      leadDays: lead,
      /** How many pick-up dates to offer. */
      dates: z.int().min(3).max(21).default(8),
      delivery: z.boolean(),
    }),
    labels: z.strictObject({
      skipLink: text,
      nav: z.strictObject({ products: text, catering: text, order: text }),
      seeProducts: text,
      orderNow: text,
      add: text,
      decrease: text,
      increase: text,
      size: text,
      /** "{n}" is the number of days, e.g. "Pesan H-{n}". */
      leadTag: text.refine((s) => s.includes("{n}"), 'must contain "{n}"'),
      perPax: text,
      /** "{n}" is the minimum, e.g. "Minimal {n} pax". */
      minPax: text.refine((s) => s.includes("{n}"), 'must contain "{n}"'),
      choosePackage: text,
      chosen: text,
      /** "{n}" is the number of items. */
      itemCount: text.refine((s) => s.includes("{n}"), 'must contain "{n}"'),
      goToOrder: text,
      orderTitle: text,
      orderIntro: text,
      empty: text,
      pax: text,
      /** "{item}" and "{n}": e.g. "{item}: minimal {n} pax". */
      paxBelow: text.refine((s) => s.includes("{item}") && s.includes("{n}"), 'must contain "{item}" and "{n}"'),
      remove: text,
      total: text,
      date: text,
      /** "{date}" is the earliest date. */
      earliest: text.refine((s) => s.includes("{date}"), 'must contain "{date}"'),
      /** "{item}" and "{n}": why the earliest date is later than usual. */
      earliestBecause: text.refine((s) => s.includes("{item}") && s.includes("{n}"), 'must contain "{item}" and "{n}"'),
      pickup: text,
      delivery: text,
      deliveryArea: text,
      deliveryAreaPlaceholder: text,
      address: text,
      addressPlaceholder: text,
      deliveryNote: text,
      name: text,
      namePlaceholder: text,
      note: text,
      notePlaceholder: text,
      send: text,
      missing: text,
      confirmNote: text,
      hours: text,
      openMap: text,
      whatsapp: text,
    }),
    message: z.strictObject({
      intro: text,
      total: text,
      date: text,
      method: text,
      area: text,
      address: text,
      name: text,
      note: text,
      outro: text,
    }),
    hero: z.strictObject({ ...section, lead: text, photo }),
    products: z.strictObject({
      ...section,
      intro: text.optional(),
      categories: z.array(z.strictObject({ id: slug, name: text, items: z.array(product).min(1) })).min(1),
    }),
    catering: z.strictObject({ ...section, intro: text.optional(), items: z.array(cateringPackage).min(1) }).optional(),
    steps: z.strictObject({ ...section, items: z.array(z.strictObject({ title: text, body: text })).min(2).max(5) }).optional(),
    location: z.strictObject({ ...section, notes: z.array(text).default([]) }),
    footer: z.strictObject({ note: text.optional() }),
  })
  .superRefine((c, ctx) => {
    const ids = new Set<string>();
    const add = (id: string, path: (string | number)[]) => {
      if (ids.has(id)) ctx.addIssue({ code: "custom", path, message: `id "${id}" is used twice (products and catering packages share one list of ids)` });
      ids.add(id);
    };
    c.products.categories.forEach((cat, ci) =>
      cat.items.forEach((p, i) => {
        add(p.id, ["products", "categories", ci, "items", i, "id"]);
        if (p.sizes.length > 1 && p.sizes.some((s) => !s.label))
          ctx.addIssue({ code: "custom", path: ["products", "categories", ci, "items", i, "sizes"], message: "when a product has more than one size, every size needs a label" });
      }),
    );
    c.catering?.items.forEach((p, i) => add(p.id, ["catering", "items", i, "id"]));
  });

export type BakeryContent = z.output<typeof bakeryContentSchema>;
export type BakeryProduct = BakeryContent["products"]["categories"][number]["items"][number];
export type BakeryPackage = NonNullable<BakeryContent["catering"]>["items"][number];
export type BakeryPhoto = BakeryContent["hero"]["photo"];
