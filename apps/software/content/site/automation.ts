// Copy for the automation (otomasi) service page: scripts and small tools that take over repetitive
// computer work for small businesses and professionals. Same voice as id.ts: "kamu", warm, no jargon.
import type { Locale } from "@/lib/i18n";
import { PRICES, rupiah } from "./prices";

export type AutomationIcon = "orders" | "chat" | "report" | "stock" | "files" | "connect" | "script";

type AutomationCopy = {
  meta: { title: string; description: string };
  /** Footer link and breadcrumb name. */
  nav: string;
  /** Share image tag. */
  ogEyebrow: string;
  serviceType: string;
  titleA: string;
  titleB: string;
  intro: string;
  examples: {
    label: string;
    titleA: string;
    titleB: string;
    intro: string;
    beforeLabel: string;
    afterLabel: string;
    /** "Coba demonya": opens the matching demo in "Coba sendiri", or the order dashboard demo. */
    tryLabel: string;
    items: { icon: AutomationIcon; title: string; before: string; after: string; demo?: string }[];
  };
  steps: { label: string; titleA: string; titleB: string; items: { title: string; body: string }[] };
  notes: {
    label: string;
    titleA: string;
    titleB: string;
    /** `priced` replaces `body` once prices are public (PRICES_VISIBLE in content/site/pricing.ts). */
    items: { title: string; body: string; priced?: string }[];
  };
  cta: { label: string; titleA: string; titleB: string; body: string; button: string; message: string };
  tryIt: TryItCopy;
};

/** One demo card in "Coba sendiri". `anchor` is the id that "Coba demonya" links jump to. */
export type TryDemoCopy = {
  anchor: string;
  title: string;
  before: string;
  /** What the real version does, shown under the open demo. */
  real: string;
  /** WhatsApp message for the card's call to action. */
  message: string;
  /** Price line, shown only when PRICES_VISIBLE. */
  priced: string;
};

export type OrdersUi = {
  formTitle: string;
  name: string;
  namePlaceholder: string;
  nameMissing: string;
  product: string;
  qty: string;
  submit: string;
  samples: string;
  sampleNames: string[];
  clear: string;
  sheetName: string;
  columns: [string, string, string, string, string, string];
  statusNew: string;
  empty: string;
  total: string;
  notifyFrom: string;
  notifyApp: string;
};

export type ChatUi = {
  status: string;
  placeholder: string;
  send: string;
  typing: string;
  tryAsking: string;
  examples: string[];
  /** Only on the English page: the café answers in Indonesian. */
  langNote?: string;
};

export type ReportUi = {
  build: string;
  tryOwn: string;
  sample: string;
  download: string;
  columns: string;
  privacy: string;
  /** "{from}" and "{to}" are dates. */
  title: string;
  ownFile: string;
  total: string;
  /** "{n}" items sold. */
  items: string;
  /** "{pct}" against the week before. */
  up: string;
  down: string;
  same: string;
  top: string;
  sold: string;
  busiest: string;
  chart: string;
  errors: { tooBig: string; notCsv: string; empty: string; missing: string; noRows: string; skipped: string; read: string };
};

export type TryItCopy = {
  label: string;
  titleA: string;
  titleB: string;
  intro: string;
  beforeLabel: string;
  open: string;
  close: string;
  ask: string;
  askButton: string;
  /** Next to the price line, only when PRICES_VISIBLE. */
  seePrices: string;
  /** A line under the cards pointing to the order dashboard demo. */
  system: { text: string; link: string };
  orders: TryDemoCopy & { ui: OrdersUi };
  chat: TryDemoCopy & { ui: ChatUi };
  report: TryDemoCopy & { ui: ReportUi };
};

