// Small pieces shared by the Jasa sections. No business or display text lives here.
import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { asset } from "@/lib/site";
import { formatPrice } from "../shared/format";
import type { JasaContent, JasaPhoto, JasaService } from "./schema";

export const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-6 lg:px-8";

/** Small wide-caps label with a square of the accent colour, like the stub of a ticket. */
export function Label({ children, className = "", onBand = false }: { children: React.ReactNode; className?: string; onBand?: boolean }) {
  return (
    <p className={`jasa-wide inline-flex items-center gap-2 text-[12px] ${onBand ? "text-jasa-on-band" : "text-jasa-text"} ${className}`}>
      <span aria-hidden="true" className="size-2.5 bg-jasa-accent" />
      {children}
    </p>
  );
}

export function SectionHead({
  tag,
  title,
  id,
  onBand = false,
  children,
}: {
  tag: string;
  title: string;
  id: string;
  onBand?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-[40rem]" data-reveal>
      <Label onBand={onBand}>{tag}</Label>
      <h2 id={id} className="mt-4 text-[30px] sm:text-[44px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

/** A thin drawn barber-pole stripe used as a divider. */
export function Stripe({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`jasa-stripe h-2.5 ${className}`} />;
}

/** "Rp45.000", "mulai Rp120.000", "Rp8.000 per kg". */
export function ServicePrice({ s, from, className = "" }: { s: JasaService; from: string; className?: string }) {
  return (
    <span className={`whitespace-nowrap tabular-nums ${className}`}>
      {s.priceFrom && <span className="mr-1 text-[0.8em] font-medium text-jasa-muted">{from}</span>}
      {formatPrice(s.price)}
      {s.unit && <span className="ml-1 text-[0.8em] font-medium text-jasa-muted">{s.unit}</span>}
    </span>
  );
}

export function WaButton({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`jasa-lift inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-jasa-accent px-6 text-[15px] font-bold text-jasa-on-accent ${className}`}
    >
      <WhatsAppIcon size={20} />
      <span>{children}</span>
    </a>
  );
}

/** A content photo filling a box whose shape the section decides. `sizes` must match the rendered width. */
export function Photo({ photo, sizes, className = "", lcp = false }: { photo: JasaPhoto; sizes: string; className?: string; lcp?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={asset(photo.src)}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={lcp ? "eager" : "lazy"}
        fetchPriority={lcp ? "high" : "auto"}
        className="object-cover"
      />
    </div>
  );
}

export type JasaProps = { c: JasaContent };
