import { ogCard, OG_SIZE } from "@/lib/og/card";

export const alt = "Nanashi Inventions blueprints: every invention from problem to result";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Blueprints",
    title: "Every invention, from problem to result.",
    line: "Problem · Idea · Design · Build · Launch · Result",
  });
}
