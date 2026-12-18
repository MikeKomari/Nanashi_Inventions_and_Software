import type { Metadata } from "next";
import { id as t } from "@/content/i18n/id";
import { alternates } from "@/lib/i18n";
import { BoardPage } from "@/components/pages/BoardPage";

export const metadata: Metadata = {
  title: t.board.metaTitle,
  description: t.board.metaDescription,
  alternates: alternates("id", "/join/problems"),
};

export default function Page() {
  return <BoardPage t={t} />;
}
