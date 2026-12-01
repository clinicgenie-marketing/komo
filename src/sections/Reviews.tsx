/* ---------------------------------------------------------------------------
 * 07 Google reviews
 *
 * On warm ivory, continuing Section 06: a centred heading, then up to three
 * reviews side by side as glass cards (one column on narrow screens). Each
 * card shows the reviewer, "Google review" with the Google mark, the stars
 * and the full review. "Read more reviews on Google" sits beneath.
 *
 * Content: src/content/reviews.ts. With no published review the section is
 * left out of production builds.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { Arrow } from "@/components/Arrow";
import { GoogleMark } from "@/components/GoogleMark";
import { Motif } from "@/components/Motif";
import { Stars } from "@/components/ui/glass-testimonial-swiper";
import {
  GOOGLE_LINK_LABEL,
  ORCHARD_GOOGLE_REVIEWS_URL,
  REVIEWS_HEADING,
  reviews,
} from "@/content/reviews";

// Initials on KOMO greens and stones (no stock faces for real reviewers).
const AVATARS = [
  "linear-gradient(135deg, #34463a, #5d7262)",
  "linear-gradient(135deg, #8a9a7c, #a6b29a)",
  "linear-gradient(135deg, #a8957c, #c9bcae)",
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

export function Reviews() {
  const id = useId();
  if (!reviews.length) return null;

  return (
    <section id="reviews" className="reviews" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="reviews-heading">
        <Motif name="sprig" className="motif-flank" flip />
        <span>{REVIEWS_HEADING}</span>
        <Motif name="sprig" className="motif-flank" />
      </h2>
      <ul className="reviews-grid" aria-label="Google reviews">
        {reviews.slice(0, 3).map((review, index) => (
          <li key={review.id} className="review-card glass-effect backdrop-blur-xl">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-base font-semibold text-white"
                  style={{ background: AVATARS[index % AVATARS.length] }}
                  aria-hidden="true"
                >
                  {initials(review.name)}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-card-foreground">{review.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Google review</p>
                </div>
              </div>
              <GoogleMark className="h-6 w-6 shrink-0" />
            </div>
            {review.rating ? <Stars rating={review.rating} /> : null}
            <blockquote className="text-lg leading-relaxed text-card-foreground/90">
              “{review.quote}”
            </blockquote>
          </li>
        ))}
      </ul>
      {/* No verified listing URL yet: shown without a destination. */}
      <a
        className="session-detail-link reviews-google"
        href={ORCHARD_GOOGLE_REVIEWS_URL ?? undefined}
        {...(ORCHARD_GOOGLE_REVIEWS_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {GOOGLE_LINK_LABEL} <Arrow />
      </a>
    </section>
  );
}
