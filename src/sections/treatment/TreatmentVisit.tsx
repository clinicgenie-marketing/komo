/* ---------------------------------------------------------------------------
 * Individual treatment: the shared close before the invitation, the same on
 * all four treatment pages and drawn with the site's own parts (the owner,
 * 19 December 2026: "format consistency"):
 *
 *   In the press             the homepage's press box (MediaMentions) with
 *                            the one feature about this treatment, where
 *                            the field guide has one (Waterfall, Advanced)
 *   How much time?           photograph beside the words (PhotoBeside, as
 *                            First Visit's How do I book?)
 *   What guests say          the Orchard rating (GuestRating, as First Visit)
 *                            and three of the homepage's Google review cards
 *   Find KOMO in Singapore   the homepage's outlets (FindKomo), last, so
 *                            it fades into the invitation as on First Visit
 *
 * Words: src/content/individualTreatments.ts (VISIT_TIME, VISIT_RATING).
 * ------------------------------------------------------------------------- */
import { TREATMENT_PRESS, VISIT_RATING, VISIT_TIME } from "@/content/individualTreatments";
import { FindKomo } from "@/sections/FindKomo";
import { GuestRating, PhotoBeside } from "@/sections/GuideParts";
import { MediaMentions } from "@/sections/MediaMentions";
import { ReviewCardBody, shownReviews } from "@/sections/Reviews";

/** Three of the homepage's Google reviews (the owner, 19 December 2026). */
const QUOTES = shownReviews.slice(0, 3);

export function TreatmentVisit({ id }: { id: string }) {
  const press = TREATMENT_PRESS[id];
  return (
    <>
      {press ? (
        <div className="tt-visit-press">
          <MediaMentions feature={press} />
        </div>
      ) : null}
      <div className="tt-visit-notes">
        <PhotoBeside
          heading={VISIT_TIME.heading}
          paragraphs={VISIT_TIME.paragraphs}
          photo={VISIT_TIME.photo}
        />
      </div>
      <div className="tt-visit-notes tt-visit-rating">
        <GuestRating
          heading={VISIT_RATING.heading}
          score={VISIT_RATING.rating.score}
          count={VISIT_RATING.rating.count}
          link={VISIT_RATING.link}
        />
        {QUOTES.length ? (
          <ul className="reviews-track tt-visit-quotes">
            {QUOTES.map((review) => (
              <li key={review.id} className="review-card">
                <ReviewCardBody review={review} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <FindKomo className="tt-visit-find" />
    </>
  );
}
