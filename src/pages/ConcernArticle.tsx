/* ---------------------------------------------------------------------------
 * A concern article (Phase 2 build pack): /scalp-hair-concerns/oily-scalp/
 * (P2-08) and /scalp-hair-concerns/flaky-itchy-scalp/ (P2-09), one layout.
 * PRIVATE REVIEW (launch phase 3, src/content/launch.ts).
 *
 *   1. The everyday moment: the hub's full-screen split hero (SplitHero.tsx,
 *      concern-pages.css), with a way back to the hub above it.
 *   2. What to notice: a heading, then the observations along one fine
 *      sage line, a point on the line for each: side by side on wide
 *      screens; on phones the line runs down the left and they stack in
 *      reading order. P2-09 sets two of them as columns, each under its
 *      own half of the section's heading (`layout: "pair"`).
 *   3. At KOMO: a photograph of the consultation beside a paragraph and a
 *      link, in the hub's row (no frame; the photograph eases into the
 *      cream beside the words).
 *   4. The next step: a paragraph where the article has one, then its
 *      closing links, each under a small label where it has one, on the
 *      homepage's closing ground (FinalRitual.tsx) with the
 *      footer beneath it.
 *
 * Every link goes through the route registry (routes.ts, linkProps): one
 * to a page that is not live or in review yet is shown greyed, not a link.
 *
 * Copy, photographs and links: src/content/concernPages.ts.
 * Styles: src/styles/concern-pages.css.
 * ------------------------------------------------------------------------- */
import { useId, useRef, type CSSProperties } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { SplitHero } from "@/components/SplitHero";
import { useTrialReveal } from "@/components/TrialCollection";
import type { ConcernArticle } from "@/content/concernPages";
import { linkProps } from "@/content/routes";
import { RowPhoto } from "@/sections/concerns/RowPhoto";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** 02: the observations on their line. */
function Observations({ observations }: { observations: ConcernArticle["observations"] }) {
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  // Once, as the section comes into view (reduced motion: simply there).
  useTrialReveal(ref);
  // Two columns, each under its half of the heading: the heading's words
  // are the columns' labels, so it is not shown twice.
  const pair = observations.layout === "pair";
  return (
    <section ref={ref} className="shc-notice" aria-labelledby={id}>
      <div className="shc-wrap">
        <h2 className={pair ? "visually-hidden" : "shc-title"} id={id}>
          {observations.heading}
        </h2>
        <ul
          className={`shc-line${pair ? " shc-line--pair" : ""}`}
          role="list"
          style={{ "--shc-points": observations.items.length } as CSSProperties}
        >
          {observations.items.map((item, index) => (
            <li
              key={item.id}
              className="shc-point"
              style={{ "--shc-step": index } as CSSProperties}
            >
              {/* One group at the mobile copy width. */}
              <div className="shc-words">
                <h3 className="shc-point-label">{item.label}</h3>
                <p className="shc-point-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 03: the consultation, a photograph beside its words. */
function Consultation({ consultation }: { consultation: ConcernArticle["consultation"] }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useTrialReveal(ref);
  const { heading, paragraphs, photo, link } = consultation;
  return (
    <section className="shc-consult" aria-labelledby={id}>
      {/* The words first on wide screens, the photograph to the right edge. */}
      <div ref={ref} className="shc-row shc-row--flip shc-row--scene">
        <RowPhoto photo={photo} />
        <div className="shc-row-copy">
          <div className="shc-words">
            <h2 className="shc-title" id={id}>
              {heading}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="shc-row-text">
                {paragraph}
              </p>
            ))}
          </div>
          {link ? (
            <a className="session-detail-link shc-row-link" {...linkProps(link.href)}>
              {link.label} <Arrow />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ConcernArticlePage({ page }: { page: ConcernArticle }) {
  const { parent, hero, observations, consultation, next } = page;
  const nextId = useId();
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="shc shc--article">
        {/* 01 The everyday moment */}
        <SplitHero
          id="shc-h1"
          back={parent}
          eyebrow={hero.eyebrow}
          title={hero.h1}
          lead={hero.lead}
          photo={hero.photo}
        />

        <Observations observations={observations} />
        <Consultation consultation={consultation} />

        {/* 04 The next step, on the homepage's closing ground; with the
            footer beneath it, one continuous botanical ground. */}
        <FinalRitual labelledBy={nextId}>
          <h2
            className="ritual-heading ritual-step"
            id={nextId}
            style={{ "--step": 0 } as CSSProperties}
          >
            {next.heading}
          </h2>
          {next.body ? (
            <p className="ritual-lead ritual-step" style={{ "--step": 1 } as CSSProperties}>
              {next.body}
            </p>
          ) : null}
          <ul
            className="shc-next ritual-step"
            role="list"
            style={{ "--step": next.body ? 2 : 1 } as CSSProperties}
          >
            {next.links.map(({ label, link }) => (
              <li key={link.href}>
                {label ? <p className="ritual-eyebrow shc-next-label">{label}</p> : null}
                <a className="ritual-link" {...linkProps(link.href)}>
                  <span>{link.label}</span> <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </FinalRitual>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
