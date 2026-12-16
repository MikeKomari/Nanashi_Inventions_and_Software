// Builds the WhatsApp assistant demo's answers from kopi-elysia.json at build time, on the server.
// The café speaks Indonesian to its customers, so the answers are Indonesian on both language versions.
// Matching is plain keywords (no AI): see matchReply in ChatDemo.tsx.
import kopiElysia from "@/content/demo/kopi-elysia.json";
import { rupiah } from "@/content/site/prices";

export type ChatIntent = "promo" | "hours" | "location" | "prices" | "order" | "menu" | "greet" | "thanks";
export type ChatReply = { text: string; link?: { href: string; label: string } };
export type ChatItem = { name: string; price: number; description: string; keys: string[] };

export type ChatData = {
  business: string;
  initials: string;
  /** Keywords per intent, checked in this order after menu items. */
  intents: { intent: ChatIntent; keys: string[] }[];
  replies: Record<ChatIntent, ChatReply>;
  unknown: string;
  items: ChatItem[];
  /** "{name}", "{price}", "{description}", "{qty}", "{total}" are filled in on the page. */
  itemPrice: string;
  orderTaken: string;
  welcome: string;
  chips: { label: string; text: string }[];
};

const time = (hhmm: string) => hhmm.replace(":", ".");

/** Words of a menu name that point to that item alone ("matcha", "croissant"), so "berapa matcha?" finds it. */
function itemKeys(name: string, all: string[]) {
  const words = (n: string) => n.toLowerCase().split(/\s+/);
  const counts = new Map<string, number>();
  for (const n of all) for (const w of new Set(words(n))) counts.set(w, (counts.get(w) ?? 0) + 1);
  return [name.toLowerCase(), ...words(name).filter((w) => w.length >= 4 && counts.get(w) === 1)];
}

export function chatData(): ChatData {
  const b = kopiElysia.business;
  const cats = kopiElysia.menu.categories;
  const names = cats.flatMap((c) => c.items.map((i) => i.name));
  const promo = "promo" in b && typeof b.promo === "string" ? b.promo : undefined;

  return {
    business: b.name,
    initials: b.name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    intents: [
      { intent: "promo", keys: ["promo", "diskon", "potongan", "discount", "deal"] },
      { intent: "hours", keys: ["jam", "buka", "tutup", "kapan", "open", "close", "hours"] },
      { intent: "location", keys: ["lokasi", "alamat", "dimana", "di mana", "parkir", "peta", "maps", "where", "address"] },
      { intent: "prices", keys: ["harga", "berapa", "harganya", "price", "how much"] },
      { intent: "order", keys: ["pesan", "pesen", "order", "beli", "ambil"] },
      { intent: "menu", keys: ["menu", "daftar", "jual apa", "ada apa"] },
      { intent: "greet", keys: ["halo", "hai", "hallo", "permisi", "pagi", "siang", "sore", "malam", "hello", "hi"] },
      { intent: "thanks", keys: ["makasih", "terima kasih", "thanks", "thank you", "oke", "ok", "sip"] },
    ],
    replies: {
      promo: { text: promo ? `Promo minggu ini:\n${promo}` : "Saat ini belum ada promo. Nanti kami kabari ya." },
      hours: { text: `Jam buka ${b.name}:\n${b.hours.map((h) => `*${h.days}*: ${time(h.opens)}–${time(h.closes)}`).join("\n")}` },
      location: {
        text: [`${b.name} ada di ${b.address.lines.join(", ")}.`, ...kopiElysia.location.notes].join("\n"),
        link: { href: b.address.mapUrl, label: "Buka di Google Maps" },
      },
      prices: { text: cats.map((c) => `*${c.name}*\n${c.items.map((i) => `${i.name} ${rupiah(i.price)}`).join("\n")}`).join("\n\n") },
      order: {
        text: "Bisa! Tulis nama menu dan jumlahnya, misalnya *2 Es Kopi Susu Aren*. Pesananmu kami catat, lalu kami kabari kalau sudah siap diambil.",
      },
      menu: {
        text: `Ini menu ${b.name}:\n\n${cats.map((c) => `*${c.name}*\n${c.items.map((i) => i.name).join(", ")}`).join("\n\n")}\n\nMau tahu harganya? Ketik *harga*.`,
      },
      greet: { text: `Halo, selamat datang di ${b.name}! Mau tanya menu, harga, jam buka, lokasi, atau pesan? Pilih tombol di bawah atau tulis saja.` },
      thanks: { text: "Sama-sama! Ditunggu kedatangannya." },
    },
    unknown: "Pertanyaan ini akan diteruskan ke pemilik.",
    items: cats.flatMap((c) => c.items.map((i) => ({ name: i.name, price: i.price, description: i.description ?? "", keys: itemKeys(i.name, names) }))),
    itemPrice: "{name} harganya {price}. {description}",
    orderTaken: "Siap, {qty} {name}, totalnya {total}. Pesananmu sudah dicatat dan diteruskan ke barista. Kami kabari kalau sudah siap diambil.",
    welcome: `Halo! Ini asisten otomatis ${b.name}. Mau tanya apa?`,
    chips: [
      { label: "Menu", text: "Menu" },
      { label: "Harga", text: "Harga" },
      { label: "Jam buka", text: "Jam buka" },
      { label: "Lokasi", text: "Lokasi" },
      { label: "Pesan", text: "Mau pesan" },
      { label: "Promo", text: "Ada promo?" },
    ],
  };
}
