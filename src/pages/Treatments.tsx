/* ---------------------------------------------------------------------------
 * /treatments/ — the Treatments overview (P003, Phase 02).
 *
 * Introduction; the catalogue, The Unfolding Collection (the five
 * categories as one gallery, each unfolding into its treatments:
 * src/sections/TreatmentCollection.tsx); then "Still deciding?" and the
 * practical note. Header and footer are the homepage's.
 *
 * Copy and links: src/content/treatmentsPage.ts. Menu data:
 * src/content/treatments.ts (shared with the homepage). Links to pages that
 * are not built yet render as plain text (src/content/routes.ts).
 * Styles: src/styles/treatments-page.css, and the catalogue's own,
 * src/styles/unfolding-collection.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import { treatmentsPage as page } from "@/content/treatmentsPage";
import { PageHero } from "@/components/PageHero";
import { Motif } from "@/components/Motif";
import { FinalRitual } from "@/sections/FinalRitual";
import { FaqSection } from "@/sections/GuideParts";
import { faqs } from "@/content/faqs";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { TreatmentCollection } from "@/sections/TreatmentCollection";

export function TreatmentsPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="tp">
        {/* A. Introduction */}
        <PageHero
          id="tp-h1"
          eyebrow={page.intro.heading}
          title={page.h1}
          lead={page.intro.body}
          image={page.intro.image}
          focus={page.intro.focus}
        >
          <a className="session-detail-link" {...linkProps(page.intro.help.href)}>
            {page.intro.help.label} <Arrow />
          </a>
        </PageHero>

        {/* B. The catalogue: The Unfolding Collection. */}
        <TreatmentCollection />

        {/* D. Help choosing */}
        {/* A rounded box, not the full width: the press box's soft sage,
            corners and faint stems (the owner, 21 December 2026). */}
        <section className="tp-deciding" aria-labelledby="tp-deciding-heading">
          <div className="tp-deciding-inner">
            <Motif name="leaves" className="press-stem press-stem-left" />
            <Motif name="corner" className="press-stem press-stem-right" />
            <h2 className="tp-section-title" id="tp-deciding-heading">
              {page.deciding.heading}
            </h2>
            <p className="tp-lead">{page.deciding.body}</p>
            <a className="session-request" {...linkProps(page.deciding.action.href)}>
              {page.deciding.action.label} <Arrow />
            </a>
          </div>
        </section>

        {/* E. Before arranging your visit */}
        <section className="tp-before" aria-labelledby="tp-before-heading">
          <h2 className="tp-section-title" id="tp-before-heading">
            {page.before.heading}
          </h2>
          <div className="tp-before-body">
            <p>{page.before.body}</p>
            <p className="tp-scope">{page.before.scope}</p>
            <ul className="tp-before-links">
              {/* The brand's button pair: the first filled, the rest outlined. */}
              {page.before.links.map((link, index) => (
                <li key={link.label}>
                  <a
                    className={
                      index === 0 ? "arrange-button" : "arrange-button arrange-button--outline"
                    }
                    {...linkProps(link.href)}
                  >
                    {link.label} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* The owner's FAQ document's questions (W04). */}
        <FaqSection block={faqs.treatments} />

        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
