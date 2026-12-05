import type { Metadata } from "next";
import { en as t } from "@/content/i18n/en";
import { abs } from "@/lib/site";
import { BlueprintsIndex } from "@/components/pages/BlueprintsIndex";

// English first (founder, 5 Dec 2026): no Indonesian version yet, so no hreflang pair.
export const metadata: Metadata = {
  title: t.blueprints.metaTitle,
  description: t.blueprints.metaDescription,
  alternates: { canonical: abs("/blueprints") },
};

export default function Page() {
  return <BlueprintsIndex t={t} />;
}
