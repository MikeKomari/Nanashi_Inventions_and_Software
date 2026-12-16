// The templates, in the order they appear on the site (01–09).
// A template goes live by setting status "live" and pointing demo at a content file in content/demo/.
// Each live demo has its own route folder app/(demo)/template/<slug>/ (see templates/shared/demo.tsx).

export type Locale = "id" | "en";

export type TemplateGroup = "food" | "shops" | "business";

/** The Template page's headings, in order. */
export const TEMPLATE_GROUPS: { id: TemplateGroup; anchor: string; title: Record<Locale, string> }[] = [
  { id: "food", anchor: "makanan", title: { id: "Makanan & minuman", en: "Food & drink" } },
  { id: "shops", anchor: "toko-jasa", title: { id: "Toko & jasa", en: "Shops & services" } },
  { id: "business", anchor: "usaha", title: { id: "Usaha & profesional", en: "Companies & professionals" } },
];

export type TemplateEntry = {
  number: string;
  slug: string;
  status: "live" | "soon";
  /** Which heading it sits under on the Template page (see TEMPLATE_GROUPS). */
  group: TemplateGroup;
  /** Shown on the home page (three of them), the rest only on the Template page. */
  featured?: boolean;
  /** Plain business types for meta descriptions, e.g. "kafe". */
  kinds: Record<Locale, string>;
  /** Lucide icon name shown on the soft placeholder. */
  icon: "Coffee" | "UtensilsCrossed" | "Croissant" | "Store" | "Scissors" | "UserRound" | "Wrench" | "House" | "Palette";
  /** Name used in the WhatsApp message, e.g. "Kafe". */
  waName: Record<Locale, string>;
  title: Record<Locale, string>;
  blurb: Record<Locale, string>;
  demo?: {
    /** File name in content/demo/ without ".json", e.g. "kopi-elysia". */
    content: string;
    /** Screenshot in public/ for the template card (made by `npm run screens`). */
    screenshot?: string;
  };
};

