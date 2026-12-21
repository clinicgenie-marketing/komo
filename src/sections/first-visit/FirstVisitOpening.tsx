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
import type { ImageSlot } from "@/content/images";
import { mediaUrl } from "@/lib/media";
import "@/styles/first-visit-opening.css";

/** About's leaf (About.tsx, LEAF): its upper-left branch is the corner. */
const LEAF = "/images/backgrounds/leaf-ground-08-komo.png";

export type FirstVisitOpeningCopy = {
  h1: string[];
  lead: string;
  action?: { label: string; href: string };
  photos?: { name: string; image: ImageSlot; focus: string }[];
};

export function FirstVisitOpening({ copy }: { copy: FirstVisitOpeningCopy }) {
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
      </div>

      {/* The three photographs and "Choose a treatment" are gone: the
          cards just below say it (the owner, 21 December 2026). */}
    </section>
  );
}
