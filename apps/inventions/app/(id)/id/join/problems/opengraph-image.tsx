import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Papan masalah Nanashi Inventions";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Papan masalah", title: "Masalah yang layak diselesaikan.", line: "Dibaca, dipilih, dibangun, dirilis. Sekitar satu dipilih tiap bulan." });
}