export const TEMPLATES: TemplateEntry[] = [
  {
    number: "01",
    slug: "kafe",
    group: "food",
    featured: true,
    kinds: { id: "kafe", en: "cafés" },
    status: "live",
    icon: "Coffee",
    waName: { id: "Kafe", en: "Café" },
    title: { id: "Kafe & coffee shop", en: "Café & coffee shop" },
    blurb: {
      id: "Menu dan harga, foto suasana, ulasan, lokasi, dan tombol pesan lewat WhatsApp.",
      en: "Menu and prices, atmosphere photos, reviews, location and a WhatsApp order button.",
    },
    demo: { content: "kopi-elysia", screenshot: "/screens/kafe.webp" },
  },
  {
    number: "02",
    slug: "warung",
    group: "food",
    kinds: { id: "restoran", en: "restaurants" },
    status: "live",
    icon: "UtensilsCrossed",
    waName: { id: "Restoran & Warung", en: "Restaurant & Warung" },
    title: { id: "Restoran & warung", en: "Restaurant & warung" },
    blurb: {
      id: "Menu per kategori, paket hemat, dan menu hari ini. Pelanggan isi keranjang, lalu pesanan dan totalnya terkirim ke WhatsApp.",
      en: "Menu by category, value packages and a daily special. Customers fill a cart, then the order and total go to WhatsApp.",
    },
    demo: { content: "warung-mbok-mirah", screenshot: "/screens/warung.webp" },
  },
  {
    number: "03",
    slug: "bakery",
    group: "food",
    kinds: { id: "bakery", en: "bakeries" },
    status: "live",
    icon: "Croissant",
    waName: { id: "Bakery & Katering", en: "Bakery & Catering" },
    title: { id: "Bakery, dessert & katering", en: "Bakery, dessert & catering" },
    blurb: {
      id: "Pre-order kue dan katering: ukuran dan harga, minimal pax, tanggal paling cepat sesuai lama pembuatan, lalu kirim lewat WhatsApp.",
      en: "Pre-orders for cakes and catering: sizes and prices, minimum pax, the earliest date from each item's notice, then send on WhatsApp.",
    },
    demo: { content: "dapur-ranum", screenshot: "/screens/bakery.webp" },
  },
  {
    number: "04",
    slug: "toko",
    group: "shops",
    kinds: { id: "toko UMKM", en: "small shops" },
    status: "live",
    icon: "Store",
    waName: { id: "Toko UMKM", en: "UMKM Shop" },
    title: { id: "Toko UMKM", en: "Small business shop" },
    blurb: {
      id: "Etalase produk dengan harga, cerita usaha, ulasan, cara pesan, dan tombol pesan per produk lewat WhatsApp.",
      en: "A product showcase with prices, your story, reviews, how to order and a WhatsApp button per product.",
    },
    demo: { content: "kriuk-kiana", screenshot: "/screens/toko.webp" },
  },
  {
    number: "05",
    slug: "jasa",
    group: "shops",
    featured: true,
    kinds: { id: "salon", en: "salons" },
    status: "live",
    icon: "Scissors",
    waName: { id: "Jasa", en: "Services" },
    title: { id: "Jasa: barbershop, salon, laundry", en: "Services: barbershop, salon, laundry" },
    blurb: {
      id: "Daftar layanan dan harga, lalu booking lewat WhatsApp: pilih layanan, hari, dan jam dari jam buka.",
      en: "Services and prices, then booking on WhatsApp: pick a service, a day and a time from your opening hours.",
    },
    demo: { content: "cukur-cakra", screenshot: "/screens/jasa.webp" },
  },
  {
    number: "06",
    slug: "profil",
    group: "business",
    kinds: { id: "profil pribadi", en: "personal profiles" },
    status: "live",
    icon: "UserRound",
    waName: { id: "Profil Pribadi", en: "Personal Profile" },
    title: { id: "Profil pribadi & portofolio", en: "Personal profile & portfolio" },
    blurb: {
      id: "Wajah kamu sebagai pembuka, lalu bagian yang kamu pilih: layanan, pengalaman, panggung, liputan, atau karya.",
      en: "Your face up front, then only the sections you need: services, experience, speaking, press or work.",
    },
    demo: { content: "kyouka-bella", screenshot: "/screens/profil.webp" },
  },
  {
    number: "07",
    slug: "usaha",
    group: "business",
    featured: true,
    kinds: { id: "kontraktor", en: "contractors" },
    status: "live",
    icon: "Wrench",
    waName: { id: "Usaha & Jasa Profesional", en: "Company & Professional Services" },
    title: { id: "Usaha & jasa profesional", en: "Company & professional services" },
    blurb: {
      id: "Untuk kontraktor, konsultan, percetakan, atau bengkel: layanan, proyek, cara kerja, dan form minta penawaran lewat WhatsApp.",
      en: "For contractors, consultants, printers or workshops: services, projects, how you work and a quote request on WhatsApp.",
    },
    demo: { content: "griya-rangka", screenshot: "/screens/usaha.webp" },
  },
  {
    number: "08",
    slug: "properti",
    group: "business",
    kinds: { id: "agen properti", en: "property agents" },
    status: "live",
    icon: "House",
    waName: { id: "Properti", en: "Property" },
    title: { id: "Properti: agen, kos, kontrakan", en: "Property: agents, rooms, rentals" },
    blurb: {
      id: "Listing rumah dijual dan disewa dengan saringan area dan harga, halaman sendiri untuk tiap listing, dan tombol tanya lewat WhatsApp.",
      en: "Homes for sale and rent with area and price filters, a page for every listing and an ask button on WhatsApp.",
    },
    demo: { content: "arunika-hunian", screenshot: "/screens/properti.webp" },
  },
  {
    number: "09",
    slug: "kelas",
    group: "shops",
    kinds: { id: "kursus", en: "courses" },
    status: "live",
    icon: "Palette",
    waName: { id: "Kelas & Kursus", en: "Classes & Courses" },
    title: { id: "Kelas, kursus & studio", en: "Classes, courses & studios" },
    blurb: {
      id: "Jadwal mingguan, kelas dan paket, pengajar, lalu daftar lewat WhatsApp. Ketuk satu jadwal untuk langsung mengisi formulirnya.",
      en: "A weekly schedule, classes and packages, teachers, then sign up on WhatsApp. Tap a slot to fill in the form.",
    },
    demo: { content: "sanggar-lentera", screenshot: "/screens/kelas.webp" },
  },
];

const WORDS: Record<Locale, string[]> = {
  id: ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas", "Dua belas"],
  en: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"],
};

/** "Sembilan" / "Nine": the number of templates as a word, so the copy never goes stale. */
export const templateCountWord = (locale: Locale) => WORDS[locale][TEMPLATES.length] ?? String(TEMPLATES.length);

/** "kafe, restoran, … dan kursus" / "cafés, restaurants, … and courses", in registry order. */
export function templateKinds(locale: Locale): string {
  const k = TEMPLATES.map((t) => t.kinds[locale]);
  return `${k.slice(0, -1).join(", ")} ${locale === "id" ? "dan" : "and"} ${k.at(-1)}`;
}
