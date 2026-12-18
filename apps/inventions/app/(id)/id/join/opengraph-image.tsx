import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Gabung dengan Nanashi Inventions";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Gabung", title: "Bawa masalah. Atau bantu menyelesaikannya.", line: "Kirim masalah, atau masuk daftar tunggu untuk membangun bersama." });
}