const id: AutomationCopy = {
  meta: {
    title: "Jasa Otomasi dan Script untuk UMKM dan Kantor | Nanashi Software",
    description:
      "Pekerjaan komputer yang diulang tiap hari, seperti rekap pesanan, laporan penjualan, atau mengubah banyak file, bisa dikerjakan otomatis. Ceritakan pekerjaannya lewat WhatsApp.",
  },
  nav: "Otomasi",
  ogEyebrow: "Otomasi",
  serviceType: "Otomasi dan pembuatan script",
  titleA: "Pekerjaan berulang?",
  titleB: "Biar komputer yang mengerjakan.",
  intro:
    "Selain website, kami juga membuat otomasi (alat kecil yang menjalankan pekerjaan komputer secara otomatis) untuk usaha kecil dan pekerja kantoran. Pekerjaan yang biasanya makan waktu tiap hari bisa jalan sendiri, jadi kamu bisa fokus ke hal yang lebih penting.",
  examples: {
    label: "Contoh",
    titleA: "Contoh yang bisa kami bantu.",
    titleB: "Mungkin ada yang mirip pekerjaanmu.",
    intro: "Ini contoh pekerjaan yang sering kami temui. Kalau pekerjaanmu berbeda, tetap ceritakan saja. Banyak hal lain yang juga bisa dibuat.",
    beforeLabel: "Sebelum",
    afterLabel: "Sesudah",
    tryLabel: "Coba demonya",
    items: [
      {
        icon: "orders",
        demo: "#coba-pesanan",
        title: "Rekap pesanan ke spreadsheet",
        before: "Pesanan dari Google Form disalin satu per satu ke Excel setiap malam.",
        after: "Setiap pesanan baru langsung masuk ke spreadsheet (tabel seperti Excel), rapi dan tanpa salah ketik.",
      },
      {
        icon: "chat",
        demo: "#coba-asisten",
        title: "Asisten WhatsApp",
        before: "Setiap hari menjawab pertanyaan yang sama di WhatsApp: buka jam berapa, harganya berapa, stoknya masih ada atau tidak.",
        after: "Asisten WhatsApp menjawab pertanyaan umum dan mencatat pesanan kapan saja, lalu meneruskan ke kamu kalau pelanggan perlu dibalas langsung.",
      },
      {
        icon: "report",
        demo: "#coba-laporan",
        title: "Laporan penjualan yang jadi sendiri",
        before: "Tiap Senin pagi menghitung ulang penjualan minggu lalu dari beberapa file.",
        after: "Ringkasan harian atau mingguan dibuat otomatis dan dikirim ke email-mu.",
      },
      {
        icon: "stock",
        demo: "/demo/sistem-pesanan",
        title: "Pengingat stok menipis",
        before: "Baru sadar bahan habis waktu pelanggan sudah memesan.",
        after: "Begitu stok di catatanmu turun di bawah batas, kamu langsung dapat pengingat lewat email.",
      },
      {
        icon: "files",
        title: "Mengubah banyak file sekaligus",
        before: "Mengganti nama ratusan foto, mengubah formatnya, atau menggabung PDF satu per satu.",
        after: "Sekali jalan, semua file selesai dalam hitungan menit.",
      },
      {
        icon: "connect",
        title: "Menghubungkan aplikasi yang kamu pakai",
        before: "Data dari form dipindah manual ke spreadsheet, lalu kamu kabari tim satu per satu.",
        after: "Form, spreadsheet, dan notifikasi (pemberitahuan) tersambung, jadi semuanya berjalan berurutan dengan sendirinya.",
      },
      {
        icon: "script",
        title: "Script khusus untuk tugas kantor",
        before: "Langkah yang sama di komputer diulang setiap hari, dan gampang terlewat kalau sedang sibuk.",
        after: "Satu script (program kecil) yang menjalankan semua langkah itu dengan sekali klik.",
      },
    ],
  },
  steps: {
    label: "Cara kerja",
    titleA: "Tiga langkah.",
    titleB: "Kamu cukup bercerita.",
    items: [
      {
        title: "Ceritakan pekerjaannya",
        body: "Jelaskan apa yang biasa kamu kerjakan dan bagian mana yang paling makan waktu. Boleh kirim contoh file atau screenshot lewat WhatsApp.",
      },
      {
        title: "Kami buat dan uji dengan datamu",
        body: "Kami membuat otomasinya, lalu mengujinya dengan contoh data milikmu sampai hasilnya sesuai.",
      },
      {
        title: "Kamu pakai, kami bantu",
        body: "Kami ajari cara memakainya sampai kamu nyaman. Kalau nanti ada yang berubah, kami bantu menyesuaikan.",
      },
    ],
  },
  notes: {
    label: "Perlu kamu tahu",
    titleA: "Yang perlu kamu tahu.",
    titleB: "Terus terang dari awal.",
    items: [
      {
        title: "Datamu tetap milikmu",
        body: "Kami hanya minta akses yang benar-benar perlu untuk pekerjaan itu, dan tidak memakai datamu untuk hal lain.",
      },
      {
        title: "Tidak semua hal cocok diotomasi",
        body: "Kalau pekerjaanmu lebih cepat dikerjakan manual, atau hasilnya tidak sepadan, kami akan bilang terus terang.",
      },
      {
        title: "Soal harga",
        body: "Harga per proyek, tergantung kebutuhan. Tanya lewat WhatsApp.",
        priced: `Otomasi Satu Alur mulai ${rupiah(PRICES.otomasi)}. Asisten WhatsApp mulai ${rupiah(PRICES.asistenWa)} + ${rupiah(PRICES.asistenWaMonth)}/bulan. Biaya pesan WhatsApp dari Meta kamu bayar langsung ke Meta.`,
      },
    ],
  },
  cta: {
    label: "Mulai",
    titleA: "Punya pekerjaan yang ingin dibuat otomatis?",
    titleB: "Ceritakan saja dulu.",
    body: "Tidak perlu tahu istilah teknisnya. Ceritakan pekerjaannya dengan bahasamu sendiri, nanti kami bantu cari caranya.",
    button: "Tanya lewat WhatsApp",
    message: "Halo Nanashi Software, saya mau tanya soal otomasi untuk pekerjaan saya.",
  },
  tryIt: {
    label: "Coba sendiri",
    titleA: "Coba sendiri.",
    titleB: "Langsung di sini, tanpa daftar.",
    intro:
      "Tiga contoh ini berjalan di browser-mu dengan data contoh. Tidak ada yang dikirim atau disimpan, dan semuanya kembali kosong kalau halaman dimuat ulang.",
    beforeLabel: "Sebelum",
    open: "Coba",
    close: "Tutup",
    ask: "Mau versi aslinya untuk usahamu?",
    askButton: "Chat lewat WhatsApp",
    seePrices: "Lihat semua harga",
    system: { text: "Butuh lebih dari satu alur, misalnya untuk dapur atau toko?", link: "Coba demo sistem pesanan" },
    orders: {
      anchor: "coba-pesanan",
      title: "Pesanan masuk, spreadsheet terisi, pemilik dikabari",
      before: "Pesanan dari WhatsApp atau Google Form disalin satu per satu ke Excel, lalu dicek lagi malamnya.",
      real: "Versi asli menyambungkan WhatsApp atau Google Form ke Google Sheets milikmu.",
      message: "Halo Nanashi Software, saya sudah coba demo rekap pesanan ke spreadsheet. Saya mau versi aslinya untuk usaha saya.",
      priced: `Otomasi Satu Alur mulai ${rupiah(PRICES.otomasi)}.`,
      ui: {
        formTitle: "Form pesanan",
        name: "Nama",
        namePlaceholder: "mis. Rina",
        nameMissing: "Isi nama dulu.",
        product: "Produk",
        qty: "Jumlah",
        submit: "Kirim pesanan",
        samples: "Kirim 5 pesanan contoh",
        sampleNames: ["Bu Sari", "Dimas", "Kak Wulan", "Pak Hendra", "Nadia"],
        clear: "Kosongkan",
        sheetName: "Pesanan Desember",
        columns: ["Waktu", "Nama", "Produk", "Jml", "Total", "Status"],
        statusNew: "Baru",
        empty: "Belum ada pesanan. Kirim satu lewat form.",
        total: "Total",
        notifyFrom: "Pesanan baru dari",
        notifyApp: "Notifikasi ke pemilik",
      },
    },
    chat: {
      anchor: "coba-asisten",
      title: "Asisten WhatsApp yang menjawab pertanyaan umum",
      before: "Pertanyaan yang sama dijawab berkali-kali sehari: menunya apa, buka jam berapa, lokasinya di mana.",
      real: "Versi demo memakai jawaban yang sudah disiapkan. Versi asli tersambung ke nomor WhatsApp usahamu.",
      message: "Halo Nanashi Software, saya sudah coba demo Asisten WhatsApp. Saya mau versi aslinya untuk usaha saya.",
      priced: `Asisten WhatsApp mulai ${rupiah(PRICES.asistenWa)} + ${rupiah(PRICES.asistenWaMonth)}/bulan.`,
      ui: {
        status: "Asisten otomatis",
        placeholder: "Tulis pertanyaan",
        send: "Kirim",
        typing: "sedang mengetik…",
        tryAsking: "Coba tanyakan",
        examples: ["Berapa harga matcha?", "Ada promo apa?", "Pesan 2 es kopi susu aren", "Bisa bayar pakai kartu?"],
      },
    },
    report: {
      anchor: "coba-laporan",
      title: "Laporan penjualan minggu ini, sekali klik",
      before: "Tiap Senin pagi menghitung ulang penjualan minggu lalu dari catatan kasir.",
      real: "Versi asli membaca data kasir atau spreadsheet-mu dan mengirim laporannya ke email-mu tiap minggu.",
      message: "Halo Nanashi Software, saya sudah coba demo laporan penjualan. Saya mau versi aslinya untuk usaha saya.",
      priced: `Otomasi Satu Alur mulai ${rupiah(PRICES.otomasi)}.`,
      ui: {
        build: "Buat laporan minggu ini",
        tryOwn: "Coba dengan file-mu",
        sample: "Data contoh: penjualan Kopi Elysia selama 14 hari (data karangan).",
        download: "Unduh contoh CSV",
        columns: "File CSV dengan kolom tanggal, produk, jumlah, harga_satuan. Pemisah koma atau titik koma, maksimal 2 MB.",
        privacy: "File-mu dibaca di HP atau laptopmu saja dan tidak dikirim ke mana pun.",
        title: "Laporan {from} – {to}",
        ownFile: "Dari file-mu",
        total: "Total penjualan",
        items: "{n} item terjual",
        up: "Naik {pct} dari minggu sebelumnya",
        down: "Turun {pct} dari minggu sebelumnya",
        same: "Sama dengan minggu sebelumnya",
        top: "3 produk terlaris",
        sold: "terjual",
        busiest: "Hari paling ramai",
        chart: "Penjualan per hari",
        errors: {
          tooBig: "File-nya lebih dari 2 MB. Coba potong jadi beberapa minggu saja.",
          notCsv: "Ini bukan file CSV. Di Excel atau Google Sheets, pilih Simpan sebagai atau Download, lalu CSV.",
          empty: "File-nya kosong atau hanya berisi judul kolom.",
          missing: "Kolom ini tidak ditemukan: {cols}. Baris pertama file harus berisi tanggal, produk, jumlah, harga_satuan.",
          noRows: "Tidak ada baris yang bisa dibaca. Periksa format tanggal (2026-12-01 atau 01/12/2026) dan angka di kolom jumlah dan harga_satuan.",
          skipped: "Baris yang dilewati karena tanggal atau angkanya tidak terbaca: {rows}.",
          read: "File-nya tidak bisa dibuka. Coba simpan ulang sebagai CSV.",
        },
      },
    },
  },
};

