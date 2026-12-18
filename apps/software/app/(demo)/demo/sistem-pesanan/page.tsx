import type { Metadata } from "next";
import cafe from "@/content/demo/kopi-elysia.json";
import dapur from "@/content/demo/kopi-elysia-dapur.json";
import { parseDapur } from "@/components/demo/pesanan/schema";
import { SystemBar } from "@/components/demo/pesanan/SystemBar";
import { BoardLoader } from "@/components/demo/pesanan/BoardLoader";
import { DemoFooter } from "@/components/demo/pesanan/DemoFooter";
import type { BoardData } from "@/components/demo/pesanan/Board";
import { PRICES, rupiah } from "@/content/site/prices";
import { PRICES_VISIBLE } from "@/content/site/pricing";

const menu = cafe.menu.categories.flatMap((c) => c.items.map((i) => ({ id: i.id, name: i.name, price: i.price })));
// Parsed at module scope, so a broken kitchen file fails `npm run build`.
const kitchen = parseDapur(dapur, menu, "content/demo/kopi-elysia-dapur.json");

const MESSAGE = "Halo Nanashi Software, saya sudah coba demo sistem pesanan. Saya mau tanya sistem seperti ini untuk usaha saya.";

export const metadata: Metadata = {
  title: `Sistem pesanan ${cafe.business.name} (Demo sistem pesanan)`,
  description: "Demo papan pesanan dapur: pesanan masuk, diproses, siap, selesai, dengan stok bahan yang berkurang sendiri.",
  // A made-up business: keep it out of search, like the template demos.
  robots: { index: false, follow: false },
};

export default function SystemDemoPage() {
  const data: BoardData = {
    business: cafe.business.name,
    everySeconds: kitchen.orderEverySeconds,
    menu: menu.filter((m) => kitchen.recipes[m.id]).map((m) => ({ ...m, uses: kitchen.recipes[m.id] ?? [] })),
    stock: kitchen.stock,
    customers: kitchen.customers,
    start: kitchen.start,
  };
  return (
    <>
      <SystemBar message={MESSAGE} />
      <div data-demo>
        <BoardLoader data={data} />
        <DemoFooter message={MESSAGE} price={PRICES_VISIBLE ? `Sistem Web mulai ${rupiah(PRICES.sistemWeb)}.` : undefined} />
      </div>
    </>
  );
}
