/* ---------------------------------------------------------------------------
 * Policy pages (Phase 03: P022 /privacy/, P023 /website-terms/, P024
 * /booking-terms/). PRIVATE REVIEW DRAFTS: served by the local development
 * server only, never built for the live site (src/content/routes.ts,
 * POLICY_PREVIEW).
 *
 * A plain reading page: the shared header and footer, the H1, an internal
 * review frame (the brief's outstanding facts, set apart from the copy),
 * then the brief's public copy in one reading column. Text links only; no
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

function ReviewNote({ page }: { page: Page }) {
  const { review } = page;
  return (
    <aside className="pol-review" aria-labelledby="pol-review-heading">
      <p className="pol-review-label">Internal review note · private preview only</p>
      <h2 className="pol-review-heading" id="pol-review-heading">
        {page.id}: not approved for publication
      </h2>
      <p>{review.status}</p>
      <p>{review.revision}</p>
      <p>
        <strong>{review.awaits}</strong>
      </p>

      <h3>Release dependencies</h3>
      <ul>
        {review.dependencies.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Required modules awaiting approved facts</h3>
      {review.modules.map((module) => (
        <dl key={module.module}>
          <div>
            <dt>Position</dt>
            <dd>{module.position}</dd>
          </div>
          <div>
            <dt>Proposed module</dt>
            <dd>{module.module}</dd>
          </div>
          <div>
            <dt>Dependency</dt>
            <dd>{module.dependency}</dd>
          </div>
          <div>
            <dt>Content needed</dt>
            <dd>{module.needed}</dd>
          </div>
        </dl>
      ))}

      <h3>Notes for review</h3>
      <ul>
        {review.notes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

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

          <ReviewNote page={page} />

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
