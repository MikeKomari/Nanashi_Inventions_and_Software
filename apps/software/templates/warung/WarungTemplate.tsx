// 02 Warung: the whole page for one restaurant or warung, drawn entirely from its content file.
// Section order: signboard header → hero with today's special → packages (optional) → menu
// → delivery-app links (optional) → location and hours → footer. The cart bar and sheet float above.
import "./warung.css";
import { CartProvider } from "../shared/cart";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { WarungContent } from "./schema";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Packages } from "./sections/Packages";
import { Menu } from "./sections/Menu";
import { Apps } from "./sections/Apps";
import { Location } from "./sections/Location";
import { Footer } from "./sections/Footer";
import { CartBar, CartSheet } from "./sections/Cart";

export function WarungTemplate({ content: c, credit }: { content: WarungContent; credit?: Credit }) {
  const items = [...c.menu.categories.flatMap((cat) => cat.items), ...(c.packages?.items ?? [])];
  const catalog = Object.fromEntries(items.map((i) => [i.id, { name: i.name, price: i.price }]));
  return (
    <CartProvider catalog={catalog}>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-warung-bg focus:px-3 focus:py-2">
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} />
      </div>
      <main id="isi">
        <Hero c={c} />
        {c.packages && <Packages c={c} />}
        <Menu c={c} />
        {c.apps && <Apps apps={c.apps} />}
        <Location c={c} chatHref={waLink(c.business.whatsapp.number, c.business.whatsapp.message)} />
      </main>
      <Footer c={c} credit={credit} />
      <CartBar labels={c.labels} />
      <CartSheet c={c} />
    </CartProvider>
  );
}
