import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoMetadata } from "@/templates/shared/demo";
import { ListingPage, listingSlug } from "@/templates/properti";
import { credit, data, demo } from "../demo";

// Every listing page is built ahead of time; unknown codes are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return data.listings.items.map((l) => ({ kode: listingSlug(l.code) }));
}

const find = (kode: string) => data.listings.items.find((l) => listingSlug(l.code) === kode);

export async function generateMetadata({ params }: { params: Promise<{ kode: string }> }): Promise<Metadata> {
  const l = find((await params).kode);
  const base = demoMetadata(demo);
  // Still a demo listing: noindex comes from demoMetadata.
  return l ? { ...base, title: `${l.title} (${l.code}) · ${base.title as string}` } : base;
}

export default async function PropertiListingPage({ params }: { params: Promise<{ kode: string }> }) {
  const l = find((await params).kode);
  if (!l) notFound();
  return <ListingPage content={data} listing={l} credit={credit} />;
}
