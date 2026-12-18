// 09 Kelas: the whole page for one course, lesson or studio, drawn entirely from its content file.
// Section order: hero → weekly schedule → classes → packages → teachers → what to bring (optional)
// → FAQ (optional) → sign-up → location → footer. Tapping a slot in the schedule fills the sign-up form.
import "./kelas.css";
import type { Credit } from "../shared/kind";
import { waLink } from "../shared/whatsapp";
import type { KelasContent } from "./schema";
import { container, SectionHead } from "./parts";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Schedule } from "./sections/Schedule";
import { Lessons } from "./sections/Lessons";
import { Packages } from "./sections/Packages";
import { Teachers } from "./sections/Teachers";
import { Bring } from "./sections/Bring";
import { Faq } from "./sections/Faq";
import { Signup } from "./sections/Signup";
import { SignupProvider } from "./sections/SignupState";
import { Location } from "./sections/Location";
import { Footer } from "./sections/Footer";

export function KelasTemplate({ content: c, credit }: { content: KelasContent; credit?: Credit }) {
  return (
    <SignupProvider>
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-kelas-bg focus:px-3 focus:py-2">
        {c.labels.skipLink}
      </a>
      <div id="top">
        <Header c={c} />
      </div>
      <main id="isi">
        <Hero c={c} />
        <section id="jadwal" aria-labelledby="jadwal-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
          <SectionHead tag={c.schedule.tag} title={c.schedule.title} id="jadwal-title" swatch="cobalt">
            {c.schedule.intro && <p className="mt-4 text-[17px] text-kelas-muted">{c.schedule.intro}</p>}
          </SectionHead>
          <Schedule slots={c.schedule.slots} lessons={c.lessons.items} teachers={c.teachers.items} labels={c.labels} />
        </section>
        <Lessons c={c} />
        <Packages c={c} />
        <Teachers c={c} />
        {c.bring && <Bring bring={c.bring} />}
        {c.faq && <Faq faq={c.faq} />}
        <section id="daftar" aria-labelledby="daftar-title" className={`${container} scroll-mt-4 py-14 sm:py-20`}>
          <SectionHead tag={c.signup.tag} title={c.signup.title} id="daftar-title" swatch="tomato">
            {c.signup.intro && <p className="mt-4 text-[17px] text-kelas-muted">{c.signup.intro}</p>}
          </SectionHead>
          <Signup c={c} />
        </section>
        <Location c={c} chatHref={waLink(c.business.whatsapp.number, c.business.whatsapp.message)} />
      </main>
      <Footer c={c} credit={credit} />
    </SignupProvider>
  );
}
