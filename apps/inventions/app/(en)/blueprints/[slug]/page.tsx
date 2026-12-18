import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME, abs } from "@/lib/site";
import { en as t } from "@/content/i18n/en";
import { BLUEPRINTS, getBlueprint } from "@/content/blueprints";
import { BlueprintPage } from "@/components/pages/BlueprintPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLUEPRINTS.map((b) => ({ slug: b.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBlueprint((await params).slug);
  if (!b) return {};
  return {
    title: `${b.name} blueprint · Nanashi Inventions`,
    description: `${b.oneLiner} From problem to result, in six parts.`,
    alternates: { canonical: abs(`/blueprints/${b.slug}`) },
    openGraph: { type: "article", siteName: SITE_NAME, publishedTime: b.date },
  };
}

export default async function Page({ params }: Props) {
  const b = getBlueprint((await params).slug);
  if (!b) notFound();
  return <BlueprintPage t={t} blueprint={b} />;
}
