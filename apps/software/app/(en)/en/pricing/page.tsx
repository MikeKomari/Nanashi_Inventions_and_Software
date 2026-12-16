import type { Metadata } from "next";
import { en as t } from "@/content/site/en";
import { notFound } from "next/navigation";
import { PRICES_VISIBLE, PRICING, PRICING_PAGE } from "@/content/site/pricing";
import { alternates } from "@/lib/i18n";
import { PricingPage } from "@/components/site/pages/PricingPage";

const p = PRICING.en;

// While hidden, the 404 carries no title or description either, so no price leaks through the page head.
export const metadata: Metadata = !PRICES_VISIBLE ? { robots: { index: false, follow: false } } : {
  title: p.meta.title,
  description: p.meta.description,
  alternates: alternates("pricing", t.locale),
  // Draft until the founder publishes the prices: kept out of search results.
  robots: PRICING_PAGE.ready ? undefined : { index: false, follow: true },
};

export default function Pricing() {
  // Not on the public site until PRICING_PAGE.ready; Vercel previews and local dev still show the draft.
  if (!PRICES_VISIBLE) notFound();
  return <PricingPage t={t} />;
}
