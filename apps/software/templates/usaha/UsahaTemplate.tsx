// 07 Usaha: the whole page for one company or professional service, drawn entirely from its content file.
// Section order: hero → services → projects (optional) → how we work → areas (optional) → FAQ (optional)
// → quote request → footer. Section numbers (01, 02 …) follow whichever sections are on.
import "./usaha.css";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { UsahaContent } from "./schema";
import { container, SectionHead } from "./parts";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { ProjectGrid } from "./sections/Projects";
import { Process } from "./sections/Process";
import { Areas } from "./sections/Areas";
import { Faq } from "./sections/Faq";
import { Quote } from "./sections/Quote";
import { Footer } from "./sections/Footer";

export function UsahaTemplate({ content: c, credit }: { content: UsahaContent; credit?: Credit }) {
  let n = 0;
  const next = () => ++n;
  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-usaha-bg focus:px-3 focus:py-2">
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} />
      </div>
      <main id="isi">
        <Hero c={c} />
        <Services c={c} n={next()} />
        {c.projects && (
          <section id="proyek" aria-labelledby="proyek-title" className={`${container} scroll-mt-4 pb-14 sm:pb-20`}>
            <SectionHead n={next()} tag={c.projects.tag} title={c.projects.title} id="proyek-title">
              {c.projects.intro && <p className="mt-4 text-[17px] text-usaha-muted">{c.projects.intro}</p>}
            </SectionHead>
            <ProjectGrid projects={c.projects} all={c.labels.all} />
          </section>
        )}
        <Process c={c} n={next()} />
        {c.areas && <Areas areas={c.areas} n={next()} />}
        {c.faq && <Faq faq={c.faq} n={next()} />}
        <Quote c={c} n={next()} />
      </main>
      <Footer c={c} chatHref={waLink(c.business.whatsapp.number, c.business.whatsapp.message)} credit={credit} />
    </>
  );
}
