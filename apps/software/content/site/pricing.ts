// Copy for the Harga / Pricing page (/harga, /en/pricing). The numbers come from content/site/prices.ts.
//
// Two switches:
// - PRICING_PAGE.ready: false keeps every price off the public site. The page answers 404 in production,
//   and the header, footer, hero link, home FAQ and launch-offer band stay as they were. Vercel previews and
//   local dev still show everything, with a draft banner, so it can be reviewed before it goes live.
//   true publishes it: the page becomes indexable, joins the sitemap and is linked from the header and footer.
// - LAUNCH_OFFER.active (prices.ts): the opening offer. Only shows where prices show.
import type { Locale } from "@/lib/i18n";
import { LAUNCH_OFFER, PRICES, TERMS, rupiah } from "./prices";

export const PRICING_PAGE = {
  // Mike, 16 Dec 2026: build the prices and the offer, but do not show them on the web yet.
  ready: false as boolean,
};

/** Fails closed: outside a Vercel preview or local dev, prices show only once PRICING_PAGE.ready is true. */
const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";

/** Whether prices (the Harga page, price lines, the launch offer) are visible in this build. */
export const PRICES_VISIBLE = PRICING_PAGE.ready || isPreview;

/** Whether the opening offer shows in this build. */
export const OFFER_VISIBLE = PRICES_VISIBLE && LAUNCH_OFFER.active;

/** A home FAQ answer: the priced version once prices are visible, otherwise the current one. */
export const faqAnswer = (item: { a: string; priced?: string }) => (PRICES_VISIBLE && item.priced) || item.a;

export type PackageSlug = "siap_pakai" | "custom" | "sistem_web" | "aplikasi" | "otomasi_alur" | "asisten_wa";

export type PricingPackage = {
  slug: PackageSlug;
  name: string;
  /** One line: who this package suits. */
  forWho: string;
  price: string;
  priceNote: string;
  /** Only where a fixed turnaround exists (Website Siap Pakai). */
  turnaround?: string;
  /** Small tag on the card, only where it is true by nature. */
  tag?: string;
  /** Corner brackets, and the launch-offer line while the offer is on. */
  featured?: boolean;
  included: string[];
  /** A muted line under the list. */
  note?: string;
  cta: string;
  ctaMessage: string;
};

export type PricingGroup = {
  slug: "website" | "sistem" | "otomasi";
  label: string;
  titleA: string;
  titleB: string;
  packages: PricingPackage[];
};

export type PricingCopy = {
  meta: { title: string; description: string };
  navLabel: string;
  draftBanner: string;
  titleA: string;
  titleB: string;
  intro: string;
  priceLabel: string;
  turnaroundLabel: string;
  includedLabel: string;
  groups: PricingGroup[];
  offer: { label: string; line: string; link: string; faqQ: string; faqA: string };
  blueprint: {
    label: string;
    titleA: string;
    titleB: string;
    points: string[];
    body: string;
    cta: string;
    ctaMessage: string;
  };
  alwaysLabel: string;
  alwaysTitle: string;
  always: string[];
  extrasLabel: string;
  extrasTitleA: string;
  extrasTitleB: string;
  extrasIntro: string;
  extrasCols: { item: string; price: string };
  extras: { name: string; explain: string; price: string }[];
  extrasNote: string;
  faqLabel: string;
  faqTitleA: string;
  faqTitleB: string;
  faq: { q: string; a: string }[];
};

const P = PRICES;
const careId = `${TERMS.careRate * 100}%`;
const offerLineId = `Promo peluncuran: ${rupiah(LAUNCH_OFFER.price)} untuk ${LAUNCH_OFFER.places} klien pertama, dengan izin kami menampilkan website-nya di halaman Karya.`;
const offerLineEn = `Launch offer: ${rupiah(LAUNCH_OFFER.price)} for the first ${LAUNCH_OFFER.places} clients, if we may show their website on our Work page.`;

