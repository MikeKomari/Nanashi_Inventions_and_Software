// 05 Jasa: the whole page for one service business, drawn entirely from its content file.
// Section order: hero → services and prices → booking → pick-up (optional) → gallery (optional)
// → reviews (optional) → location and hours → footer.
import "./jasa.css";
import { waLink } from "../shared/whatsapp";
import type { Credit } from "../shared/kind";
import type { JasaContent } from "./schema";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { Booking } from "./sections/Booking";
import { Pickup } from "./sections/Pickup";
import { Gallery } from "./sections/Gallery";
import { Reviews } from "./sections/Reviews";
import { Location } from "./sections/Location";
import { Footer } from "./sections/Footer";

export function JasaTemplate({ content: c, credit }: { content: JasaContent; credit?: Credit }) {
  const orderHref = waLink(c.business.whatsapp.number, c.business.whatsapp.message);
  return (
    <>
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-jasa-bg focus:px-3 focus:py-2"
      >
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} />
      </div>
      <main id="isi">
        <Hero c={c} />
        <Services c={c} />
        <Booking c={c} />
        {c.pickup && <Pickup pickup={c.pickup} />}
        {c.gallery && <Gallery gallery={c.gallery} />}
        {c.reviews && <Reviews reviews={c.reviews} />}
        <Location c={c} orderHref={orderHref} />
      </main>
      <Footer c={c} orderHref={orderHref} credit={credit} />
    </>
  );
}
