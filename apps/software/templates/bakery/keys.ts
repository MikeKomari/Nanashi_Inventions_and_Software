// Cart keys and names for products with sizes. Client-safe (schema.ts is server only).
import type { BakeryProduct } from "./schema";

/** One cart line per product size: "brownies~1". */
export const sizeKey = (productId: string, i: number) => `${productId}~${i}`;

/** "Brownies (Loyang 20×20)", or just the name when there is one unlabelled size. */
export const sizeName = (p: Pick<BakeryProduct, "name" | "sizes">, i: number) => {
  const label = p.sizes[i]?.label;
  return label ? `${p.name} (${label})` : p.name;
};