const id: PricingCopy = {
  meta: {
    title: "Harga Jasa Pembuatan Website, Sistem, dan Otomasi | Nanashi Software",
    description: `Website Siap Pakai ${rupiah(P.siapPakai)}, website custom, sistem web, aplikasi, dan otomasi. Semua harga tertulis, pekerjaan custom dimulai dengan Sesi Blueprint.`,
  },
  navLabel: "Harga",
  draftBanner: "Draf: halaman ini belum tampil di website. Ubah PRICING_PAGE.ready ke true di content/site/pricing.ts untuk menayangkannya.",
  titleA: "Harga yang jelas,",
  titleB: "sebelum kamu mulai.",
  intro:
    "Semua harga tertulis di sini. Pekerjaan custom selalu dimulai dengan Sesi Blueprint, jadi kamu tahu harga pastinya sebelum kami mulai membuat.",
  priceLabel: "Harga",
  turnaroundLabel: "Waktu pengerjaan",
  includedLabel: "Termasuk",
  groups: [
    {
      slug: "website",
      label: "Website",
      titleA: "Ditemukan pelanggan,",
      titleB: "dengan website sendiri.",
      packages: [
        {
          slug: "siap_pakai",
          name: "Website Siap Pakai",
          forWho: "Untuk usaha yang ingin cepat online dengan tampilan yang sudah jadi.",
          price: rupiah(P.siapPakai),
          priceNote: `sekali bayar, lalu ${rupiah(P.siapPakaiRenewalYear)}/tahun mulai tahun kedua`,
          turnaround: `${TERMS.siapPakaiDays} hari kerja setelah semua info lengkap`,
          tag: "Paling cepat",
          featured: true,
          included: [
            "Satu template pilihanmu",
            "Diisi dengan nama, logo, foto, menu atau layanan, dan harga usahamu",
            "Tombol pesan WhatsApp dengan pesan yang sudah terisi",
            "Jam buka, alamat, dan peta lokasi",
            "Siap ditemukan di Google",
            "Domain .com dan hosting untuk tahun pertama",
          ],
          cta: "Pesan Website Siap Pakai",
          ctaMessage: "Halo Nanashi Software, saya mau pesan Website Siap Pakai. Boleh dijelaskan langkahnya?",
        },
        {
          slug: "custom",
          name: "Website Custom",
          forWho: "Untuk usaha yang punya bayangan sendiri dan ingin desain yang dibuat dari awal.",
          price: `mulai ${rupiah(P.custom)}`,
          priceNote: "harga dan jadwal pasti ditulis di Sesi Blueprint",
          included: [
            "Desain baru khusus untuk usahamu",
            `Sampai ${TERMS.customPages} halaman`,
            `${TERMS.customRevisions} kali revisi sebelum tayang`,
            "Tombol pesan WhatsApp, nyaman di HP, siap ditemukan di Google",
          ],
          cta: "Mulai dari Sesi Blueprint",
          ctaMessage: "Halo Nanashi Software, saya tertarik dengan Website Custom. Boleh mulai dengan Sesi Blueprint?",
        },
      ],
    },
    {
      slug: "sistem",
      label: "Sistem & Aplikasi",
      titleA: "Untuk usaha yang mulai kewalahan,",
      titleB: "sistem yang bekerja bersamamu.",
      packages: [
        {
          slug: "sistem_web",
          name: "Sistem Web",
          forWho: "Untuk usaha yang mulai kewalahan mencatat pesanan, booking, atau stok secara manual.",
          price: `mulai ${rupiah(P.sistemWeb)}`,
          priceNote: "harga dan jadwal pasti ditulis di Sesi Blueprint",
          included: [
            "Pesanan, booking, stok, atau dashboard (halaman ringkasan usahamu)",
            "Nyaman dipakai di HP seperti aplikasi, tanpa perlu diunduh",
            "Dibuat sesuai cara kerja usahamu",
          ],
          cta: "Mulai dari Sesi Blueprint",
          ctaMessage: "Halo Nanashi Software, saya tertarik dengan Sistem Web. Boleh mulai dengan Sesi Blueprint?",
        },
        {
          slug: "aplikasi",
          name: "Aplikasi Mobile",
          forWho: "Untuk usaha yang memang perlu aplikasi di Play Store dan App Store.",
          price: `mulai ${rupiah(P.aplikasi)}`,
          priceNote: "Android dan iOS",
          included: [
            "Satu aplikasi untuk Android dan iOS",
            "Bisa dipakai tanpa internet, kamera, atau notifikasi, kalau usahamu butuh",
            "Kami bantu sampai terbit di Play Store dan App Store",
          ],
          note: "Kebanyakan usaha cukup dengan sistem web yang nyaman di HP. Kami sarankan itu dulu.",
          cta: "Mulai dari Sesi Blueprint",
          ctaMessage: "Halo Nanashi Software, saya tertarik dengan Aplikasi Mobile. Boleh mulai dengan Sesi Blueprint?",
        },
      ],
    },
    {
      slug: "otomasi",
      label: "Otomasi",
      titleA: "Pekerjaan berulang,",
      titleB: "biar jalan sendiri.",
      packages: [
        {
          slug: "otomasi_alur",
          name: "Otomasi Satu Alur",
          forWho: "Untuk satu pekerjaan berulang yang ingin kamu lepas.",
          price: `mulai ${rupiah(P.otomasi)}`,
          priceNote: "harga pasti kami tulis sebelum mulai",
          included: [
            "Satu alur kerja, misalnya pesanan dari WhatsApp atau Google Form masuk ke Google Sheets, lalu kamu dapat notifikasi",
            "Diuji dengan datamu sendiri",
            "Kami ajari cara memakainya",
          ],
          cta: "Ceritakan pekerjaannya",
          ctaMessage: "Halo Nanashi Software, ada satu pekerjaan berulang di usaha saya yang ingin saya otomasi. Boleh saya ceritakan?",
        },
        {
          slug: "asisten_wa",
          name: "Asisten WhatsApp",
          forWho: "Untuk usaha yang kewalahan menjawab pertanyaan dan pesanan yang sama di WhatsApp.",
          price: `mulai ${rupiah(P.asistenWa)}`,
          priceNote: `+ ${rupiah(P.asistenWaMonth)}/bulan`,
          included: [
            "Menjawab pertanyaan yang sering ditanyakan",
            "Mencatat pesanan",
            "Meneruskan ke kamu kalau pelanggan perlu dibalas langsung",
          ],
          note: "Biaya pesan WhatsApp dari Meta kamu bayar langsung ke Meta.",
          cta: "Mulai dari Sesi Blueprint",
          ctaMessage: "Halo Nanashi Software, saya tertarik dengan Asisten WhatsApp. Boleh mulai dengan Sesi Blueprint?",
        },
      ],
    },
  ],
  offer: {
    label: "Promo peluncuran",
    line: offerLineId,
    link: "Lihat syaratnya",
    faqQ: "Ada promo?",
    faqA: `Ada. ${LAUNCH_OFFER.places} klien pertama mendapat Website Siap Pakai seharga ${rupiah(LAUNCH_OFFER.price)}, dengan izin kami menampilkan website-nya di halaman Karya. Promo selesai setelah ${LAUNCH_OFFER.places} klien.`,
  },
  blueprint: {
    label: "Sesi Blueprint",
    titleA: `${rupiah(P.blueprint)},`,
    titleB: "rencana tertulis sebelum mulai.",
    points: ["Apa saja yang dibuat", "Harga pasti", "Jadwal"],
    body: `Dipotong dari harga proyek kalau kamu lanjut dalam ${TERMS.blueprintCreditDays} hari. Setiap pekerjaan custom dimulai dari sini, jadi kita sepakat dulu sebelum ada yang dibuat.`,
    cta: "Pesan Sesi Blueprint",
    ctaMessage: "Halo Nanashi Software, saya mau pesan Sesi Blueprint untuk kebutuhan usaha saya.",
  },
  alwaysLabel: "Selalu termasuk",
  alwaysTitle: "Di paket mana pun, kamu selalu dapat:",
  always: [
    "Tombol pesan WhatsApp",
    "Tampilan yang nyaman di HP",
    "Dasar-dasar agar ditemukan di Google",
    "Kami yang mengurus semua urusan teknis",
    "Harga dan jadwal tertulis sebelum mulai",
    "Kode jadi milikmu setelah lunas",
  ],
  extrasLabel: "Biaya rutin",
  extrasTitleA: "Biaya rutin",
  extrasTitleB: "yang perlu kamu tahu.",
  extrasIntro: "Supaya tidak ada kejutan, ini biaya yang berjalan setelah website atau sistemmu tayang.",
  extrasCols: { item: "Yang dibayar", price: "Biaya" },
  extras: [
    {
      name: "Perpanjangan Website Siap Pakai",
      explain: "Domain, hosting, SSL (gembok keamanan), dan 1 perubahan isi kecil per bulan lewat WhatsApp.",
      price: `${rupiah(P.siapPakaiRenewalYear)} per tahun, mulai tahun kedua`,
    },
    {
      name: "Perawatan pekerjaan custom",
      explain: "Perbaikan kalau ada yang rusak, pembaruan keamanan, dan perubahan kecil.",
      price: `${careId} dari harga pembuatan per tahun`,
    },
    {
      name: "Asisten WhatsApp",
      explain: "Server, pemantauan, dan penyesuaian jawaban.",
      price: `${rupiah(P.asistenWaMonth)} per bulan`,
    },
  ],
  extrasNote:
    "Biaya pihak ketiga, seperti biaya pesan WhatsApp dari Meta atau akun developer Google Play dan App Store, kamu bayar langsung ke penyedianya.",
  faqLabel: "Pertanyaan",
  faqTitleA: "Soal pembayaran",
  faqTitleB: "dan revisi.",
  faq: [
    {
      q: "Bagaimana cara bayarnya?",
      a: `DP 50% di awal, 50% sebelum website atau sistemmu tayang. Untuk proyek Rp${TERMS.milestoneFrom / 1_000_000} juta ke atas: 40%, 30%, dan 30% sesuai tahapan yang disepakati. Bisa transfer bank atau QRIS.`,
    },
    {
      q: "Berapa kali aku bisa minta revisi?",
      a: `Website Custom termasuk ${TERMS.customRevisions} kali revisi sebelum tayang. Revisi setelah itu kami beri harganya dulu sebelum dikerjakan.`,
    },
    {
      q: "Siapa pemilik kodenya?",
      a: "Kamu, setelah pembayaran lunas.",
    },
  ],
};

