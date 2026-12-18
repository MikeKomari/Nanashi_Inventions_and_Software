// Validates content/demo/kopi-elysia-dapur.json (the order dashboard demo's kitchen data) at build time.
// Server only. Recipes and starting orders must name real menu items of the café's own content file.
import { z } from "zod";
import { parseContent, slug, text } from "@/templates/shared/schema";

const line = z.tuple([slug, z.int().positive().max(20)]);
const order = z.array(line).min(1).max(5);

export const dapurSchema = z.strictObject({
  /** The café's content file in content/demo/, for menu names and prices. */
  menu: slug,
  /** A sample order arrives this often while the page is visible. */
  orderEverySeconds: z.int().min(5).max(120),
  stock: z
    .array(
      z.strictObject({
        id: slug,
        name: text,
        unit: text,
        start: z.number().positive(),
        /** "Stok menipis" shows below this amount. */
        low: z.number().positive(),
      }),
    )
    .min(1),
  /** Per menu item: what one portion uses from stock. */
  recipes: z.record(slug, z.array(z.strictObject({ stock: slug, amount: z.number().positive() })).min(1)),
  customers: z.array(text).min(3),
  start: z.strictObject({ baru: z.array(order), diproses: z.array(order), siap: z.array(order), selesai: z.array(order) }),
});

export type Dapur = z.output<typeof dapurSchema>;
type MenuItem = { id: string; name: string; price: number };

/** Parses the kitchen file and checks it against the café's menu. Throws with a clear message on any mismatch. */
export function parseDapur(data: unknown, menu: MenuItem[], file: string): Dapur {
  const d = parseContent(dapurSchema, data, file);
  const menuIds = new Set(menu.map((m) => m.id));
  const stockIds = new Set(d.stock.map((s) => s.id));
  const problems: string[] = [];
  for (const [item, uses] of Object.entries(d.recipes)) {
    if (!menuIds.has(item)) problems.push(`recipes.${item}: not on the menu`);
    for (const u of uses) if (!stockIds.has(u.stock)) problems.push(`recipes.${item}: unknown stock "${u.stock}"`);
  }
  for (const s of d.stock) if (s.low >= s.start) problems.push(`stock.${s.id}: low must be below start`);
  for (const [status, orders] of Object.entries(d.start))
    for (const o of orders) for (const [item] of o) if (!d.recipes[item]) problems.push(`start.${status}: "${item}" has no recipe`);
  if (problems.length) throw new Error(`${file}:\n  ${problems.join("\n  ")}`);
  return d;
}
