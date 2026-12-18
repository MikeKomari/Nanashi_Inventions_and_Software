// All Indonesian copy for the Nanashi Software site. Voice: "kamu", warm, polite, no jargon.
// Any unavoidable technical word is explained in brackets. English (en.ts) mirrors this shape.
import { TEMPLATES, templateCountWord, templateKinds } from "@/templates/registry";
import { PRICES, TERMS, rupiah } from "./prices";

export type FaqItem = {
  q: string;
  a: string;
  /** Answer waits on a parked business decision. */
  todo?: string;
  /** Replaces `a` once prices are public (PRICES_VISIBLE in content/site/pricing.ts). */
  priced?: string;
};

/** Where a service card links to: a page, or the planning section further down the home page. */
export type ServiceLink = "templates" | "automation" | "plan";
/** A second, small link on a service card: the order dashboard demo or the Otomasi "Coba sendiri" demos. */
export type ServiceDemo = "system" | "automation";

export const id = {
  locale: "id" as "id" | "en",
  meta: {
    homeTitle: "Jasa Pembuatan Website dan Otomasi untuk UMKM | Nanashi Software",
    homeDescription:
      "Jasa pembuatan website, sistem pesanan, dan otomasi untuk UMKM dan usaha di Indonesia. Mulai dari template siap pakai, atau dari rencana tertulis untuk kebutuhan khusus.",
    templatesTitle: "Template Website untuk UMKM dan Usaha | Nanashi Software",
    templatesDescription:
      `${templateCountWord("id")} template website untuk ${templateKinds("id")}. Coba demonya, pesan lewat WhatsApp.`,
    aboutTitle: "Tentang Nanashi Software",
    aboutDescription:
      "Nanashi Software membuat website, sistem pesanan, dan otomasi untuk usaha di Indonesia. Bagian dari Nanashi, didirikan oleh Michael Kimeison.",
  },
  nav: {
    home: "Beranda",
    templates: "Template",
    about: "Tentang",
    switchLabel: "EN",
    switchAria: "Read this page in English",
    skip: "Langsung ke isi",
    primary: "Utama",
    homeAria: "Nanashi Software, beranda",
  },
  hero: {
    titleA: "Alat digital",
    titleB: "untuk usahamu.",
    lead: "Website, sistem pesanan, dan otomasi, dengan harga yang jelas sebelum mulai.",
    cta: "Chat lewat WhatsApp",
    ctaMessage: "Halo Nanashi Software, saya mau tanya soal website untuk usaha saya.",
    secondary: "Lihat template",
    /** Replaces "Lihat template" once the pricing page is ready (PRICING_PAGE.ready). */
    secondaryPricing: "Lihat harga",
    illustration: "Ilustrasi garis sebuah jalan dengan lima toko: kafe, warung, toko roti, toko kecil, dan barbershop.",
  },
  services: {
    tryDemo: "Coba demonya",
    label: "Layanan",
    titleA: "Pilih dari hasil yang kamu mau,",
    titleB: "bukan dari istilah teknisnya.",
    items: [
      {
        title: "Ditemukan pelanggan",
        body: "Website yang muncul di Google, lengkap dengan menu, harga, jam buka, dan lokasi usahamu.",
        link: "Lihat template",
        to: "templates",
      },
      {
        title: "Terima pesanan",
        body: "Sistem pesanan, booking, stok, atau dashboard (ringkasan usahamu) yang nyaman dipakai di HP, plus aplikasi kalau memang perlu.",
        link: "Lihat caranya",
        to: "plan",
        demo: "system",
      },
      {
        title: "Kerja jalan sendiri",
        body: "Otomasi dan asisten WhatsApp yang mengerjakan tugas berulang, seperti mencatat pesanan dan menjawab pertanyaan yang sama.",
        link: "Lihat otomasi",
        to: "automation",
        demo: "automation",
      },
    ] satisfies { title: string; body: string; link: string; to: ServiceLink; demo?: ServiceDemo }[] as { title: string; body: string; link: string; to: ServiceLink; demo?: ServiceDemo }[],
  },
  why: {
    label: "Kenapa website",
    titleA: "Instagram untuk cerita harian.",
    titleB: "Website untuk hal yang harus selalu benar.",
    points: [
      {
        title: "Ditemukan di Google",
        body: "Orang yang mencari usaha sepertimu bisa menemukannya, walau belum mengikuti akunmu.",
      },
      {
        title: "Info selalu yang terbaru",
        body: "Menu, harga, dan jam buka ada di satu halaman yang selalu benar.",
      },
      {
        title: "Terlihat lebih terpercaya",
        body: "Alamat website sendiri membuat usahamu terlihat serius.",
      },
    ],
  },
  templates: {
    label: "Template",
    titleA: "Pilih tampilan",
    titleB: "yang cocok dengan usahamu.",
    intro: "Setiap template punya desainnya sendiri. Lihat demonya dulu, lalu pesan lewat WhatsApp kalau sudah cocok.",
    live: "Demo tersedia",
    soon: "Segera hadir",
    viewDemo: "Lihat demo",
    order: "Pesan via WhatsApp",
    ask: "Tanya template ini",
    previewPending: "Pratinjau menyusul",
    previewAlt: (name: string) => `Tampilan halaman demo template ${name}`,
    seeAll: `Lihat semua ${TEMPLATES.length} template`,
    seeAllBody: "Ada juga untuk restoran, bakery, toko, properti, kelas, dan profil pribadi.",
    jumpTo: "Lompat ke",
    customTitle: "Butuh desain sendiri?",
    customBody: "Kita mulai dari rencana tertulis, lalu kami buat dari awal untuk usahamu.",
    customLink: "Lihat caranya",
    orderMessage: (name: string) => `Halo Nanashi Software, saya tertarik dengan template ${name}.`,
    askMessage: (name: string) =>
      `Halo Nanashi Software, saya tertarik dengan template ${name}. Tolong kabari saya kalau sudah siap, ya.`,
  },
  templatePage: {
    titleA: `${templateCountWord("id")} template,`,
    titleB: "satu untuk setiap jenis usaha.",
    intro:
      "Buka demonya dan coba seperti pelangganmu nanti. Isi, warna, dan foto bisa disesuaikan dengan usahamu.",
  },
  about: {
    label: "Tentang",
    titleA: "Kami membuat alat digital",
    titleB: "untuk usaha di Indonesia.",
    intro:
      "Nanashi Software membantu usaha di Indonesia ditemukan pelanggan, menerima pesanan, dan membuat pekerjaan berulang jalan sendiri: lewat website, sistem pesanan, dan otomasi.",
    valuesLabel: "Cara kami bekerja",
    valuesTitleA: "Sederhana untukmu,",
    valuesTitleB: "rapi di balik layar.",
    values: [
      {
        title: "Bahasa yang mudah",
        body: "Kami menjelaskan semuanya tanpa istilah teknis. Kalau terpaksa ada, kami jelaskan artinya.",
      },
      {
        title: "Cepat dibuka di HP",
        body: "Template kami dibuat untuk layar HP lebih dulu dan dibuat ringan, supaya tetap cepat dibuka walau sinyal sedang lemah.",
      },
      {
        title: "Semua lewat WhatsApp",
        body: "Tanya, pesan, kirim info usaha, minta perubahan: cukup lewat WhatsApp. Tidak perlu akun atau aplikasi baru.",
      },
    ],
    peopleLabel: "Di balik Nanashi Software",
    partOfTitle: "Bagian dari Nanashi.",
    partOfBody:
      "Nanashi Software adalah bagian dari Nanashi, lab produk independen yang juga membuat produk digital seperti CHROMIQ dan LEXI. Pelajaran dari produk-produk itu ikut kami bawa ke setiap website.",
    partOfLink: "Lihat Nanashi Inventions",
    founderRole: "Founder",
    founderBody: "Mendirikan Nanashi dan mengerjakan sendiri setiap proyek Nanashi Software.",
    founderLink: "Kenali Michael",
  },
  steps: {
    label: "Cara kerja",
    titleA: "Tiga langkah,",
    titleB: "tanpa urusan teknis.",
    items: [
      { title: "Pilih template", body: "Lihat demonya dan pilih yang paling cocok dengan usahamu." },
      {
        title: "Kirim info usahamu",
        body: "Lewat WhatsApp: nama usaha, logo, foto, menu dan harga, jam buka, serta alamat.",
      },
      {
        title: "Website-mu tayang",
        body: "Kami pasang semuanya. Website-mu online (bisa dibuka siapa saja) dan siap dibagikan ke pelanggan.",
      },
    ],
  },
  /** Replaces the old "Desain khusus" teaser: every custom job starts with a written plan (Sesi Blueprint).
   *  No fee or monthly cap is shown yet: those numbers are on hold (Dec 2026). */
  plan: {
    label: "Sesi Blueprint",
    titleA: "Butuh lebih dari template?",
    titleB: "Kita mulai dari rencana.",
    body: "Untuk website custom, sistem pesanan, aplikasi, atau asisten WhatsApp, kita mulai dengan Sesi Blueprint: rencana tertulis berisi apa yang dibuat, harganya, dan jadwalnya. Kamu tahu semuanya sebelum pekerjaan dimulai.",
    solo: "Nanashi Software dikerjakan langsung oleh pendirinya, jadi jumlah proyek custom setiap bulan dibatasi.",
    cta: "Ceritakan kebutuhanmu",
    ctaMessage: "Halo Nanashi Software, saya mau mulai dengan Sesi Blueprint untuk kebutuhan usaha saya.",
  },
  faq: {
    label: "Pertanyaan",
    titleA: "Yang sering ditanyakan",
    titleB: "sebelum mulai.",
    items: [
      {
        q: "Berapa biayanya?",
        a: "Daftar harga sedang kami siapkan. Untuk sekarang, tanyakan langsung lewat WhatsApp dan kami jelaskan biayanya untuk usahamu.",
        todo: "Pricing is parked (BP-04). Founder to confirm the answer.",
        priced: `Website Siap Pakai ${rupiah(PRICES.siapPakai)}, sudah termasuk domain .com (alamat website kamu) dan hosting (tempat website disimpan) untuk tahun pertama. Website custom mulai ${rupiah(PRICES.custom)}, sistem web mulai ${rupiah(PRICES.sistemWeb)}, dan otomasi mulai ${rupiah(PRICES.otomasi)}. Pekerjaan custom selalu dimulai dengan Sesi Blueprint ${rupiah(PRICES.blueprint)}. Semua harga ada di halaman Harga.`,
      },
      {
        q: "Berapa lama sampai website-ku jadi?",
        a: "Tergantung template dan kelengkapan info usahamu. Tanyakan lewat WhatsApp, dan kami beri perkiraan setelah melihat kebutuhanmu.",
        todo: "No turnaround time decided. Founder to confirm.",
        priced: `Website Siap Pakai tayang dalam ${TERMS.siapPakaiDays} hari kerja setelah semua info usahamu lengkap. Untuk pekerjaan custom, jadwal pastinya ditulis di Sesi Blueprint.`,
      },
      {
        q: "Apa saja yang perlu aku siapkan?",
        a: "Nama usaha, logo (kalau ada), beberapa foto, menu dan harga, jam buka, alamat, dan nomor WhatsApp untuk pesanan.",
      },
      {
        q: "Aku tidak paham teknologi. Apa tetap bisa?",
        a: "Bisa. Kamu cukup mengirim info usahamu lewat WhatsApp. Urusan teknisnya kami yang kerjakan.",
      },
      {
        q: "Apakah sudah termasuk domain dan hosting?",
        a: "Domain (alamat website kamu) dan hosting (tempat website disimpan) sedang kami rapikan bersama daftar harga. Tanyakan lewat WhatsApp untuk kondisi saat ini.",
        todo: "Hosting and domain terms are parked (BP-04). Founder to confirm.",
        priced: `Sudah, untuk Website Siap Pakai. Tahun pertama sudah termasuk domain .com dan hosting. Mulai tahun kedua biayanya ${rupiah(PRICES.siapPakaiRenewalYear)} per tahun, sudah termasuk domain, hosting, SSL (gembok keamanan), dan 1 perubahan isi kecil per bulan.`,
      },
      {
        q: "Bisakah menu atau harga diubah nanti?",
        a: "Bisa. Kirim perubahannya lewat WhatsApp dan kami perbarui untukmu.",
        todo: "How clients update content is parked (BP-05). Founder to confirm.",
      },
      {
        q: "Pelanggan bisa pesan lewat website?",
        a: "Bisa, lewat tombol WhatsApp. Pesanan masuk ke WhatsApp-mu dengan pesan yang sudah terisi. Pembayaran online belum tersedia.",
      },
    ] satisfies FaqItem[] as FaqItem[],
  },
  band: {
    titleA: "Mulai dari satu pesan.",
    titleB: "Kami bantu sampai website-mu tayang.",
    cta: "Chat lewat WhatsApp",
    ctaMessage: "Halo Nanashi Software, saya mau mulai bikin website untuk usaha saya.",
    emailLead: "Lebih suka email?",
  },
  demo: {
    /** Slim Nanashi bar on top of every template demo. */
    bar: (name: string) => `Ini demo template ${name}`,
    cta: "Pesan template ini",
    home: "Nanashi Software",
    /** Small credit in the template's footer. */
    credit: "Dibuat oleh Nanashi Software",
    titleSuffix: (name: string) => `Demo template ${name}`,
  },
  footer: {
    tagline: "Alat digital untuk usaha di Indonesia: website, sistem, dan otomasi.",
    partOf: "Bagian dari Nanashi. Didirikan oleh",
    pages: "Halaman",
    contact: "Kontak",
    inventions: "Nanashi Inventions",
    copyright: "© 2026 Nanashi Software",
  },
};

export type SiteCopy = typeof id;
