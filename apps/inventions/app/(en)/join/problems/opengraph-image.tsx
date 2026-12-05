import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "The Nanashi Inventions problem board";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "Problem board", title: "Problems worth solving.", line: "Read, picked, building, shipped. About one picked each month." });
}
