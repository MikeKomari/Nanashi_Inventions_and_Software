// Small helpers about listings that client components may use too (schema.ts is server only).
import type { Listing } from "./schema";

/** The page address part for a listing: "ARH-012" → "arh-012". */
export const listingSlug = (code: string) => code.toLowerCase();

/** Monthly price, so yearly and monthly rents can share one set of filter brackets. */
export const monthly = (l: Pick<Listing, "price" | "period">) => (l.period === "tahun" ? Math.round(l.price / 12) : l.price);
