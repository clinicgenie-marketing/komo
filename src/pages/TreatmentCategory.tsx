/* ---------------------------------------------------------------------------
 * A treatment category subpage, child of /treatments/ (P003): Scalp Care,
 * Deep Scalp Care, Scalp SPA or Hair Care.
 *
 * In each brief's order: the opening (breadcrumb, H1, introduction, over the
 * category's photograph, in the page hero's style), the comparison ("Sessions
 * at a glance": linked rows on a lightly tinted ground), one open section per
 * treatment (anchored heading, duration, description, any care options),
 * then "Plan your visit". Header, closing invitation and footer are the
 * site's.
 *
 * Copy, anchors and photographs: src/content/treatmentSubpages.ts.
 * Styles: src/styles/treatment-category-page.css (and .page-hero, index.css).
 * ------------------------------------------------------------------------- */
import { Fragment, useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { SUBPAGE_PARENT, SUBPAGE_VISIT, type TreatmentSubpage } from "@/content/treatmentSubpages";
import { linkProps } from "@/content/routes";
import { treatmentDetailLinks } from "@/content/treatmentsPage";
import { mediaColor, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { FaqSection } from "@/sections/GuideParts";
import { faqs, type FaqBlock } from "@/content/faqs";

import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

const CATEGORY_FAQS: Record<string, FaqBlock> = {
  "/treatments/scalp-care/": faqs.scalpCare,
  "/treatments/hair-care/": faqs.hairCare,
};

/** The opening photograph is drawn across the whole screen (as PageHero). */
const HERO_SIZES = "(max-width: 860px) 220vw, 100vw";

/** `**…**` in copy becomes semibold. */
function rich(text: string) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>,
    );
}

export function TreatmentCategoryPage({ page }: { page: TreatmentSubpage }) {
  // A direct load of /treatments/…/#anchor: the page is rendered after the
  // browser has looked for the anchor, so go to it once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="tc">
        {/* 1. Opening: breadcrumb, H1, introduction, photograph */}
        <section className="page-hero" aria-labelledby="tc-h1" data-header-tone="dark">
          <div className="page-hero-photo" style={{ backgroundColor: mediaColor(page.image.src) }}>
            <img
              {...responsive(page.image.src, HERO_SIZES)}
              alt={page.image.alt}
              style={page.focus ? { objectPosition: page.focus } : undefined}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="page-hero-shade" aria-hidden="true" />
          <div className="page-hero-copy">
            <nav className="tc-breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a {...linkProps(SUBPAGE_PARENT.href)}>{SUBPAGE_PARENT.label}</a>
                </li>
                <li aria-current="page">{page.h1}</li>
              </ol>
            </nav>
            <h1 className="page-hero-title" id="tc-h1">
              {page.h1}
            </h1>
            <p className="hero-lead">{page.intro}</p>
          </div>
        </section>

        {/* 2. Sessions at a glance */}
        <section className="tc-glance" aria-labelledby="tc-glance-heading">
          <div className="tc-glance-inner">
            <h2 className="tc-title" id="tc-glance-heading">
              {page.glance.heading}
            </h2>
            <table className="tc-table">
              <thead>
                <tr>
                  {page.glance.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.treatments.map((treatment) => (
                  <tr key={treatment.id}>
                    <th scope="row">
                      <a href={`#${treatment.id}`}>
                        {treatment.name} <Arrow down />
                      </a>
                    </th>
                    <td className="tc-table-duration">{treatment.duration}</td>
                    <td>{treatment.glance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. The treatments */}
        <div className="tc-treatments">
          {page.treatments.map((treatment) => (
            <section key={treatment.id} className="tc-treatment" aria-labelledby={treatment.id}>
              <div className="tc-treatment-head">
                <h2 className="tc-title" id={treatment.id}>
                  {treatment.name}
                </h2>
                {treatment.duration ? <p className="tc-duration">{treatment.duration}</p> : null}
              </div>
              <div className="tc-treatment-body">
                {treatment.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{rich(paragraph)}</p>
                ))}
                {treatment.options ? (
                  <>
                    <p className="tc-options-label">{treatment.options.label}</p>
                    <ul className="tc-options">
                      {treatment.options.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {/* The treatment's own page, where it has one (the same
                    links as the Treatments page). */}
                {treatmentDetailLinks[treatment.name] ? (
                  <a
                    className="session-detail-link tc-detail-link"
                    {...linkProps(treatmentDetailLinks[treatment.name].href)}
                  >
                    {treatmentDetailLinks[treatment.name].label} <Arrow />
                  </a>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        {/* 4. Plan your visit */}
        <section className="tc-plan" aria-labelledby="tc-plan-heading">
          <div className="tc-plan-inner">
            <h2 className="tc-title" id="tc-plan-heading">
              {page.plan.heading}
            </h2>
            <div>
              <p>{rich(page.plan.body)}</p>
              <a className="session-request" {...linkProps(SUBPAGE_VISIT.href)}>
                {SUBPAGE_VISIT.label} <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* The owner's FAQ document's questions (W05 Scalp Care, W08 Hair
            Care); the other categories have none. */}
        {CATEGORY_FAQS[page.route] ? <FaqSection block={CATEGORY_FAQS[page.route]} /> : null}

        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
