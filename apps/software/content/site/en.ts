// English copy for the Nanashi Software site. Mirrors id.ts exactly (same shape, checked by SiteCopy).
// Voice: "you" and "we", warm and plain, no jargon. Template demos stay Indonesian (they are Indonesian businesses).
import type { FaqItem, ServiceDemo, ServiceLink, SiteCopy } from "./id";
import { TEMPLATES, templateCountWord, templateKinds } from "@/templates/registry";
import { PRICES, TERMS, rupiah } from "./prices";

export const en: SiteCopy = {
  locale: "en",
  meta: {
    homeTitle: "Websites, Ordering Systems and Automation in Indonesia | Nanashi Software",
    homeDescription:
      "Websites, ordering systems and automation for small and growing businesses in Indonesia. Start with a ready template, or with a written plan for something made just for you.",
    templatesTitle: "Website Templates for Small Businesses | Nanashi Software",
    templatesDescription:
      `${templateCountWord("en")} website templates for ${templateKinds("en")}. Try a demo, order on WhatsApp.`,
    aboutTitle: "About Nanashi Software",
    aboutDescription:
      "Nanashi Software makes websites, ordering systems and automation for businesses in Indonesia. Part of Nanashi, founded by Michael Kimeison.",
  },
  nav: {
    home: "Home",
    templates: "Templates",
    about: "About",
    switchLabel: "ID",
    switchAria: "Baca halaman ini dalam Bahasa Indonesia",
    skip: "Skip to content",
    primary: "Main",
    homeAria: "Nanashi Software, home",
  },
  hero: {
    titleA: "Digital tools",
    titleB: "for your business.",
    lead: "Websites, ordering systems and automation, with clear prices before you start.",
    cta: "Chat on WhatsApp",
    ctaMessage: "Hi Nanashi Software, I'd like to ask about a website for my business.",
    secondary: "See the templates",
    secondaryPricing: "See prices",
    illustration: "Line drawing of a street with five shops: a café, a warung, a bakery, a small shop and a barbershop.",
  },
  services: {
    tryDemo: "Try the demo",
    label: "Services",
    titleA: "Choose by the result you want,",
    titleB: "not by the technical terms.",
    items: [
      {
        title: "Get found by customers",
        body: "A website that shows up on Google, with your menu, prices, opening hours and location.",
        link: "See the templates",
        to: "templates",
      },
      {
        title: "Take orders",
        body: "Ordering, booking, stock or a dashboard (a summary of your business) that is comfortable on a phone, plus an app if you really need one.",
        link: "See how it starts",
        to: "plan",
        demo: "system",
      },
      {
        title: "Work that runs itself",
        body: "Automation and a WhatsApp assistant that take over repetitive tasks, like recording orders and answering the same questions.",
        link: "See automation",
        to: "automation",
        demo: "automation",
      },
    ] satisfies { title: string; body: string; link: string; to: ServiceLink; demo?: ServiceDemo }[] as { title: string; body: string; link: string; to: ServiceLink; demo?: ServiceDemo }[],
  },
  why: {
    label: "Why a website",
    titleA: "Instagram for daily stories.",
    titleB: "A website for what must always be right.",
    points: [
      {
        title: "Found on Google",
        body: "People looking for a business like yours can find it, even if they don't follow your account yet.",
      },
      {
        title: "Always up to date",
        body: "Menu, prices and opening hours on one page that is always right.",
      },
      {
        title: "Looks more trustworthy",
        body: "A website with its own address makes your business look serious.",
      },
    ],
  },
  templates: {
    label: "Templates",
    titleA: "Pick a look",
    titleB: "that suits your business.",
    intro: "Each template has its own design. Try the demo first, then order on WhatsApp when it feels right.",
    live: "Demo ready",
    soon: "Coming soon",
    viewDemo: "View demo",
    order: "Order on WhatsApp",
    ask: "Ask about this template",
    previewPending: "Preview coming",
    previewAlt: (name: string) => `The ${name} template's demo page`,
    seeAll: `See all ${TEMPLATES.length} templates`,
    seeAllBody: "There are more for restaurants, bakeries, shops, property, classes and personal profiles.",
    jumpTo: "Jump to",
    customTitle: "Need your own design?",
    customBody: "We start with a written plan, then build it from scratch for your business.",
    customLink: "See how it starts",
    orderMessage: (name: string) => `Hi Nanashi Software, I'm interested in the ${name} template.`,
    askMessage: (name: string) =>
      `Hi Nanashi Software, I'm interested in the ${name} template. Please let me know when it's ready.`,
  },
  templatePage: {
    titleA: `${templateCountWord("en")} templates,`,
    titleB: "one for each kind of business.",
    intro:
      "Open a demo and try it the way your customers will. Text, colours and photos are changed to fit your business.",
  },
  about: {
    label: "About",
    titleA: "We make digital tools",
    titleB: "for businesses in Indonesia.",
    intro:
      "Nanashi Software helps businesses in Indonesia get found by customers, take orders, and let repetitive work run by itself: with websites, ordering systems and automation.",
    valuesLabel: "How we work",
    valuesTitleA: "Simple for you,",
    valuesTitleB: "tidy behind the scenes.",
    values: [
      {
        title: "Plain language",
        body: "We explain everything without technical terms. When one can't be avoided, we explain what it means.",
      },
      {
        title: "Quick to open on a phone",
        body: "Our templates are designed for phone screens first and kept light, so they open quickly even on a weak signal.",
      },
      {
        title: "Everything on WhatsApp",
        body: "Ask, order, send your business details, request changes: all on WhatsApp. No new account or app needed.",
      },
    ],
    peopleLabel: "Behind Nanashi Software",
    partOfTitle: "Part of Nanashi.",
    partOfBody:
      "Nanashi Software is part of Nanashi, an independent product lab that also makes digital products such as CHROMIQ and LEXI. What we learn building those goes into every website.",
    partOfLink: "See Nanashi Inventions",
    founderRole: "Founder",
    founderBody: "Founded Nanashi and personally builds every Nanashi Software project.",
    founderLink: "Meet Michael",
  },
  steps: {
    label: "How it works",
    titleA: "Three steps,",
    titleB: "nothing technical.",
    items: [
      { title: "Pick a template", body: "Look at the demos and pick the one that suits your business best." },
      {
        title: "Send your details",
        body: "On WhatsApp: business name, logo, photos, menu and prices, opening hours and address.",
      },
      {
        title: "Your website goes live",
        body: "We set everything up. Your website is online (anyone can open it) and ready to share with customers.",
      },
    ],
  },
  plan: {
    label: "Blueprint session",
    titleA: "Need more than a template?",
    titleB: "We start with a plan.",
    body: "For a custom website, an ordering system, an app or a WhatsApp assistant, we start with a Blueprint session: a written plan of what gets built, what it costs and when it's ready. You know all of it before any work starts.",
    solo: "Nanashi Software is built personally by its founder, so the number of custom projects each month is limited.",
    cta: "Tell us what you need",
    ctaMessage: "Hi Nanashi Software, I'd like to start with a Blueprint session for my business.",
  },
  faq: {
    label: "Questions",
    titleA: "What people ask",
    titleB: "before starting.",
    items: [
      {
        q: "How much does it cost?",
        a: "We're preparing a price list. For now, ask us on WhatsApp and we'll explain the cost for your business.",
        todo: "Pricing is parked (BP-04). Founder to confirm the answer.",
        priced: `A Ready-made Website is ${rupiah(PRICES.siapPakai)}, including a .com domain (your website's address) and hosting (where the website is stored) for the first year. Custom websites start at ${rupiah(PRICES.custom)}, web systems at ${rupiah(PRICES.sistemWeb)} and automation at ${rupiah(PRICES.otomasi)}. Custom work always starts with a ${rupiah(PRICES.blueprint)} Blueprint Session. Every price is on the Pricing page.`,
      },
      {
        q: "How long until my website is ready?",
        a: "It depends on the template and how complete your business details are. Ask on WhatsApp and we'll give an estimate once we see what you need.",
        todo: "No turnaround time decided. Founder to confirm.",
        priced: `A Ready-made Website goes live within ${TERMS.siapPakaiDays} working days once we have all your business details. For custom work, the exact schedule is written in the Blueprint Session.`,
      },
      {
        q: "What do I need to prepare?",
        a: "Your business name, logo (if you have one), a few photos, menu and prices, opening hours, address and a WhatsApp number for orders.",
      },
      {
        q: "I'm not good with technology. Can I still do this?",
        a: "Yes. You just send your business details on WhatsApp. We take care of the technical side.",
      },
      {
        q: "Are the domain and hosting included?",
        a: "The domain (your website's address) and hosting (where the website is stored) are being finalised together with the price list. Ask on WhatsApp for the current terms.",
        todo: "Hosting and domain terms are parked (BP-04). Founder to confirm.",
        priced: `Yes, for a Ready-made Website. The first year includes a .com domain and hosting. From the second year it is ${rupiah(PRICES.siapPakaiRenewalYear)} a year, covering the domain, hosting, SSL (the security padlock) and 1 small content change a month.`,
      },
      {
        q: "Can I change the menu or prices later?",
        a: "Yes. Send the changes on WhatsApp and we'll update them for you.",
        todo: "How clients update content is parked (BP-05). Founder to confirm.",
      },
      {
        q: "Can customers order through the website?",
        a: "Yes, through the WhatsApp button. Orders arrive in your WhatsApp with the message already filled in. Online payment isn't available yet.",
      },
    ] satisfies FaqItem[] as FaqItem[],
  },
  band: {
    titleA: "It starts with one message.",
    titleB: "We help until your website is live.",
    cta: "Chat on WhatsApp",
    ctaMessage: "Hi Nanashi Software, I'd like to start making a website for my business.",
    emailLead: "Prefer email?",
  },
  demo: {
    bar: (name: string) => `This is a demo of the ${name} template`,
    cta: "Order this template",
    home: "Nanashi Software",
    credit: "Made by Nanashi Software",
    titleSuffix: (name: string) => `${name} template demo`,
  },
  footer: {
    tagline: "Digital tools for businesses in Indonesia: websites, systems and automation.",
    partOf: "Part of Nanashi. Founded by",
    pages: "Pages",
    contact: "Contact",
    inventions: "Nanashi Inventions",
    copyright: "© 2026 Nanashi Software",
  },
};
