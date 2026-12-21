/* ---------------------------------------------------------------------------
 * What guests say, by outlet (the owner, 21 December 2026): the reviews
 * section's ground and cards, one card per outlet. Each card: the
 * storefront, the outlet's name, its own Google rating and count, then its
 * newest five-star review and the link to the listing. Great World, not
 * open yet: its building, "Coming soon" and a line, on a soft fern; no
 * stars and no placeholder review.
 *
 * Words: src/content/locationReviews.ts. Styles: location-reviews.css.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { GoogleMark } from "@/components/GoogleMark";
import { Stars } from "@/components/ui/glass-testimonial-swiper";
import { linkProps } from "@/content/routes";
import { locationReviews, locationReviewsCopy as copy } from "@/content/locationReviews";
import { mediaUrl, responsive } from "@/lib/media";
import "@/styles/location-reviews.css";

const FERN = "/images/backgrounds/leaf-ground-09.png";

export function LocationReviews({ id: anchor = "reviews" }: { id?: string } = {}) {
  const id = useId();
  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };
  return (
    <section id={anchor} className="reviews lr" aria-labelledby={`${id}-heading`}>
      <p className="reviews-eyebrow">{copy.eyebrow}</p>
      <h2 id={`${id}-heading`} className="reviews-heading">
        {copy.heading}
      </h2>
      <p className="reviews-intro">{copy.intro}</p>
      <ul className="lr-grid">
        {locationReviews.map((place) => (
          <li key={place.name} className={`review-card lr-card${place.soon ? " lr-card--soon" : ""}`}>
            <div className="lr-frame">
              <img
                className="lr-photo"
                {...responsive(place.photo.src, place.zoom ? "(max-width: 900px) 100vw, 600px" : "(max-width: 900px) 92vw, 400px")}
                alt={place.photo.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: place.focus, ...(place.zoom ? { transform: `scale(${place.zoom})`, transformOrigin: place.origin } : {}) }}
              />
            </div>
            <div className="lr-body">
              <h3 className="lr-name">
                {place.page ? (
                  <a className="lr-name-link" {...linkProps(place.page)}>
                    {place.name}
                  </a>
                ) : (
                  place.name
                )}
              </h3>
              {place.rating ? (
                <div className="lr-rating">
                  <Stars rating={place.rating.score} className="lr-stars" />
                  <span className="lr-count">({place.rating.count})</span>
                </div>
              ) : null}
              {place.review ? (
                <div className="lr-review">
                  <div className="lr-review-head">
                    <p className="lr-reviewer">{place.review.name}</p>
                    <GoogleMark className="review-google" />
                  </div>
                  <div className="lr-review-meta">
                    <Stars rating={place.review.score} className="lr-stars lr-stars--small" />
                    <span>· {copy.source}</span>
                  </div>
                  <blockquote className="review-quote">“{place.review.quote}”</blockquote>
                </div>
              ) : null}
              {place.soon ? (
                <div className="lr-soon">
                  <div className="lr-fern" aria-hidden="true" style={fern} />
                  <p className="lr-soon-label">{place.soon.label}</p>
                  <p className="lr-soon-text">{place.soon.text}</p>
                </div>
              ) : null}
              {place.link ? (
                <a className="lr-link" href={place.link.href} target="_blank" rel="noopener noreferrer">
                  <span>{place.link.label}</span> <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
