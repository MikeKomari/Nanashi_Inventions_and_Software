// What a restaurant or warung's content file must contain for the 02 Warung template. Server only.
// Everything the visitor reads comes from the content file: menu, packages, the daily special and all labels.
import { z } from "zod";
import { contrastPairs, hexColor, httpsUrl, photo, price, slug, text, timeZone, weeklyHours, whatsappNumber } from "../shared/schema";

const colors = z
  .strictObject({
    /** Page background. */
    background: hexColor,
    text: hexColor,
    textMuted: hexColor,
    /** Menu board and cards. */
    panel: hexColor,
    /** Buttons and prices. */
    accent: hexColor,
    onAccent: hexColor,
    /** The painted signboard (header, daily special). */
    sign: hexColor,
    onSign: hexColor,
    /** The leaf-green band (packages, footer). */
    leaf: hexColor,
    onLeaf: hexColor,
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
      ["onSign", "sign"],
      ["onLeaf", "leaf"],
    ]),
  );

/** Labels on menu items, e.g. Pedas, Favorit, Baru. "tone" picks one of the template's colours. */
const tag = z.strictObject({ id: slug, name: text, tone: z.enum(["accent", "sign", "leaf"]) });

const menuItem = z.strictObject({
  id: slug,
  name: text,
  description: text.optional(),
  price,
  photo: photo.optional(),
  /** ids from "tags". */
  tags: z.array(slug).default([]),
});

const pack = z.strictObject({
  id: slug,
  name: text,
  /** What is in the package, one line each. */
  includes: z.array(text).min(1),
  price,
  photo: photo.optional(),
});

const section = { tag: text, title: text };

export const warungContentSchema = z
  .strictObject({
    template: z.literal("warung"),
    lang: z.enum(["id", "en"]),
    business: z.strictObject({
      name: text,
      /** Under the name on the signboard, e.g. "Rumah makan Jawa". */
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
      nav: z.strictObject({ menu: text, packages: text, location: text }),
      order: text,
      seeMenu: text,
      add: text,
      /** "{n}" is replaced by the number of items, e.g. "{n} item". */
      itemCount: text.refine((s) => s.includes("{n}"), 'must contain "{n}"'),
      viewCart: text,
      cartTitle: text,
      close: text,
      empty: text,
      total: text,
      pickup: text,
      delivery: text,
      deliveryArea: text,
      deliveryAreaPlaceholder: text,
      address: text,
      addressPlaceholder: text,
      name: text,
      namePlaceholder: text,
      note: text,
      notePlaceholder: text,
      /** e.g. "Ongkir dihitung lewat WhatsApp." */
      deliveryNote: text,
      send: text,
      missing: text,
      decrease: text,
      increase: text,
      hours: text,
      openMap: text,
      whatsapp: text,
    }),
    message: z.strictObject({
      intro: text,
      total: text,
      method: text,
      area: text,
      address: text,
      name: text,
      note: text,
      outro: text,
    }),
    tags: z.array(tag).default([]),
    hero: z.strictObject({ ...section, lead: text, photo }),
    /** The daily special: which item is "Menu hari ini" on which days. Days with no entry show nothing. */
    today: z
      .strictObject({
        tag: text,
        days: z.array(z.strictObject({ days: z.array(z.int().min(1).max(7)).min(1), item: slug, note: text.optional() })).min(1),
      })
      .optional(),
    packages: z.strictObject({ ...section, intro: text.optional(), items: z.array(pack).min(1) }).optional(),
    menu: z.strictObject({
      ...section,
      intro: text.optional(),
      categories: z.array(z.strictObject({ id: slug, name: text, items: z.array(menuItem).min(1) })).min(1),
    }),
    delivery: z.strictObject({ enabled: z.boolean() }),
    /** Links to the business's GoFood / GrabFood pages. Text links only, no logos. */
    apps: z.strictObject({ title: text, links: z.array(z.strictObject({ name: text, url: httpsUrl })).min(1).max(3) }).optional(),
    location: z.strictObject({ ...section, notes: z.array(text).default([]) }),
    footer: z.strictObject({ note: text.optional() }),
  })
  .superRefine((c, ctx) => {
    const ids = new Set<string>();
    const add = (id: string, path: (string | number)[]) => {
      if (ids.has(id)) ctx.addIssue({ code: "custom", path, message: `id "${id}" is used twice (menu items and packages share one list of ids)` });
      ids.add(id);
    };
    c.menu.categories.forEach((cat, ci) => cat.items.forEach((it, i) => add(it.id, ["menu", "categories", ci, "items", i, "id"])));
    c.packages?.items.forEach((p, i) => add(p.id, ["packages", "items", i, "id"]));
    const tagIds = new Set(c.tags.map((t) => t.id));
    c.menu.categories.forEach((cat, ci) =>
      cat.items.forEach((it, i) =>
        it.tags.forEach((t, ti) => {
          if (!tagIds.has(t)) ctx.addIssue({ code: "custom", path: ["menu", "categories", ci, "items", i, "tags", ti], message: `"${t}" is not one of the ids in "tags"` });
        }),
      ),
    );
    c.today?.days.forEach((d, i) => {
      if (!ids.has(d.item)) ctx.addIssue({ code: "custom", path: ["today", "days", i, "item"], message: `"${d.item}" is not the id of a menu item or package` });
    });
  });

export type WarungContent = z.output<typeof warungContentSchema>;
export type WarungItem = WarungContent["menu"]["categories"][number]["items"][number];
export type WarungPackage = NonNullable<WarungContent["packages"]>["items"][number];
export type WarungPhoto = WarungContent["hero"]["photo"];
