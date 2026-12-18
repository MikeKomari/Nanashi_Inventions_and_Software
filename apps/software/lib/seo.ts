// Structured data (JSON-LD) for search engines. Only facts that are visible on the page.
import type { SiteCopy } from "@/content/site/id";
import { abs, CONTACT, FOUNDER, SITE_ORIGIN } from "./site";
import { faqAnswer } from "@/content/site/pricing";

export const ORG_ID = `${abs("/")}#organization`;

/** Nanashi Software, part of Nanashi. */
export function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Nanashi Software",
    url: abs("/"),
    logo: abs("/icon-512.png"),
    email: CONTACT.email,
    founder: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
    alternateName: "Nanashi",
    // Same @id as the Organization on Nanashi Inventions, so Google links the two brands.
    parentOrganization: { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "Nanashi Inventions", url: SITE_ORIGIN },
    contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${CONTACT.whatsapp}`, availableLanguage: ["id", "en"] },
  };
}

/** The service, as described on the home page. No prices: none are published yet. */
export function service(t: SiteCopy, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.meta.homeTitle.split(" | ")[0],
    description: t.meta.homeDescription,
    serviceType: t.locale === "id" ? "Pembuatan website, sistem, dan otomasi" : "Websites, systems and automation",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Indonesia" },
    inLanguage: t.locale,
    url,
  };
}

/** The FAQ section, word for word. */
export function faqPage(t: SiteCopy) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: t.locale,
    mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: faqAnswer(i) } })),
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}
