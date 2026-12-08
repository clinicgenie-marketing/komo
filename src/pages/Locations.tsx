/* ---------------------------------------------------------------------------
 * /locations/ — the outlet directory (P017, Phase 02).
 *
 * A short introduction, then the three outlets as matching cards (LANDMARK
 * Orchard, One Holland Village, Great World) led by their photographs, a "Need
 * help choosing an outlet?" panel into the visit form, and the practical
 * note. Header and footer are the homepage's.
 *
 * The cards are informational in this pass: each outlet's own page is
 * Phase 03, so "View …" keeps its destination and renders as plain text
 * (src/content/routes.ts). Unverified details are shown as labelled review
 * notes, not as facts.
 *
 * Copy, outlets and links: src/content/locationsPage.ts.
 * Styles: src/styles/locations-page.css.
 * ------------------------------------------------------------------------- */
import { useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import { Motif } from "@/components/Motif";
import {
  type LocationOutlet,
  locationOutlets,
  locationsPage as page,
} from "@/content/locationsPage";
import { linkProps } from "@/content/routes";
import { mediaColor, responsive } from "@/lib/media";
import { PageHero } from "@/components/PageHero";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** How wide a card's photograph is drawn (locations-page.css). */
const PHOTO_SIZES = "(max-width: 860px) 100vw, 400px";

function OutletCard({ outlet }: { outlet: LocationOutlet }) {
  const headingId = `loc-${outlet.id}`;
  return (
    <li className="loc-card">
      <article aria-labelledby={headingId}>
        {outlet.photo ? (
          <div className="loc-photo" style={{ backgroundColor: mediaColor(outlet.photo.src) }}>
            <img
              {...responsive(outlet.photo.src, PHOTO_SIZES)}
              alt={outlet.photo.alt}
              style={{ objectPosition: outlet.focus }}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : (
          <div className="loc-photo loc-photo-missing">
            <Motif name="sprig" className="loc-photo-motif" />
            <p>{page.card.photoMissing}</p>
          </div>
        )}

        <div className="loc-card-body">
          <h2 className="loc-card-name" id={headingId}>
            {outlet.name}
          </h2>
          <p className="loc-card-title">{outlet.title}</p>
          {outlet.status ? <p className="loc-status">{outlet.status}</p> : null}
          <p className="loc-card-intro">{outlet.intro}</p>

          {outlet.address.length ? (
            <address className="loc-address">
              <span className="loc-label">{page.card.address}</span>
              {outlet.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
              {outlet.addressNote ? (
                <span className="loc-address-note">{outlet.addressNote}</span>
              ) : null}
            </address>
          ) : null}

          {outlet.whatsapp ? (
            <address className="loc-address">
              <span className="loc-label">{page.card.whatsapp}</span>
              <a
                className="loc-contact-link"
                href={outlet.whatsapp.href}
                target="_blank"
                rel="noreferrer"
              >
                {outlet.whatsapp.display}
              </a>
            </address>
          ) : null}

          {/* Getting here: closed until asked for, so the cards stay level. */}
          {outlet.routes.length ? (
            <details className="loc-routes">
              <summary>{page.card.gettingHere}</summary>
              <dl>
                {outlet.routes.map((route) => (
                  <div key={route.by}>
                    <dt>{route.by}</dt>
                    <dd>{route.text}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ) : null}

          {outlet.directions ? (
            <a
              className="session-detail-link"
              href={outlet.directions}
              target="_blank"
              rel="noreferrer"
            >
              {page.card.directions} <Arrow />
            </a>
          ) : null}

          <a className="session-detail-link" {...linkProps(outlet.detail.href)}>
            {outlet.detail.label} <Arrow />
          </a>

          {/* Internal review note: what is still to be confirmed. */}
          <div className="loc-review">
            {outlet.approved ? null : <p className="loc-review-tag">{page.card.held}</p>}
            <p className="loc-label">{page.card.awaiting}</p>
            <ul>
              {outlet.awaiting.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </li>
  );
}

export function LocationsPage() {
  // Arriving at /locations/#loc-<outlet> (P002's "See Orchard MRT and bus
  // directions"): the card does not exist until the page has rendered, so
  // the browser's own jump finds nothing. Go to it, its "Getting here" open.
  useEffect(() => {
    const target = decodeURIComponent(window.location.hash.slice(1));
    const heading = target ? document.getElementById(target) : null;
    if (!heading) return;
    const routes = heading.closest("article")?.querySelector<HTMLDetailsElement>(".loc-routes");
    if (routes) routes.open = true;
    heading.closest("article")?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="loc">
        {/* A. Introduce the directory */}
        <PageHero
          id="loc-h1"
          eyebrow={page.intro.heading}
          title={page.h1}
          lead={page.intro.body}
          image={page.intro.image}
          focus={page.intro.focus}
        />

        {/* B. The three outlets */}
        <ul className="loc-cards" aria-label={page.outletsLabel}>
          {locationOutlets.map((outlet) => (
            <OutletCard key={outlet.id} outlet={outlet} />
          ))}
        </ul>

        {/* C. Help choosing an outlet */}
        <section className="loc-help has-leaf-ground" aria-labelledby="loc-help-heading">
          <LeafGround image={7} />
          <div className="loc-help-inner">
            <h2 className="loc-title" id="loc-help-heading">
              {page.help.heading}
            </h2>
            <p className="loc-lead">{page.help.body}</p>
            <a className="session-request" {...linkProps(page.help.action.href)}>
              {page.help.action.label} <Arrow />
            </a>
          </div>
        </section>

        {/* D. Before you travel */}
        <section className="loc-travel" aria-labelledby="loc-travel-heading">
          <h2 className="loc-title" id="loc-travel-heading">
            {page.travel.heading}
          </h2>
          <div className="loc-travel-body">
            <ul className="loc-checks">
              {page.travel.checks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="session-detail-link" {...linkProps(page.travel.link.href)}>
              {page.travel.link.label} <Arrow />
            </a>
          </div>
        </section>
        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
