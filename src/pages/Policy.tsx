/* ---------------------------------------------------------------------------
 * Policy pages (Phase 03: P022 /privacy/, P023 /website-terms/, P024
 * /booking-terms/). PRIVATE REVIEW DRAFTS: served by the local development
 * server only, never built for the live site (src/content/routes.ts,
 * POLICY_PREVIEW).
 *
 * A plain reading page: the shared header and footer, the H1, then the
 * brief's public copy in one reading column. Text links only; no
 * photograph and no entrance animation.
 *
 * Copy, links and review notes: src/content/policyPages.ts.
 * Styles: src/styles/policy-page.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import type { PolicyPage as Page } from "@/content/policyPages";
import { POLICY_PREVIEW, linkProps } from "@/content/routes";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

export function PolicyPage({ page }: { page: Page }) {
  // Defence in depth: these drafts are not build inputs, and render nothing
  // should one ever be bundled outside the private preview.
  if (!POLICY_PREVIEW) return null;
  const { closing } = page;
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="pol has-leaf-ground">
        <LeafGround image={8} className="leaf-ground-top" />
        <article className="pol-article" aria-labelledby="pol-h1">
          <h1 className="pol-h1" id="pol-h1">
            {page.h1}
          </h1>

          {/* The internal review box (the brief's outstanding facts) is no
              longer shown above the copy (the owner, 17 December 2026);
              its notes stay in src/content/policyPages.ts. */}

          {page.sections.map((section) => (
            <section key={section.heading} className="pol-section">
              <h2>{section.heading}</h2>
              {section.blocks.map((block) =>
                typeof block === "string" ? (
                  <p key={block}>{block}</p>
                ) : (
                  <p key={block.link} className="pol-link-line">
                    <a className="pol-link" {...linkProps(block.href)}>
                      {block.link} <Arrow />
                    </a>
                  </p>
                ),
              )}
            </section>
          ))}

          <nav className="pol-closing" aria-label="Related pages">
            {closing.primary ? (
              <a className="session-request" {...linkProps(closing.primary.href)}>
                {closing.primary.link} <Arrow />
              </a>
            ) : null}
            <ul>
              {closing.links.map((link) => (
                <li key={link.link}>
                  <a className="pol-link" {...linkProps(link.href)}>
                    {link.link} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
