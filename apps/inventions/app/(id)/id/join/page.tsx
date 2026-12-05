import type { Metadata } from "next";
import { id as t } from "@/content/i18n/id";
import { alternates } from "@/lib/i18n";
import { JoinPage } from "@/components/pages/JoinPage";

export const metadata: Metadata = {
  title: t.join.metaTitle,
  description: t.join.metaDescription,
  alternates: alternates("id", "/join"),
};

export default function Page() {
  return <JoinPage t={t} />;
}
