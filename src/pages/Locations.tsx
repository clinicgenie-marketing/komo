import type { CSSProperties } from "react";
/* ---------------------------------------------------------------------------
 * /locations/ — the outlet directory (P1-06, Phase 1).
 *
 * 06.01 the page's opening (H1 and its paragraph beside a photograph, in
 * the treatment pages' split hero); then The Destination Gallery V1.0 (the
 * owner's brief, 10 December 2026): the three outlets as one composition,
 * one photographed large with its name, status, address and links, all
 * three always in view in the navigator
 * (src/sections/DestinationGallery.tsx); then the closing invitation, here
 * to the first visit, with its prices once. Header and footer are the
 * homepage's.
 *
 * How to travel to an outlet is on that outlet's own page. Details not yet
 * confirmed (opening hours, telephone, Great World's unit and date) are
 * kept in the copy as internal notes and shown nowhere.
 *
 * The Phase 1 field guide (18 December 2026, W14) sets the order on the
 * English site: the opening with "Choose an outlet"; the gallery with the
 * two open outlets; Orchard's reviews and Great World, apart from the
 * choice; three short questions; the closing ("Ready to visit KOMO?").
 * Its short sections are rows of notes (src/components/LocationNotes.tsx).
 * The Chinese site keeps the earlier page until it is translated.
 *
 * Copy, outlets and links: src/content/locationsPage.ts.
 * Styles: src/styles/locations-page.css.
 * ------------------------------------------------------------------------- */
import { useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { GuestRating, PhotoBeside, QuestionList } from "@/sections/GuideParts";
import { SplitHero } from "@/components/SplitHero";
import { galleryOutlets as locationOutlets, locationsPage as page } from "@/content/locationsPage";
import { images } from "@/content/images";
import { HOLLAND_VILLAGE_PAGE, ORCHARD_PAGE } from "@/content/locationsPage";
import { linkProps } from "@/content/routes";
import { tr } from "@/content/i18n";
import { mediaColor, responsive } from "@/lib/media";
import { DestinationGallery } from "@/sections/DestinationGallery";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** Arriving at /locations/#loc-<outlet>: the gallery opens on that outlet. */
const outletInHash = () => {
  const target = decodeURIComponent(window.location.hash.slice(1));
  return locationOutlets.findIndex((outlet) => `loc-${outlet.id}` === target);
};

/** The field guide's opening (W14): "Two entrance photos with matching
    labels", the outlets' own storefront photographs (the owner, 21
    December 2026: "use existing"), each its outlet's page.
    The two KOMO signs at the same size and height, centred (the owner, 21
    December 2026): Orchard's sign centred by its focus; Holland Village's
    storefront zoomed in about the point that puts its sign where Orchard's is. */
const ENTRANCES: { name: string; href: string; image: typeof images.outlets.orchard; focus: string; zoom?: number; origin?: string }[] = [
  { name: "LANDMARK Orchard", href: ORCHARD_PAGE, image: images.outlets.orchard, focus: "74% 50%" },
  { name: "One Holland Village", href: HOLLAND_VILLAGE_PAGE, image: images.outlets.hollandVillage, focus: "50% 50%", zoom: 1.57, origin: "54.8% 76.7%" },
];

function Entrances() {
  return (
    <ul className="loc-entrances">
      {ENTRANCES.map((entrance) => (
        <li key={entrance.name}>
          <a {...linkProps(entrance.href)}>
            <span
              className="loc-entrance-photo"
              style={{ backgroundColor: mediaColor(entrance.image.src) }}
            >
              <img
                {...responsive(entrance.image.src, "(max-width: 860px) 45vw, 220px")}
                alt={entrance.image.alt}
                style={{
                  objectPosition: entrance.focus,
                  ...(entrance.zoom
                    ? ({ "--entrance-zoom": entrance.zoom, transformOrigin: entrance.origin } as CSSProperties)
                    : {}),
                }}
                decoding="async"
              />
            </span>
            <span className="loc-entrance-name">{tr(entrance.name)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LocationsPage() {
  const hashed = outletInHash();

  // The gallery does not exist until the page has rendered, so the
  // browser's own jump to #loc-<outlet> finds nothing: go to it.
  useEffect(() => {
    if (outletInHash() < 0) return;
    document
      .getElementById(page.gallery.id)
      ?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="loc">
        {/* 06.01: the treatment pages' split hero (SplitHero.tsx). */}
        <SplitHero
          id="loc-h1"
          eyebrow={page.h1}
          headingOn="eyebrow"
          title={page.title}
          lead={page.intro.body}
          photo={{ image: page.intro.image, focus: page.intro.focus }}
          aside={<Entrances />}
        >
          {page.intro.action ? (
            <a className="session-request" {...linkProps(page.intro.action.href)}>
              {page.intro.action.label} <Arrow />
            </a>
          ) : null}
        </SplitHero>

        {/* 06.02 to 06.04: the outlets ("Choose an outlet"; on the English
            site the two open ones). */}
        <DestinationGallery
          id={page.gallery.id}
          eyebrow={page.gallery.eyebrow}
          heading={page.gallery.heading}
          lead={page.gallery.lead}
          destinations={locationOutlets}
          initial={hashed < 0 ? page.gallery.initial : hashed}
          labels={page.gallery.labels}
        />

        {/* The field guide's: Orchard's reviews and the studio that is not
            open yet; then three questions. */}
        {page.notes ? (
          <div className="loc-parts">
            <GuestRating
              id={page.notes.reviews.id}
              heading={page.notes.reviews.heading}
              score={page.notes.reviews.score}
              count={page.notes.reviews.count}
              link={page.notes.reviews.link}
            />
            <PhotoBeside
              id={page.notes.comingSoon.id}
              heading={page.notes.comingSoon.heading}
              paragraphs={[page.notes.comingSoon.text]}
              photo={page.notes.comingSoon.photo}
            />
            <QuestionList
              items={page.notes.questions}
            />
          </div>
        ) : null}

        {/* The closing invitation ("Ready to visit KOMO?"; on the Chinese
            site the first visit, its prices once); with the footer beneath
            it, one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}

