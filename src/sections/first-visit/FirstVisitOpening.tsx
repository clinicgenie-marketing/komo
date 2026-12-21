/* ---------------------------------------------------------------------------
 * /first-visit/ opening (field guide W03), in the About page's opening
 * layout (the owner, 21 December 2026: "use the hero layout of about page,
 * where we have the title and subtitle, then the 3 image below, background
 * top corner has the leafs"):
 *
 *   the leaf in the upper-left corner, under the header (as About's)
 *   the H1 and the lead, centred (left-aligned on phones, as About's)
 *   "Choose a treatment", which glides to the three cards
 *   the guide's three matching treatment photos in a row, each named
 *
 * Replaces The First Invitation (FirstInvitation.tsx) on this page; that
 * composition is kept, and the split hero (SplitHero.tsx) still uses its
 * styles. Copy and photographs: src/content/firstVisitPage.ts (guideCopy).
 * Styles: src/styles/first-visit-opening.css.
 * ------------------------------------------------------------------------- */
import { Arrow } from "@/components/Arrow";
import type { ImageSlot } from "@/content/images";
import { mediaColor, mediaUrl, responsive } from "@/lib/media";
import "@/styles/first-visit-opening.css";

/** About's leaf (About.tsx, LEAF): its upper-left branch is the corner. */
const LEAF = "/images/backgrounds/leaf-ground-08-komo.png";

/** Each photograph's drawn width: a third of the row, or of a phone. */
const PHOTO_SIZES = "(max-width: 600px) 34vw, (max-width: 1280px) 33vw, 420px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export type FirstVisitOpeningCopy = {
  h1: string[];
  lead: string;
  action: { label: string; href: string };
  photos: { name: string; image: ImageSlot; focus: string }[];
};

export function FirstVisitOpening({ copy }: { copy: FirstVisitOpeningCopy }) {
  /** "Choose a treatment": the browser's own jump to the cards, made to
      glide for this one move (as The First Invitation's action). */
  const glide = () => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;
    const root = document.documentElement;
    root.style.scrollBehavior = "smooth";
    const done = () => {
      root.style.scrollBehavior = "";
      window.clearTimeout(timer);
      window.removeEventListener("scrollend", done);
    };
    const timer = window.setTimeout(done, 1600);
    window.addEventListener("scrollend", done);
  };

  return (
    <section className="fvo" aria-labelledby="fvp-h1" data-header-tone="dark">
      <div
        className="fvo-leaf"
        aria-hidden="true"
        style={{ backgroundImage: `url("${mediaUrl(LEAF, 1672, 1)}")` }}
      />
      {/* The header stays clear over the leaf while the page is at its top
          (SiteHeader: [data-header-clear]), as on About. */}
      <div className="fvo-top" data-header-clear="" aria-hidden="true" />

      <div className="fvo-copy">
        <h1 className="fvo-title" id="fvp-h1">
          {copy.h1.map((line, index) => (
            <span key={line}>
              {index > 0 && " "}
              {line}
            </span>
          ))}
        </h1>
        <p className="fvo-lead">{copy.lead}</p>
        <div className="fvo-action">
          <a className="session-request" href={copy.action.href} onClick={glide}>
            {copy.action.label} <Arrow down />
          </a>
        </div>
      </div>

      <ul className="fvo-photos">
        {copy.photos.map((photo, index) => (
          <li key={photo.name} className="fvo-photo">
            <figure>
              <div className="fvo-frame" style={{ backgroundColor: mediaColor(photo.image.src) }}>
                <img
                  {...responsive(photo.image.src, PHOTO_SIZES)}
                  alt={photo.image.alt}
                  style={{ objectPosition: photo.focus }}
                  // The first screen's photographs: fetched at once.
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </div>
              <figcaption>{photo.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
