import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Copy } from "@/content/i18n/en";
import { lp } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { Reveal, Words } from "@/components/scroll/Reveal";
import { ProblemForm } from "@/components/join/ProblemForm";
import { WaitlistForm } from "@/components/join/WaitlistForm";

/**
 * Join us (W-20, B-13, B-14): two doors, three steps, the honest "why join", then both forms.
 * The forms' code loads on this page only.
 */
export function JoinPage({ t }: { t: Copy }) {
  const j = t.join;
  const board = lp(t.locale, "/join/problems");
  return (
    <div className="join">
      <JsonLd data={breadcrumbs([["Nanashi", lp(t.locale, "/")], [j.label, lp(t.locale, "/join")]])} />
      <Reveal className="wrap">
        <p className="eyebrow">{j.label}</p>
        <h1 className="section-title join-title">
          <Words text={j.title} />
        </h1>
        <p className="section-lead">{j.lead}</p>
      </Reveal>

      <ul className="wrap join-doors">
        <li className="join-door">
          <h2 className="join-door-title">{j.problemDoor.title}</h2>
          <p className="join-door-body">{j.problemDoor.body}</p>
          <div className="join-door-actions">
            <a href="#send" className="btn-primary press">
              {j.problemDoor.cta}
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link href={board} className="link-arrow">
              {j.problemDoor.board}
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </li>
        <li className="join-door">
          <h2 className="join-door-title">
            {j.buildDoor.title}
            <span className="join-tag">{j.buildDoor.tag}</span>
          </h2>
          <p className="join-door-body">{j.buildDoor.body}</p>
          <div className="join-door-actions">
            <a href="#build" className="btn-ghost press">
              {j.buildDoor.cta}
              <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </li>
      </ul>

      <section className="wrap join-block" aria-labelledby="join-steps">
        <h2 id="join-steps" className="eyebrow">
          {j.stepsLabel}
        </h2>
        <ol className="join-steps">
          {j.steps.map((s, i) => (
            <li key={s.title} className="join-step">
              <span className="bp-num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="join-step-title">{s.title}</h3>
              <p className="join-step-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap join-block join-why" aria-labelledby="join-why">
        <h2 id="join-why" className="eyebrow">
          {j.whyLabel}
        </h2>
        <p className="join-why-text">{j.why}</p>
        <p className="join-honest">{j.honest}</p>
        <p className="join-terms">{j.terms}</p>
      </section>

      <div className="wrap join-forms">
        <section id="send" className="join-form-block" aria-labelledby="send-title">
          <h2 id="send-title" className="join-form-title">
            {t.forms.problem.title}
          </h2>
          <ProblemForm f={t.forms} email={CONTACT.email} />
        </section>
        <section id="build" className="join-form-block" aria-labelledby="build-title">
          <h2 id="build-title" className="join-form-title">
            {t.forms.waitlist.title}
            <span className="join-tag">{j.buildDoor.tag}</span>
          </h2>
          <WaitlistForm f={t.forms} email={CONTACT.email} />
        </section>
      </div>
    </div>
  );
}
