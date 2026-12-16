// 03 Bakery: the whole page for one bakery, dessert shop or caterer, drawn entirely from its content file.
// Section order: header → hero → products → catering (optional) → pre-order form → how to order (optional)
// → location and hours → footer. The order bar floats above once something is picked.
import "./bakery.css";
import { CartProvider, type Catalog } from "../shared/cart";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { BakeryContent } from "./schema";
import { sizeKey, sizeName } from "./keys";
import { container, SectionHead } from "./parts";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Products } from "./sections/Products";
import { Catering } from "./sections/Catering";
import { PreOrder } from "./sections/PreOrder";
import { Steps } from "./sections/Steps";
import { Location } from "./sections/Location";
import { Footer } from "./sections/Footer";
import { OrderBar } from "./sections/OrderBar";

/** Every size of every product, and every catering package (priced per pax, with its minimum). */
function catalogOf(c: BakeryContent): Catalog {
  const out: Record<string, Catalog[string]> = {};
  for (const p of c.products.categories.flatMap((cat) => cat.items)) {
    p.sizes.forEach((s, i) => (out[sizeKey(p.id, i)] = { name: sizeName(p, i), price: s.price, leadDays: p.leadDays }));
  }
  for (const k of c.catering?.items ?? []) out[k.id] = { name: k.name, price: k.pricePerPax, leadDays: k.leadDays, min: k.minPax };
  return out;
}

export function BakeryTemplate({ content: c, credit }: { content: BakeryContent; credit?: Credit }) {
  return (
    <CartProvider catalog={catalogOf(c)} max={999}>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-bakery-bg focus:px-3 focus:py-2">
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} />
      </div>
      <main id="isi">
        <Hero c={c} />
        <Products c={c} />
        {c.catering && <Catering c={c} catering={c.catering} />}
        <section id="pesan" aria-labelledby="pesan-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
          <SectionHead tag={c.labels.nav.order} title={c.labels.orderTitle} id="pesan-title">
            <p className="mt-4 text-[17px] text-bakery-muted">{c.labels.orderIntro}</p>
          </SectionHead>
          <PreOrder c={c} />
        </section>
        {c.steps && <Steps steps={c.steps} />}
        <Location c={c} chatHref={waLink(c.business.whatsapp.number, c.business.whatsapp.message)} />
      </main>
      <Footer c={c} credit={credit} />
      <OrderBar labels={c.labels} />
    </CartProvider>
  );
}