const en: AutomationCopy = {
  meta: {
    title: "Automation and Scripts for Small Businesses and Offices | Nanashi Software",
    description:
      "Computer work you repeat every day, like collecting orders, sales reports, or changing lots of files, can run on its own. Tell us about the work on WhatsApp.",
  },
  nav: "Automation",
  ogEyebrow: "Automation",
  serviceType: "Automation and custom scripts",
  titleA: "Doing the same work again and again?",
  titleB: "Let the computer do it.",
  intro:
    "Besides websites, we also build automations (small tools that do computer work for you, automatically) for small businesses and office workers. The tasks that eat up time every day can run by themselves, so you can focus on what matters more.",
  examples: {
    label: "Examples",
    titleA: "Things we can help with.",
    titleB: "One of these may sound like your work.",
    intro: "These are jobs we come across often. If yours is different, tell us anyway. Plenty of other things can be built too.",
    beforeLabel: "Before",
    afterLabel: "After",
    tryLabel: "Try the demo",
    items: [
      {
        icon: "orders",
        demo: "#coba-pesanan",
        title: "Orders collected in a spreadsheet",
        before: "Orders from a Google Form are copied into Excel one by one every night.",
        after: "Each new order goes straight into a spreadsheet, neat and without typos.",
      },
      {
        icon: "chat",
        demo: "#coba-asisten",
        title: "WhatsApp assistant",
        before: "Every day you answer the same questions on WhatsApp: what time you open, how much it costs, whether it's still in stock.",
        after: "A WhatsApp assistant answers common questions and records orders at any hour, then passes the chat to you when a customer needs a personal reply.",
      },
      {
        icon: "report",
        demo: "#coba-laporan",
        title: "Sales reports that make themselves",
        before: "Every Monday morning you add up last week's sales from several files.",
        after: "A daily or weekly summary is put together for you and sent to your email.",
      },
      {
        icon: "stock",
        demo: "/demo/sistem-pesanan",
        title: "Low stock reminders",
        before: "You only notice an ingredient has run out when a customer has already ordered.",
        after: "As soon as stock in your records drops below a limit, you get a reminder by email.",
      },
      {
        icon: "files",
        title: "Changing lots of files at once",
        before: "Renaming hundreds of photos, changing their format, or merging PDFs one at a time.",
        after: "One run, and every file is done in minutes.",
      },
      {
        icon: "connect",
        title: "Connecting the apps you use",
        before: "Form answers are moved into a spreadsheet by hand, then you tell your team one by one.",
        after: "Form, spreadsheet and notifications are linked, so each step follows the last on its own.",
      },
      {
        icon: "script",
        title: "A custom script for office tasks",
        before: "The same steps on the computer every day, easy to miss on a busy day.",
        after: "One script (a small program) that runs all those steps in a single click.",
      },
    ],
  },
  steps: {
    label: "How it works",
    titleA: "Three steps.",
    titleB: "You just tell us about it.",
    items: [
      {
        title: "Tell us about the work",
        body: "Explain what you usually do and which part takes the most time. You can send sample files or screenshots on WhatsApp.",
      },
      {
        title: "We build it and test it with your data",
        body: "We build the automation, then test it with your own sample data until the result is right.",
      },
      {
        title: "You use it, we help",
        body: "We show you how to use it until you are comfortable. If something changes later, we help you adjust it.",
      },
    ],
  },
  notes: {
    label: "Good to know",
    titleA: "Good to know.",
    titleB: "Honest from the start.",
    items: [
      {
        title: "Your data stays yours",
        body: "We only ask for the access the job really needs, and we do not use your data for anything else.",
      },
      {
        title: "Not everything is worth automating",
        body: "If your task is quicker to do by hand, or the result is not worth it, we will tell you plainly.",
      },
      {
        title: "About price",
        body: "Priced per project, depending on what you need. Ask us on WhatsApp.",
        priced: `One-Workflow Automation from ${rupiah(PRICES.otomasi)}. WhatsApp Assistant from ${rupiah(PRICES.asistenWa)} + ${rupiah(PRICES.asistenWaMonth)}/month. You pay Meta's WhatsApp message fees directly to Meta.`,
      },
    ],
  },
  cta: {
    label: "Start",
    titleA: "Have work you would like to automate?",
    titleB: "Just tell us about it first.",
    body: "No need to know the technical words. Describe the work in your own words, and we will help find a way.",
    button: "Ask on WhatsApp",
    message: "Hi Nanashi Software, I would like to ask about automation for my work.",
  },
  tryIt: {
    label: "Try it",
    titleA: "Try it yourself.",
    titleB: "Right here, no sign-up.",
    intro:
      "These three examples run in your browser with sample data. Nothing is sent or saved, and everything starts empty again when you reload the page.",
    beforeLabel: "Before",
    open: "Try it",
    close: "Close",
    ask: "Want the real version for your business?",
    askButton: "Chat on WhatsApp",
    seePrices: "See all prices",
    system: { text: "Need more than one workflow, say for a kitchen or a shop?", link: "Try the order dashboard demo" },
    orders: {
      anchor: "coba-pesanan",
      title: "Orders come in, the spreadsheet fills, the owner gets a ping",
      before: "Orders from WhatsApp or a Google Form are copied into Excel one by one, then checked again at night.",
      real: "The real version connects WhatsApp or a Google Form to your own Google Sheets.",
      message: "Hi Nanashi Software, I tried the orders-to-spreadsheet demo. I would like the real version for my business.",
      priced: `One-Workflow Automation from ${rupiah(PRICES.otomasi)}.`,
      ui: {
        formTitle: "Order form",
        name: "Name",
        namePlaceholder: "e.g. Rina",
        nameMissing: "Fill in a name first.",
        product: "Product",
        qty: "Quantity",
        submit: "Send order",
        samples: "Send 5 sample orders",
        sampleNames: ["Sari", "Dimas", "Wulan", "Hendra", "Nadia"],
        clear: "Clear",
        sheetName: "December orders",
        columns: ["Time", "Name", "Product", "Qty", "Total", "Status"],
        statusNew: "New",
        empty: "No orders yet. Send one from the form.",
        total: "Total",
        notifyFrom: "New order from",
        notifyApp: "Owner notification",
      },
    },
    chat: {
      anchor: "coba-asisten",
      title: "A WhatsApp assistant that answers the usual questions",
      before: "The same questions answered many times a day: what's on the menu, what time you open, where you are.",
      real: "The demo uses answers prepared in advance. The real version is connected to your business's WhatsApp number.",
      message: "Hi Nanashi Software, I tried the WhatsApp Assistant demo. I would like the real version for my business.",
      priced: `WhatsApp Assistant from ${rupiah(PRICES.asistenWa)} + ${rupiah(PRICES.asistenWaMonth)}/month.`,
      ui: {
        status: "Automatic assistant",
        placeholder: "Type a question",
        send: "Send",
        typing: "typing…",
        tryAsking: "Try asking",
        examples: ["Berapa harga matcha?", "Ada promo apa?", "Pesan 2 es kopi susu aren", "Bisa bayar pakai kartu?"],
        langNote:
          "Kopi Elysia is a café in Bandung, so its assistant answers in Indonesian, as it would for its customers. It understands a few English words too, like menu, price, hours and promo.",
      },
    },
    report: {
      anchor: "coba-laporan",
      title: "This week's sales report, in one click",
      before: "Every Monday morning you add up last week's sales again from the till records.",
      real: "The real version reads your till data or spreadsheet and emails you the report every week.",
      message: "Hi Nanashi Software, I tried the sales report demo. I would like the real version for my business.",
      priced: `One-Workflow Automation from ${rupiah(PRICES.otomasi)}.`,
      ui: {
        build: "Make this week's report",
        tryOwn: "Try it with your file",
        sample: "Sample data: 14 days of sales at Kopi Elysia (made up).",
        download: "Download the sample CSV",
        columns: "A CSV file with the columns tanggal, produk, jumlah, harga_satuan (date, product, quantity, unit price). Comma or semicolon separated, up to 2 MB.",
        privacy: "Your file is read on your phone or laptop only and is not sent anywhere.",
        title: "Report {from} – {to}",
        ownFile: "From your file",
        total: "Total sales",
        items: "{n} items sold",
        up: "Up {pct} on the week before",
        down: "Down {pct} on the week before",
        same: "Same as the week before",
        top: "Top 3 products",
        sold: "sold",
        busiest: "Busiest day",
        chart: "Sales per day",
        errors: {
          tooBig: "The file is over 2 MB. Try cutting it down to a few weeks.",
          notCsv: "This isn't a CSV file. In Excel or Google Sheets, choose Save as or Download, then CSV.",
          empty: "The file is empty or only has the column names.",
          missing: "These columns are missing: {cols}. The first line of the file must be tanggal, produk, jumlah, harga_satuan.",
          noRows: "No rows could be read. Check the date format (2026-12-01 or 01/12/2026) and the numbers in jumlah and harga_satuan.",
          skipped: "Rows skipped because their date or numbers couldn't be read: {rows}.",
          read: "The file couldn't be opened. Try saving it again as CSV.",
        },
      },
    },
  },
};

export const AUTOMATION: Record<Locale, AutomationCopy> = { id, en };