const en: PricingCopy = {
  meta: {
    title: "Website, System and Automation Pricing | Nanashi Software",
    description: `Ready-made website ${rupiah(P.siapPakai)}, custom websites, web systems, apps and automation. Every price is written down; custom work starts with a Blueprint Session.`,
  },
  navLabel: "Pricing",
  draftBanner: "Draft: this page is not on the public site yet. Set PRICING_PAGE.ready to true in content/site/pricing.ts to publish it.",
  titleA: "Clear prices,",
  titleB: "before you start.",
  intro:
    "Every price is written here. Custom work always starts with a Blueprint Session, so you know the exact price before we start building.",
  priceLabel: "Price",
  turnaroundLabel: "Turnaround",
  includedLabel: "Included",
  groups: [
    {
      slug: "website",
      label: "Websites",
      titleA: "Get found by customers,",
      titleB: "with a website of your own.",
      packages: [
        {
          slug: "siap_pakai",
          name: "Ready-made Website",
          forWho: "For businesses that want to go online quickly with a finished design.",
          price: rupiah(P.siapPakai),
          priceNote: `one-off, then ${rupiah(P.siapPakaiRenewalYear)}/year from the second year`,
          turnaround: `${TERMS.siapPakaiDays} working days once we have all your details`,
          tag: "Fastest",
          featured: true,
          included: [
            "One template of your choice",
            "Filled in with your business name, logo, photos, menu or services, and prices",
            "A WhatsApp order button with the message already written",
            "Opening hours, address and a location map",
            "Ready to be found on Google",
            "A .com domain and hosting for the first year",
          ],
          cta: "Order a Ready-made Website",
          ctaMessage: "Hello Nanashi Software, I would like to order a Ready-made Website. Could you explain the steps?",
        },
        {
          slug: "custom",
          name: "Custom Website",
          forWho: "For businesses with their own idea who want a design made from scratch.",
          price: `from ${rupiah(P.custom)}`,
          priceNote: "exact price and schedule written in the Blueprint Session",
          included: [
            "A new design made just for your business",
            `Up to ${TERMS.customPages} pages`,
            `${TERMS.customRevisions} rounds of changes before launch`,
            "WhatsApp order button, easy on phones, ready for Google",
          ],
          cta: "Start with a Blueprint Session",
          ctaMessage: "Hello Nanashi Software, I am interested in a Custom Website. Can we start with a Blueprint Session?",
        },
      ],
    },
    {
      slug: "sistem",
      label: "Systems & Apps",
      titleA: "When the business gets too busy,",
      titleB: "a system that works with you.",
      packages: [
        {
          slug: "sistem_web",
          name: "Web System",
          forWho: "For businesses struggling to track orders, bookings or stock by hand.",
          price: `from ${rupiah(P.sistemWeb)}`,
          priceNote: "exact price and schedule written in the Blueprint Session",
          included: [
            "Orders, bookings, stock or a dashboard (a summary page for your business)",
            "Works on phones like an app, nothing to download",
            "Built around how your business works",
          ],
          cta: "Start with a Blueprint Session",
          ctaMessage: "Hello Nanashi Software, I am interested in a Web System. Can we start with a Blueprint Session?",
        },
        {
          slug: "aplikasi",
          name: "Mobile App",
          forWho: "For businesses that truly need an app on the Play Store and App Store.",
          price: `from ${rupiah(P.aplikasi)}`,
          priceNote: "Android and iOS",
          included: [
            "One app for Android and iOS",
            "Offline use, camera or notifications, if your business needs them",
            "We help until it is published on the Play Store and App Store",
          ],
          note: "Most businesses do fine with a web system that works well on phones. We suggest that first.",
          cta: "Start with a Blueprint Session",
          ctaMessage: "Hello Nanashi Software, I am interested in a Mobile App. Can we start with a Blueprint Session?",
        },
      ],
    },
    {
      slug: "otomasi",
      label: "Automation",
      titleA: "Repetitive work,",
      titleB: "running by itself.",
      packages: [
        {
          slug: "otomasi_alur",
          name: "One-Workflow Automation",
          forWho: "For one repetitive task you want off your plate.",
          price: `from ${rupiah(P.otomasi)}`,
          priceNote: "exact price written before we start",
          included: [
            "One workflow, for example orders from WhatsApp or Google Forms going into Google Sheets, then a notification to you",
            "Tested with your own data",
            "We show you how to use it",
          ],
          cta: "Tell us about the task",
          ctaMessage: "Hello Nanashi Software, there is a repetitive task in my business I would like to automate. Can I tell you about it?",
        },
        {
          slug: "asisten_wa",
          name: "WhatsApp Assistant",
          forWho: "For businesses swamped by the same questions and orders on WhatsApp.",
          price: `from ${rupiah(P.asistenWa)}`,
          priceNote: `+ ${rupiah(P.asistenWaMonth)}/month`,
          included: [
            "Answers frequently asked questions",
            "Takes down orders",
            "Hands the chat to you when a customer needs a personal reply",
          ],
          note: "You pay Meta's WhatsApp message fees directly to Meta.",
          cta: "Start with a Blueprint Session",
          ctaMessage: "Hello Nanashi Software, I am interested in a WhatsApp Assistant. Can we start with a Blueprint Session?",
        },
      ],
    },
  ],
  offer: {
    label: "Launch offer",
    line: offerLineEn,
    link: "See the terms",
    faqQ: "Is there an offer?",
    faqA: `Yes. Our first ${LAUNCH_OFFER.places} clients get a Ready-made Website for ${rupiah(LAUNCH_OFFER.price)}, if we may show their website on our Work page. The offer ends after ${LAUNCH_OFFER.places} clients.`,
  },
  blueprint: {
    label: "Blueprint Session",
    titleA: `${rupiah(P.blueprint)},`,
    titleB: "a written plan before we start.",
    points: ["What gets built", "The exact price", "The schedule"],
    body: `Deducted from the project price if you go ahead within ${TERMS.blueprintCreditDays} days. Every custom job starts here, so we agree first before anything is built.`,
    cta: "Book a Blueprint Session",
    ctaMessage: "Hello Nanashi Software, I would like to book a Blueprint Session for my business.",
  },
  alwaysLabel: "Always included",
  alwaysTitle: "Whichever package you pick, you always get:",
  always: [
    "A WhatsApp order button",
    "A site that is easy to use on a phone",
    "The basics for being found on Google",
    "We handle everything technical",
    "Price and schedule in writing before we start",
    "The code is yours once paid in full",
  ],
  extrasLabel: "Ongoing costs",
  extrasTitleA: "Ongoing costs",
  extrasTitleB: "you should know about.",
  extrasIntro: "So there are no surprises, these are the costs that continue after your website or system goes live.",
  extrasCols: { item: "What you pay for", price: "Cost" },
  extras: [
    {
      name: "Ready-made Website renewal",
      explain: "Domain, hosting, SSL (the security padlock) and 1 small content change a month via WhatsApp.",
      price: `${rupiah(P.siapPakaiRenewalYear)} per year, from the second year`,
    },
    {
      name: "Care for custom work",
      explain: "Fixes if something breaks, security updates and small changes.",
      price: `${TERMS.careRate * 100}% of the build price per year`,
    },
    {
      name: "WhatsApp Assistant",
      explain: "Server, monitoring and tuning the answers.",
      price: `${rupiah(P.asistenWaMonth)} per month`,
    },
  ],
  extrasNote:
    "Third-party fees, such as Meta's WhatsApp message fees or Google Play and App Store developer accounts, you pay directly to the provider.",
  faqLabel: "Questions",
  faqTitleA: "About payment",
  faqTitleB: "and revisions.",
  faq: [
    {
      q: "How do I pay?",
      a: `50% up front, 50% before your website or system goes live. For projects of Rp${TERMS.milestoneFrom / 1_000_000} million and up: 40%, 30% and 30% at agreed milestones. Bank transfer or QRIS.`,
    },
    {
      q: "How many rounds of changes can I ask for?",
      a: `A Custom Website includes ${TERMS.customRevisions} rounds of changes before launch. After that, we quote the price before doing the work.`,
    },
    {
      q: "Who owns the code?",
      a: "You do, once the payment is complete.",
    },
  ],
};

export const PRICING: Record<Locale, PricingCopy> = { id, en };

// Cheap insurance: a published page must never show a placeholder. Fails the build, not the visitor.
if (PRICING_PAGE.ready && JSON.stringify(PRICING).includes("[ISI")) {
  throw new Error("content/site/pricing.ts: PRICING_PAGE.ready is true but an [ISI] placeholder is left.");
}
