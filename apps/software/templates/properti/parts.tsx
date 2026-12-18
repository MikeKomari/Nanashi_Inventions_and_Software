// Small pieces shared by the Properti pages. No business or display text lives here.
// Used by both server sections and the client-side listing filter, so nothing here may be server-only.
import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, House, LandPlot } from "lucide-react";
import { asset } from "@/lib/site";
import { formatArea, formatPrice, formatPriceShort } from "../shared/format";
import { listingSlug } from "./listing";
import type { Listing, PropertiContent, PropertiPhoto } from "./schema";

export const container = "mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8";
export const button = "properti-lift inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-properti-accent px-6 text-[15px] font-bold text-properti-on-accent";
export const ghost = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-properti-text/25 px-6 text-[15px] font-bold transition-colors hover:border-properti-text/60";

type Labels = PropertiContent["labels"];

export function Photo({ photo, sizes, className = "", lcp = false }: { photo: PropertiPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={asset(photo.src)} alt={photo.alt} fill sizes={sizes} loading={lcp ? "eager" : "lazy"} fetchPriority={lcp ? "high" : "auto"} className="object-cover" />
    </div>
  );
}

export function SectionHead({ tag, title, id, children }: { tag: string; title: string; id: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-[40rem]" data-reveal>
      <p className="text-[13px] font-bold tracking-[0.1em] text-properti-muted uppercase">{tag}</p>
      <h2 id={id} className="mt-3 text-[40px] sm:text-[56px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

/** "Rp1,45 M" for a sale; "Rp45 jt / tahun" for a rent. `full` writes the whole number. */
export function Price({ l, labels, full = false, className = "" }: { l: Listing; labels: Labels; full?: boolean; className?: string }) {
  const amount = full ? formatPrice(l.price) : formatPriceShort(l.price);
  return (
    <p className={`font-properti-serif text-properti-price tabular-nums ${className}`}>
      {amount}
      {l.period && <span className="font-properti text-[0.5em] font-semibold text-properti-muted"> {l.period === "bulan" ? labels.perMonth : labels.perYear}</span>}
    </p>
  );
}

/** LT · LB · KT · KM as small icon + number pairs, each with its full name for screen readers. */
export function Specs({ l, labels, className = "" }: { l: Listing; labels: Labels; className?: string }) {
  const items = [
    l.land ? { Icon: LandPlot, label: labels.land, value: formatArea(l.land) } : null,
    { Icon: House, label: labels.building, value: formatArea(l.building) },
    l.bedrooms > 0 ? { Icon: BedDouble, label: labels.bedrooms, value: String(l.bedrooms) } : null,
    l.bathrooms > 0 ? { Icon: Bath, label: labels.bathrooms, value: String(l.bathrooms) } : null,
  ].filter((x) => x !== null);
  return (
    <dl className={`flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-properti-muted ${className}`}>
      {items.map(({ Icon, label, value }) => (
        <div key={label} className="flex items-center gap-1.5">
          <dt>
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </dt>
          <dd className="font-semibold text-properti-text tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TypeBadge({ l, labels }: { l: Listing; labels: Labels }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[12px] leading-none font-bold tracking-[0.04em] uppercase ${l.type === "jual" ? "bg-properti-accent text-properti-on-accent" : "bg-properti-panel text-properti-text"}`}>
      {l.type === "jual" ? labels.sale : labels.rent}
    </span>
  );
}

/** One listing in the grid: photo, type, sample stamp, price, title, area and specs. The whole card is a link. */
export function ListingCard({ l, labels, sizes }: { l: Listing; labels: Labels; sizes: string }) {
  return (
    <article className="properti-card relative flex h-full flex-col overflow-hidden rounded-properti bg-properti-panel">
      <div className="relative">
        <Photo photo={l.photos[0]!} sizes={sizes} className="aspect-[4/3]" />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          <TypeBadge l={l} labels={labels} />
          <span className="rounded-full bg-properti-price px-2.5 py-1 text-[11px] leading-none font-bold tracking-[0.06em] text-properti-panel uppercase">{labels.sample}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Price l={l} labels={labels} className="text-[30px] leading-none" />
        <h3 className="mt-2 text-[17px]">
          <Link href={`/template/properti/${listingSlug(l.code)}`} className="after:absolute after:inset-0">
            {l.title}
          </Link>
        </h3>
        <p className="text-[15px] text-properti-muted">{l.area}</p>
        <Specs l={l} labels={labels} className="mt-auto border-t border-properti-text/10 pt-3" />
      </div>
    </article>
  );
}
