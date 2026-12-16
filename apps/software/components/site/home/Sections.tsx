import Link from "next/link";
import { ArrowRight, Plus, Tag } from "lucide-react";
import { asset, CONTACT } from "@/lib/site";
import { BRIEF } from "@/content/site/brief";
import type { ServiceLink, SiteCopy } from "@/content/site/id";
import { faqAnswer, OFFER_VISIBLE, PRICES_VISIBLE, PRICING } from "@/content/site/pricing";
import { href, PLAN_ANCHOR } from "@/lib/i18n";
import { Corners, SectionLabel, TwoTone } from "../SectionLabel";
import { StreetIllustration } from "../StreetIllustration";
import { FeaturedTemplates } from "../TemplateGrid";
import { WhatsAppButton } from "../WhatsAppButton";

const wrap = "mx-auto max-w-[1200px] px-4 sm:px-8";
const h2 = "text-[28px] leading-[1.15] sm:text-[40px]";

/** 1. Does my business need a website? */
export function Hero({ t }: { t: SiteCopy }) {
  return (
    <section className="pt-10 sm:pt-20">
      <div className={`${wrap} grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16`}>
        <TwoTone as="h1" a={t.hero.titleA} b={t.hero.titleB} className="hero-in text-[34px] leading-[1.1] sm:text-[52px] lg:text-[58px]" />
        <div className="hero-in-late lg:pb-2">
          <p className="text-[17px] text-text-muted">{t.hero.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <WhatsAppButton where="hero" message={t.hero.ctaMessage}>
              {t.hero.cta}
            </WhatsAppButton>
            {/* "Lihat harga" once the pricing page is public; until then the templates are the next step. */}
            <Link
              href={href(PRICES_VISIBLE ? "pricing" : "templates", t.locale)}
              className="ulink inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover"
            >
              {PRICES_VISIBLE ? t.hero.secondaryPricing : t.hero.secondary}
            </Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[1200px] sm:mt-14 sm:px-8">
        <StreetIllustration label={t.hero.illustration} />
      </div>
    </section>
  );
}

function serviceHref(to: ServiceLink, t: SiteCopy) {
  return to === "plan" ? `#${PLAN_ANCHOR}` : href(to, t.locale);
}

/** 2. What can you do for me? Three outcomes, same numbered-card pattern as Steps. */
export function Services({ t }: { t: SiteCopy }) {
  return (
    <section className="relative border-t border-border py-16 sm:py-24" aria-labelledby="services-title">
      <SectionLabel>{t.services.label}</SectionLabel>
      <div className={wrap}>
        <h2 id="services-title" className={h2} data-reveal>
          <span className="block text-text">{t.services.titleA}</span>
          <span className="block text-text-muted">{t.services.titleB}</span>
        </h2>
        <ol className="mt-10 grid border-t border-border md:grid-cols-3 md:border-t-0 md:border-l">
          {t.services.items.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex flex-col border-b border-border py-6 md:border-t md:border-r md:px-6 md:py-8">
              <span className="font-display text-[40px] leading-none text-border-strong tabular-nums">0{i + 1}</span>
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-text-muted">{s.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-3">
                <Link
                  href={serviceHref(s.to, t)}
                  className="nudge inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover"
                >
                  {s.link}
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </Link>
                {s.demo === "system" && (
                  // Plain <a>: the dashboard demo has its own root layout, so this is a full page load anyway.
                  <a href={asset("/demo/sistem-pesanan")} className="inline-flex min-h-11 items-center text-sm font-semibold text-text-muted underline underline-offset-4 hover:text-text">
                    {t.services.tryDemo}
                  </a>
                )}
                {s.demo === "automation" && (
                  <Link href={`${href("automation", t.locale)}#coba`} className="inline-flex min-h-11 items-center text-sm font-semibold text-text-muted underline underline-offset-4 hover:text-text">
                    {t.services.tryDemo}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 3. Isn't Instagram enough? */
export function WhyWebsite({ t }: { t: SiteCopy }) {
  return (
    <section className="relative border-t border-border py-16 sm:py-24" aria-labelledby="why">
      <SectionLabel>{t.why.label}</SectionLabel>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}>
        <div data-reveal>
          <h2 id="why" className={h2}>
            <span className="block text-text">{t.why.titleA}</span>
            <span className="block text-text-muted">{t.why.titleB}</span>
          </h2>
        </div>
        <ol className="divide-y divide-border border-y border-border">
          {t.why.points.map((p, i) => (
            <li key={p.title} data-reveal style={{ "--i": i + 1 } as React.CSSProperties} className="grid grid-cols-[2.5rem_1fr] gap-2 py-5">
              <span className="pt-0.5 text-sm font-semibold text-text-muted tabular-nums">0{i + 1}</span>
              <div>
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-1 text-text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 4. What would it look like? */
export function Templates({ t }: { t: SiteCopy }) {
  return (
    <section id="template" className="relative border-t border-border py-16 sm:py-24" aria-labelledby="templates-title">
      <SectionLabel>{t.templates.label}</SectionLabel>
      <div className={wrap}>
        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" data-reveal>
          <TwoTone a={t.templates.titleA} b={t.templates.titleB} className={h2} id="templates-title" />
          <p className="text-text-muted lg:pb-1">{t.templates.intro}</p>
        </div>
        <div className="mt-10">
          <FeaturedTemplates t={t} />
        </div>
        <LaunchOfferLine t={t} />
      </div>
    </section>
  );
}

/** Launch offer: a slim line under the template grid while the offer is on. No old price, no counter. */
export function LaunchOfferLine({ t }: { t: SiteCopy }) {
  if (!OFFER_VISIBLE) return null;
  const o = PRICING[t.locale].offer;
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-sm bg-star/15 px-4 py-3 font-medium" data-reveal>
      <Tag size={18} strokeWidth={2} aria-hidden="true" className="shrink-0 text-star-text" />
      <span>{o.line}</span>
      <Link href={href("pricing", t.locale)} className="ulink font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover">
        {o.link}
      </Link>
    </p>
  );
}

/** 5. How does it work? */
export function Steps({ t }: { t: SiteCopy }) {
  return (
    <section className="relative border-t border-border py-16 sm:py-24" aria-labelledby="steps-title">
      <SectionLabel>{t.steps.label}</SectionLabel>
      <div className={wrap}>
        <h2 id="steps-title" className={h2} data-reveal>
          <span className="block text-text">{t.steps.titleA}</span>
          <span className="block text-text-muted">{t.steps.titleB}</span>
        </h2>
        <ol className="mt-10 grid border-t border-border md:grid-cols-3 md:border-t-0 md:border-l">
          {t.steps.items.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-b border-border py-6 md:border-t md:border-r md:px-6 md:py-8">
              <span className="font-display text-[40px] leading-none text-border-strong tabular-nums">0{i + 1}</span>
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 6. I need more than a template. Every custom job starts with a written plan (Sesi Blueprint). */
export function Plan({ t }: { t: SiteCopy }) {
  return (
    <section id={PLAN_ANCHOR} className="relative scroll-mt-6 border-t border-border py-16 sm:py-24" aria-labelledby="plan-title">
      <SectionLabel>{t.plan.label}</SectionLabel>
      <div className={wrap}>
        <div className="relative grid gap-6 bg-surface p-6 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" data-reveal>
          <Corners />
          <TwoTone a={t.plan.titleA} b={t.plan.titleB} className={h2} id="plan-title" />
          <div>
            <p className="text-text-muted">{t.plan.body}</p>
            <p className="mt-3 font-medium text-text">{t.plan.solo}</p>
            <WhatsAppButton where="plan" message={t.plan.ctaMessage} className="mt-6">
              {t.plan.cta}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 7. I'm still not sure. Native <details>: works without JavaScript. */
export function Faq({ t }: { t: SiteCopy }) {
  return (
    <section className="relative border-t border-border py-16 sm:py-24" aria-labelledby="faq-title">
      <SectionLabel>{t.faq.label}</SectionLabel>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16`}>
        <h2 id="faq-title" className={h2} data-reveal>
          <span className="block text-text">{t.faq.titleA}</span>
          <span className="block text-text-muted">{t.faq.titleB}</span>
        </h2>
        <div className="border-t border-border">
          {t.faq.items.map((item, i) => (
            <details key={item.q} data-reveal style={{ "--i": i } as React.CSSProperties} className="group border-b border-border">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-[17px] font-semibold">
                {item.q}
                <Plus size={20} strokeWidth={2} aria-hidden="true" className="faq-icon shrink-0 text-text-muted" />
              </summary>
              {/* TODO(founder): answers with item.todo wait on a parked business decision. */}
              <p className="pb-5 text-text-muted">{faqAnswer(item)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 8. How do I start? */
export function Band({ t }: { t: SiteCopy }) {
  return (
    <section className="border-t border-border bg-surface py-16 sm:py-20" aria-labelledby="band-title">
      <div className={`${wrap} flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between`} data-reveal>
        <h2 id="band-title" className="text-[30px] leading-[1.15] sm:text-[44px]">
          <span className="block text-text">{t.band.titleA}</span>
          <span className="block text-text-muted">{t.band.titleB}</span>
        </h2>
        <div className="flex flex-col gap-3 lg:items-end">
          <WhatsAppButton where="band" message={t.band.ctaMessage}>
            {t.band.cta}
          </WhatsAppButton>
          <Link href={href("brief", t.locale)} className="ulink inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover">
            {BRIEF[t.locale].bandLink}
          </Link>
          <p className="text-sm text-text-muted">
            {t.band.emailLead}{" "}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-text underline decoration-border-strong underline-offset-4">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
