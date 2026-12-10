/* ---------------------------------------------------------------------------
 * /locations/ — the outlet directory (P1-06, Phase 1).
 *
 * 06.01 the page's opening (H1 and its paragraph beside a photograph of the
 * Orchard outlet, in the treatment pages' split hero), then 06.02 to 06.04 as three matching cards (LANDMARK
 * Orchard, One Holland Village, Great World City) led by their photographs:
 * name and status, address and first-visit line, "Getting here" (MRT and
 * bus), "Get directions" and the card's own action. Header, closing
 * invitation and footer are the homepage's.
 *
 * Unverified details (opening hours, telephone) are labelled review notes,
 * shown in development and private builds only, never on the public site.
 *
 * Copy, outlets and links: src/content/locationsPage.ts.
 * Styles: src/styles/locations-page.css.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import { Motif } from "@/components/Motif";
import { Pin } from "@/components/Pin";
import {
  FIRST_VISIT_TRIALS,
  type LocationOutlet,
  locationOutlets,
  locationsPage as page,
} from "@/content/locationsPage";
import { SHOW_ALL_PAGES, linkProps } from "@/content/routes";
import { mediaColor, responsive } from "@/lib/media";
import { SplitHero } from "@/components/SplitHero";
import { useTrialReveal } from "@/components/TrialCollection";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { ui } from "@/content/ui";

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
          {/* H2: "LANDMARK Orchard · Accepting visit requests". The status
              is part of the heading, set as a quiet label beneath the name. */}
          <h2 className="loc-card-name" id={headingId}>
            {outlet.name}
            <span className="visually-hidden"> · </span>
            <span
              className="loc-status"
              data-open={outlet.comingSoon ? undefined : ""}
            >
              {outlet.status}
            </span>
          </h2>

          {/* The outlet at a glance: short labelled lines. */}
          <dl className="loc-facts">
            <div>
              <dt>{ui.locations.address}</dt>
              <dd>
                {outlet.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt>{ui.locations.findUs}</dt>
              <dd>{outlet.findUs}</dd>
            </div>
            {outlet.prices?.length ? (
              <div>
                <dt>{ui.locations.firstVisit}</dt>
                <dd>
                  <ul className="loc-offers">
                    {outlet.prices.map((item) => (
                      <li key={item.label}>
                        <a className="loc-offer" {...linkProps(FIRST_VISIT_TRIALS)}>
                          <span className="loc-offer-price">{item.price}</span>
                          <span className="loc-offer-label">
                            {item.label} <Arrow />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>

          {/* Getting here: closed until asked for, so the cards stay level. */}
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

          {outlet.directions ? (
            <a
              className="session-detail-link"
              href={outlet.directions}
              target="_blank"
              rel="noreferrer"
            >
              <Pin />
              {page.card.directions} <Arrow />
            </a>
          ) : (
            // No map link yet (Great World, coming soon): the same button,
            // shown but not clickable.
            <span className="session-detail-link loc-directions-off" aria-disabled="true">
              <Pin />
              {/* One label with its spoken note, so the pill spaces it as one
                  item (a separate hidden span took a gap of its own). */}
              <span>
                {page.card.directions}
                <span className="visually-hidden"> {page.card.directionsSoon}</span>
              </span>{" "}
              <Arrow />
            </span>
          )}

          <a className="session-request loc-card-action" {...linkProps(outlet.action.href)}>
            {outlet.action.label} <Arrow />
          </a>

          {/* Internal review note (review builds only): what is still to be
              confirmed. */}
          {SHOW_ALL_PAGES && outlet.awaiting.length ? (
            <div className="loc-review">
              <p className="loc-label">{page.card.awaiting}</p>
              <ul>
                {outlet.awaiting.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </li>
  );
}

export function LocationsPage() {
  // The three cards rise in turn as they come into view (once; never with
  // reduced motion or when already on screen): locations-page.css.
  const cardsRef = useRef<HTMLUListElement>(null);
  useTrialReveal(cardsRef);

  // Arriving at /locations/#loc-<outlet> (/first-visit/'s "See Orchard MRT
  // and bus directions"): the card does not exist until the page has
  // rendered, so the browser's own jump finds nothing. Go to it, its
  // "Getting here" open.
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
        {/* 06.01: the treatment pages' split hero (SplitHero.tsx). */}
        <SplitHero
          id="loc-h1"
          title={page.h1}
          lead={page.intro.body}
          photo={{ image: page.intro.image, focus: page.intro.focus }}
        />

        {/* 06.02 to 06.04: the three outlets, under the soft leaf ground
            (the homepage's Botanical Veil; the outlet pages' Getting here). */}
        <div className="loc-ground has-leaf-ground">
          <LeafGround image={8} />
          <ul className="loc-cards" ref={cardsRef} aria-label={page.outletsLabel}>
            {locationOutlets.map((outlet) => (
              <OutletCard key={outlet.id} outlet={outlet} />
            ))}
          </ul>
        </div>

        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
