import type { KelasContent } from "../schema";
import { button, container, ghost, Hand, Photo } from "../parts";

/** A sketchbook page: spiral binding on top, the title, and a photo taped on the right. */
export function Hero({ c }: { c: KelasContent }) {
  return (
    <section aria-labelledby="hero-title" className={`${container} pt-4 pb-14 sm:pt-8 sm:pb-20`}>
      <div className="relative rounded-kelas border-2 border-kelas-text bg-kelas-panel">
        <div aria-hidden="true" className="kelas-spiral absolute inset-x-6 -top-[9px] h-[18px]" />
        <div className="grid items-center gap-8 p-5 pt-9 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <p className="kelas-rise text-[14px] font-bold tracking-[0.08em] text-kelas-muted uppercase">{c.hero.tag}</p>
            <h1 id="hero-title" className="kelas-rise mt-4 text-[44px] sm:text-[66px]" style={{ "--i": 1 } as React.CSSProperties}>
              {c.hero.title}
            </h1>
            <p className="kelas-rise mt-5 max-w-[32rem] text-[17px] text-kelas-muted sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>
              {c.hero.lead}
            </p>
            <div className="kelas-rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <a href="#jadwal" className={button}>
                {c.labels.seeSchedule}
              </a>
              <a href="#daftar" className={ghost}>
                {c.labels.signUp}
              </a>
            </div>
          </div>
          <figure className="kelas-tape relative mx-auto w-full max-w-[420px] rotate-[1.5deg]">
            <Photo photo={c.hero.photo} lcp sizes="(min-width: 1024px) 420px, 86vw" className="aspect-[4/5] border-[6px] border-white shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)]" />
            {c.hero.note && <Hand className="mt-3 -rotate-2 pl-2 text-kelas-text">↖ {c.hero.note}</Hand>}
          </figure>
        </div>
      </div>
    </section>
  );
}
