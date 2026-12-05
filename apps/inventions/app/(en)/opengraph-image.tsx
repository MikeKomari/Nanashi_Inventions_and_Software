import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Nanashi Inventions: a product lab where real problems become real products";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Product lab", title: "A product lab where real problems become real products.", line: "Every invention ships with an open blueprint, and is built by seven principles." });
}
