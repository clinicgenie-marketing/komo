/* ---------------------------------------------------------------------------
 * /treatments/ — the Treatments overview (P003, Phase 02).
 *
 * A quiet, scrolling page: introduction, the four categories as in-page
 * links, one section per category with its photograph and its treatments
 * (name, duration, focus or options: nothing else), then "Still deciding?"
 * and the practical note. Header and footer are the homepage's.
 *
 * Copy and links: src/content/treatmentsPage.ts. Menu data:
 * src/content/treatments.ts (shared with the homepage). Links to pages that
 * are not built yet render as plain text (src/content/routes.ts).
 * Styles: src/styles/treatments-page.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import type { MenuSession, Treatment } from "@/content/treatments";
import {
  treatmentCategories,
  treatmentDetailLinks,
  treatmentsPage as page,
} from "@/content/treatmentsPage";
import { mediaColor, responsive } from "@/lib/media";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** How wide the page's photographs are drawn (treatments-page.css). */
const PHOTO_SIZES = "(max-width: 860px) 100vw, 520px";

function Entry({ session }: { session: MenuSession }) {
  const detail = treatmentDetailLinks[session.name];
  return (
    <li className="tp-entry">
      <div className="tp-entry-head">
        <h3 className="tp-entry-name">{session.name}</h3>
        {session.minutes ? <p className="tp-entry-time">{session.minutes} min</p> : null}
      </div>
      {session.focus ? <p className="tp-entry-body">{session.focus}</p> : null}
      {session.choice ? (
        <>
          <p className="tp-entry-body">{session.choice.label}</p>
          <ul className="session-options">
            {session.choice.options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </>
      ) : null}
      {detail ? (
        <a className="session-detail-link tp-entry-link" {...linkProps(detail.href)}>
          {detail.label} <Arrow />
        </a>
      ) : null}
    </li>
  );
}

function Category({ category, flip }: { category: Treatment; flip: boolean }) {
  return (
    <section
      id={category.id}
      className="tp-category"
      data-flip={flip || undefined}
      aria-labelledby={`${category.id}-heading`}
    >
      <div className="tp-photo" style={{ backgroundColor: mediaColor(category.image.src) }}>
        <img
          {...responsive(category.image.src, PHOTO_SIZES)}
          alt={category.image.alt}
          style={{ objectPosition: category.focus }}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="tp-category-text">
        <h2 className="tp-category-title" id={`${category.id}-heading`}>
          {category.name}
        </h2>
        <ul className="tp-entries">
          {category.sessions.map((session) => (
            <Entry key={session.name} session={session} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TreatmentsPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="tp">
        {/* A. Introduction */}
        <section className="tp-intro" aria-labelledby="tp-h1">
          <div className="tp-intro-text">
            <h1 className="tp-h1" id="tp-h1">
              {page.h1}
            </h1>
            <h2 className="tp-intro-heading">{page.intro.heading}</h2>
            <p className="tp-lead">{page.intro.body}</p>
            <a className="session-detail-link" {...linkProps(page.intro.help.href)}>
              {page.intro.help.label} <Arrow />
            </a>
          </div>
          <div
            className="tp-photo tp-intro-photo"
            style={{ backgroundColor: mediaColor(page.intro.image.src) }}
          >
            <img
              {...responsive(page.intro.image.src, PHOTO_SIZES)}
              alt={page.intro.image.alt}
              style={{ objectPosition: page.intro.focus }}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          {/* B. Category navigation: beside the introduction, so the four
              categories are in view early (phones: before the photograph). */}
          <nav className="tp-nav" aria-label={page.navLabel}>
            <ul>
              {treatmentCategories.map((category) => (
                <li key={category.id}>
                  <a href={`#${category.id}`}>
                    {category.name} <Arrow down />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {/* C. The four categories */}
        <div className="tp-categories">
          {treatmentCategories.map((category, index) => (
            <Category key={category.id} category={category} flip={index % 2 === 1} />
          ))}
          <p className="tp-note">{page.timeNote}</p>
        </div>

        {/* D. Help choosing */}
        <section className="tp-deciding" aria-labelledby="tp-deciding-heading">
          <div className="tp-deciding-inner">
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
              {page.before.links.map((link) => (
                <li key={link.label}>
                  <a className="session-detail-link" {...linkProps(link.href)}>
                    {link.label} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
