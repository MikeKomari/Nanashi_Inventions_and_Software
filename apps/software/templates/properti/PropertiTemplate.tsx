// 08 Properti: the main page for one property agent, kos or kontrakan owner, drawn from its content file.
// Section order: hero → listings (filter) → about the agent → steps (optional) → footer.
// Each listing also gets its own page (ListingPage.tsx).
import "./properti.css";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { PropertiContent } from "./schema";
import { container, SectionHead } from "./parts";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Listings } from "./sections/Listings";
import { About } from "./sections/About";
import { Steps } from "./sections/Steps";
import { Footer } from "./sections/Footer";

export function PropertiTemplate({ content: c, credit }: { content: PropertiContent; credit?: Credit }) {
  const chatHref = waLink(c.business.whatsapp.number, c.business.whatsapp.message);
  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-properti-bg focus:px-3 focus:py-2">
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} home="" chatHref={chatHref} />
      </div>
      <main id="isi">
        <Hero c={c} />
        <section id="listing" aria-labelledby="listing-title" className={`${container} relative scroll-mt-4 py-14 sm:py-20`}>
          {/* Targets for the hero's "Dijual" and "Disewakan" buttons; the filter reads the hash. */}
          <span id="listing-jual" aria-hidden="true" className="absolute top-0" />
          <span id="listing-sewa" aria-hidden="true" className="absolute top-0" />
          <SectionHead tag={c.listings.tag} title={c.listings.title} id="listing-title">
            {c.listings.intro && <p className="mt-4 text-[17px] text-properti-muted">{c.listings.intro}</p>}
          </SectionHead>
          <Listings listings={c.listings} labels={c.labels} />
        </section>
        <About c={c} />
        {c.steps && <Steps steps={c.steps} />}
      </main>
      <Footer c={c} chatHref={chatHref} credit={credit} />
    </>
  );
}
