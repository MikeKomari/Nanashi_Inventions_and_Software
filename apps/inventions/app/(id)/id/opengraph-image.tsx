import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Nanashi Inventions: lab produk tempat masalah nyata menjadi produk nyata";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Lab produk",
    title: "Lab produk tempat masalah nyata menjadi produk nyata.",
    line: "Setiap penemuan dirilis bersama blueprint terbukanya, dan dibangun dengan tujuh prinsip.",
  });
}
