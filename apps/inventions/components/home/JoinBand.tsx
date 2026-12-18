import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import { lp } from "@/lib/i18n";
import { Reveal } from "@/components/scroll/Reveal";

/** Home (D-08, W-20): the Join us band with its two doors, both leading to /join. */
export function JoinBand({ t }: { t: Copy }) {
  const j = t.join;
  const href = lp(t.locale, "/join");
  return (
    <section className="join-band" aria-labelledby="join-band-title">
      <Reveal className="wrap">
        <p className="eyebrow">{j.label}</p>
        <h2 id="join-band-title" className="section-title join-band-title">
          {j.title}
        </h2>
        <ul className="join-doors">
          <li className="join-door lift">
            <h3 className="join-door-title">
              <Link href={`${href}#send`} className="article-link">
                {j.problemDoor.title}
              </Link>
            </h3>
            <p className="join-door-body">{j.problemDoor.body}</p>
            <p className="article-cta" aria-hidden="true">
              {j.problemDoor.cta}
              <ArrowRight size={16} strokeWidth={2} />
            </p>
          </li>
          <li className="join-door lift">
            <h3 className="join-door-title">
              <Link href={`${href}#build`} className="article-link">
                {j.buildDoor.title}
              </Link>
              <span className="join-tag">{j.buildDoor.tag}</span>
            </h3>
            <p className="join-door-body">{j.buildDoor.body}</p>
            <p className="article-cta" aria-hidden="true">
              {j.buildDoor.cta}
              <ArrowRight size={16} strokeWidth={2} />
            </p>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
