/* ---------------------------------------------------------------------------
 * Individual treatment: the shared close before the invitation, the same on
 * all four treatment pages and drawn with the site's own parts (the owner,
 * 19 December 2026: "format consistency"):
 *
 *   How much time?           photograph beside the words in First Visit's
 *                            How do I book? box (white, rounded, the sprig)
 *   In the press             the one feature about this treatment, where
 *                            the field guide has one (Waterfall, Advanced),
 *                            a deep green card in the reviews' section
 *   What guests say          the reviews by outlet (LocationReviews)
 *                            and three of the homepage's Google review cards
 *   Find KOMO in Singapore   the homepage's outlets (FindKomo), last, so
 *                            it fades into the invitation as on First Visit
 *
 * Words: src/content/individualTreatments.ts (VISIT_TIME, VISIT_RATING).
 * ------------------------------------------------------------------------- */
import { TREATMENT_PRESS, VISIT_TIME } from "@/content/individualTreatments";
import { FindKomo } from "@/sections/FindKomo";
import { PhotoBeside } from "@/sections/GuideParts";
import { LocationReviews } from "@/sections/LocationReviews";
import { MediaMentions } from "@/sections/MediaMentions";

/** Three of the homepage's Google reviews (the owner, 19 December 2026). */

export function TreatmentVisit({ id, withoutTime }: { id: string; withoutTime?: boolean }) {
  const press = TREATMENT_PRESS[id];
  return (
    <>
      {withoutTime ? null : (
      <div className="tt-visit-notes">
        <PhotoBeside
          heading={VISIT_TIME.heading}
          paragraphs={VISIT_TIME.paragraphs}
          photo={VISIT_TIME.photo}
          decor={
            /* First Visit's How do I book? box: the eucalyptus sprig at
               the box's lower right, cropped by its corner (the owner,
               21 December 2026). Decoration. */
            <img
              className="tt-visit-leaf"
              src="/images/first-visit/komo-eucalyptus-sprig.png"
              width={440}
              height={300}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          }
        />
      </div>
      )}
      {/* What guests say: the homepage's reviews by outlet, in place of
          the Orchard rating (the owner, 21 December 2026). In the press
          shares its section and ground, above its heading, with no band
          of its own (the owner, 23 December 2026: "background remove it
          should be together with in our guests words section"). */}
      {press ? (
        <div className="tt-visit-voices">
          <div className="tt-visit-press">
            <MediaMentions feature={press} />
          </div>
          <LocationReviews />
        </div>
      ) : (
        <LocationReviews />
      )}
      <FindKomo className="tt-visit-find" />
    </>
  );
}
