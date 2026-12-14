/* ---------------------------------------------------------------------------
 * /scalp-hair-concerns/ (P2-07, Phase 2 build pack): Scalp & Hair Concerns,
 * the hub of the concern articles. PRIVATE REVIEW (launch phase 3,
 * src/content/launch.ts).
 *
 *   1. Introduction: the treatment and location pages' split hero
 *      (SplitHero.tsx), the whole screen as theirs (concern-pages.css).
 *   2. Choose a concern: two reading paths, each one photograph with no
 *      frame (it runs to the screen's edge and eases into the cream beside
 *      the words), the visitor's own words, a line more, and the link to
 *      that concern's article. The photograph changes sides from one row
 *      to the next; on phones each row is its photograph, edge to edge,
 *      then its words.
 *   3. Something else on your mind?: the homepage's closing invitation
 *      (FinalRitual.tsx), here to the first visit.
 *   Then the footer.
 *
 * The homepage's own concern section (src/sections/Concerns.tsx) is not
 * used or changed.
 *
 * A link to an article that is not live is drawn by the site's own
 * availability logic (routes.ts, linkProps): shown, greyed, not a link.
 *
 * Copy, photographs and links: src/content/concernPages.ts.
 * Styles: src/styles/concern-pages.css.
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { SplitHero } from "@/components/SplitHero";
import { useTrialReveal } from "@/components/TrialCollection";
import { concernsHub as page, type ConcernPath } from "@/content/concernPages";
import { linkProps } from "@/content/routes";
import { RowPhoto } from "@/sections/concerns/RowPhoto";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

function PathRow({ path, flip }: { path: ConcernPath; flip: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  // Once, as the row comes into view (reduced motion: simply there).
  useTrialReveal(ref);
  return (
    <li ref={ref} className={flip ? "shc-row shc-row--flip" : "shc-row"}>
      <RowPhoto photo={path.photo} />
      <div className="shc-row-copy">
        {/* The words, one group at the mobile copy width; the link is not
            held to it. */}
        <div className="shc-words">
          <h3 className="shc-row-quote">{path.quote}</h3>
          <p className="shc-row-text">{path.body}</p>
        </div>
        <a className="session-detail-link shc-row-link" {...linkProps(path.link.href)}>
          {path.link.label} <Arrow />
        </a>
      </div>
    </li>
  );
}

export function ConcernsHubPage() {
  const { hero, paths, closing } = page;
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="shc">
        {/* 01 Introduction */}
        <SplitHero
          id="shc-h1"
          eyebrow={hero.eyebrow}
          title={hero.h1}
          lead={hero.lead}
          photo={hero.photo}
        />

        {/* 02 Choose a concern */}
        <section className="shc-paths" aria-labelledby="shc-paths-heading">
          <h2 className="hero-eyebrow shc-paths-heading" id="shc-paths-heading">
            {paths.heading}
          </h2>
          <ul className="shc-rows" role="list">
            {paths.items.map((path, index) => (
              <PathRow key={path.id} path={path} flip={index % 2 === 1} />
            ))}
          </ul>
        </section>

        {/* 03 Something else on your mind?: the homepage's closing
            invitation; with the footer beneath it, one continuous
            botanical ground (FinalRitual.tsx). */}
        <FinalRitual invitation={closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
