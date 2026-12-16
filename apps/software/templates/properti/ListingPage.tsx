// One listing on its own page (/template/properti/<kode>): photos, the full price, sizes, certificate,
// description, features, map link and "Tanya listing ini" on WhatsApp, then three other listings.
import "./properti.css";
import Link from "next/link";
import { ArrowLeft, Check, FileText, MapPin, MessageCircle } from "lucide-react";
import { BASE_PATH } from "@/lib/site";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { Listing, PropertiContent } from "./schema";
import { button, container, ListingCard, Price, Specs, TypeBadge } from "./parts";
import { Header } from "./sections/Header";
import { PhotoSwipe } from "./sections/PhotoSwipe";
import { Footer } from "./sections/Footer";

/** Other listings to show: same type first, then same area, then the rest, in file order. */
function others(all: Listing[], l: Listing, count = 3) {
  const rest = all.filter((x) => x.code !== l.code);
  const score = (x: Listing) => (x.type === l.type ? 2 : 0) + (x.area === l.area ? 1 : 0);
  return rest
    .map((x, i) => ({ x, i }))
    .sort((a, b) => score(b.x) - score(a.x) || a.i - b.i)
    .slice(0, count)
    .map(({ x }) => x);
}

export function ListingPage({ content: c, listing: l, credit }: { content: PropertiContent; listing: Listing; credit?: Credit }) {
  const { labels } = c;
  const home = `${BASE_PATH}/template/properti`;
  const chatHref = waLink(c.business.whatsapp.number, c.business.whatsapp.message);
  const askHref = waLink(c.business.whatsapp.number, c.askMessage.replace("{title}", l.title).replace("{code}", l.code));
  const more = others(c.listings.items, l);
  const head = "font-properti text-[13px] leading-normal font-bold tracking-[0.08em] text-properti-muted uppercase";

  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-properti-bg focus:px-3 focus:py-2">
        {labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} home={home} chatHref={chatHref} />
      </div>
      <main id="isi">
        <div className={`${container} pt-4 sm:pt-6`}>
          <Link href="/template/properti#listing" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-properti-muted hover:text-properti-text">
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            {labels.back}
          </Link>
        </div>

        <div className={`${container} mt-2 grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-12`}>
          <div className="min-w-0">
            <PhotoSwipe photos={l.photos} photoOf={labels.photoOf} prev={labels.prevPhoto} next={labels.nextPhoto} />
          </div>

          <aside className="min-w-0 lg:sticky lg:top-6 lg:row-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge l={l} labels={labels} />
              <span className="rounded-full border border-properti-text/30 px-2.5 py-1 text-[11px] leading-none font-bold tracking-[0.06em] uppercase">{labels.sample}</span>
              <span className="ml-auto text-[13px] font-semibold text-properti-muted tabular-nums">
                {labels.code} {l.code}
              </span>
            </div>
            <Price l={l} labels={labels} full className="mt-4 text-[40px] leading-none sm:text-[48px]" />
            <h1 className="mt-3 font-properti text-[26px] leading-tight font-bold tracking-normal sm:text-[30px]">{l.title}</h1>
            <p className="mt-2 flex items-start gap-1.5 text-properti-muted">
              <MapPin size={18} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>
                <span className="font-semibold text-properti-text">{l.area}</span> · {l.location}
              </span>
            </p>
            <div className="mt-5 rounded-properti bg-properti-panel p-4">
              <Specs l={l} labels={labels} className="text-[15px]" />
              {/* The same sizes in words, for people who don't read the icons. */}
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-properti-text/10 pt-3 text-[14px]">
                {l.land && (
                  <>
                    <dt className="text-properti-muted">{labels.land}</dt>
                    <dd className="font-semibold tabular-nums">{l.land} m²</dd>
                  </>
                )}
                <dt className="text-properti-muted">{labels.building}</dt>
                <dd className="font-semibold tabular-nums">{l.building} m²</dd>
                {l.certificate && (
                  <>
                    <dt className="flex items-center gap-1 text-properti-muted">
                      <FileText size={14} strokeWidth={2} aria-hidden="true" />
                      {labels.certificate}
                    </dt>
                    <dd className="font-semibold">{l.certificate}</dd>
                  </>
                )}
              </dl>
            </div>
            <a href={askHref} target="_blank" rel="noopener noreferrer" className={`${button} mt-5 w-full max-lg:hidden`}>
              <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
              {labels.ask}
            </a>
            {l.mapUrl && (
              <a href={l.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-properti-text/30 underline-offset-4">
                <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                {labels.openMap}
              </a>
            )}
            <p className="mt-3 text-[14px] text-properti-muted">{labels.sampleNote}</p>
          </aside>

          <div className="min-w-0">
            <h2 className={head}>{labels.details}</h2>
            {l.description.map((p) => (
              <p key={p} className="mt-3 max-w-[42rem] text-[17px]">
                {p}
              </p>
            ))}
            {l.features.length > 0 && (
              <>
                <h2 className={`${head} mt-8`}>{labels.features}</h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {l.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check size={18} strokeWidth={2.25} aria-hidden="true" className="mt-0.5 shrink-0 text-properti-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        {more.length > 0 && (
          <section aria-labelledby="lain-title" className={`${container} py-14 sm:py-20`}>
            <h2 id="lain-title" className="text-[34px] sm:text-[44px]">
              {labels.more}
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((x) => (
                <li key={x.code}>
                  <ListingCard l={x} labels={labels} sizes="(min-width: 1180px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer c={c} chatHref={chatHref} credit={credit} />
      {/* Room for the fixed ask bar on phones, so it never covers the footer. */}
      <div aria-hidden="true" className="h-20 lg:hidden" />

      {/* Phones: the price and the ask button stay in reach while scrolling. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-properti-text/10 bg-properti-bg/95 backdrop-blur lg:hidden">
        <div className={`${container} flex items-center justify-between gap-3 py-3`}>
          <Price l={l} labels={labels} className="min-w-0 text-[26px] leading-none" />
          <a href={askHref} target="_blank" rel="noopener noreferrer" className={`${button} min-h-12 shrink-0 px-5`}>
            <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
            {labels.ask}
          </a>
        </div>
      </div>
    </>
  );
}
