import { ogCard, OG_SIZE } from "@/lib/og/card";
import { BLUEPRINTS, getBlueprint } from "@/content/blueprints";
import { INVENTIONS } from "@/content/inventions";

export const alt = "A Nanashi Inventions blueprint";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return BLUEPRINTS.map((b) => ({ slug: b.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBlueprint((await params).slug)!;
  const accent = INVENTIONS.find((i) => i.slug === b.slug)?.accent;
  return ogCard({ eyebrow: `Blueprint · ${b.name}`, title: b.oneLiner, accent });
}
