// The one place every Nanashi Software price lives (decided 7 Dec 2026, BP-04 / BP-06).
// Pages, cards and demos import from here, so a price change is one edit.
// All prices are in rupiah and exclude third-party fees the client pays directly
// (WhatsApp/Meta message fees, app store developer accounts).
//
// Nothing here appears on the public site until PRICING_PAGE.ready is true (content/site/pricing.ts).

export const PRICES = {
  /** Website Siap Pakai: one of our templates, client's content, domain .com + hosting for year 1. */
  siapPakai: 2_000_000,
  /** Website Siap Pakai renewal from year 2: domain, hosting, SSL, 1 small content change a month. */
  siapPakaiRenewalYear: 1_000_000,
  /** Website Custom: own design, up to 6 pages, 2 revision rounds. Starting price. */
  custom: 6_000_000,
  /** Sistem Web: ordering, booking, stock or dashboard, works on phones like an app. Starting price. */
  sistemWeb: 20_000_000,
  /** Aplikasi Mobile: Android + iOS. Starting price. */
  aplikasi: 35_000_000,
  /** Otomasi Satu Alur: one workflow. Starting price. */
  otomasi: 3_000_000,
  /** Asisten WhatsApp: FAQ and order-taking chatbot. Starting price, plus the monthly care below. */
  asistenWa: 7_500_000,
  asistenWaMonth: 500_000,
  /** Sesi Blueprint: written plan before any custom job, deducted if they go ahead within BLUEPRINT_CREDIT_DAYS. */
  blueprint: 750_000,
} as const;

export type PriceKey = keyof typeof PRICES;

export const TERMS = {
  /** Website Siap Pakai goes live this many working days after all details are in. */
  siapPakaiDays: 7,
  /** Website Custom: pages and revision rounds included. */
  customPages: 6,
  customRevisions: 2,
  /** Sesi Blueprint fee is deducted from the project if they go ahead within this many days. */
  blueprintCreditDays: 30,
  /** Yearly care for custom websites and systems, as a share of the build price. */
  careRate: 0.15,
  /** Payment: 50% to start, 50% before go-live. From milestoneFrom up: 40 / 30 / 30 at agreed milestones. */
  milestoneFrom: 20_000_000,
} as const;

/** Opening offer: the first 5 clients get Website Siap Pakai at a lower price, in exchange for
 *  permission to show their site as a portfolio case. No "was" price and no counter.
 *  Switch `active` to false when the 5th client signs. It only shows where prices show (PRICING_PAGE.ready). */
export const LAUNCH_OFFER = {
  active: true as boolean,
  price: 1_500_000,
  places: 5,
};

/** "Rp2.000.000". Rupiah keeps the Indonesian thousands dot in both languages. */
export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

/** Short form for tight spots: "Rp2 jt", "Rp1,5 jt", "Rp750rb". */
export const rupiahShort = (n: number) =>
  n >= 1_000_000 ? `Rp${(n / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt` : `Rp${n / 1000}rb`;
