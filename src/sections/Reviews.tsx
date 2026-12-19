/* ---------------------------------------------------------------------------
 * 07 Google reviews — an auto-advancing carousel.
 *
 * Simple, solid review cards in a native horizontal scroller (one card on
 * phones, two side by side on wider screens). Each card shows the
 * reviewer, "Google review" with the Google mark, the stars and the
 * review's first paragraph.
 *
 * Advances one card every ADVANCE_MS, wrapping to the first. Previous, Next
 * and Pause / Play controls. It pauses while the pointer is over the
 * carousel or focus is inside it, and stops for good after a manual move or
 * the Pause button (Play resumes). Visitors who prefer reduced motion start
 * paused. Changes are announced politely only while it is not auto-playing.
 *
 * Content: src/content/reviews.ts (approved reviews; development builds show
 * labelled previews until they are supplied). With no published review the
 * section is left out of production builds.
 * ------------------------------------------------------------------------- */
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { Arrow } from "@/components/Arrow";
import { GoogleMark } from "@/components/GoogleMark";
import { Stars } from "@/components/ui/glass-testimonial-swiper";
import { REVIEWS_EYEBROW, REVIEWS_HEADING, reviews as allReviews, type GoogleReview } from "@/content/reviews";
import { PHASE1_HOME, home } from "@/content/home";
import { fill, ui } from "@/content/ui";

const ADVANCE_MS = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** English: the Phase 1 field guide's heading and line (Chinese: as
    before). Both: the family testimonial waits for its separate privacy
    review (field guide, trust page 89). */
const guide = PHASE1_HOME ? home.reviews : null;
export const shownReviews = allReviews.filter((review) => !home.reviews.held.includes(review.id));
const reviews = shownReviews;

/** A review's first paragraph only, so the cards stay compact. Where later
    paragraphs are left out, an ellipsis says so; the words are never changed. */
const firstParagraph = (quote: string) => {
  const [first, ...rest] = quote.split(/\n\s*\n/);
  return rest.length ? `${first.trim()} …` : first;
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

/** A review card's contents (the homepage's carousel, and the treatment
    pages' guest quotes, TreatmentVisit.tsx). */
export function ReviewCardBody({ review }: { review: GoogleReview }) {
  return (
    <>
      <div className="review-card-head">
        <span className="review-avatar" aria-hidden="true">
          {initials(review.name)}
        </span>
        <div>
          <h3 className="review-name">{review.name}</h3>
          <p className="review-source">Google review</p>
        </div>
        <GoogleMark className="review-google" />
      </div>
      {review.rating ? <Stars rating={review.rating} /> : null}
      <blockquote className="review-quote">“{firstParagraph(review.quote)}”</blockquote>
    </>
  );
}

export function Reviews() {
  const id = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = () => window.matchMedia(REDUCED_MOTION).matches;
  const [playing, setPlaying] = useState(() => !window.matchMedia(REDUCED_MOTION).matches);
  const [held, setHeld] = useState({ hover: false, focus: false });
  const [index, setIndex] = useState(0);

  const go = useCallback((next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    // The last position that still fills the view.
    const lastStart = cards.findIndex(
      (card) => card.offsetLeft + track.clientWidth >= track.scrollWidth - 2,
    );
    const max = lastStart < 0 ? cards.length - 1 : lastStart;
    const target = next > max ? 0 : next < 0 ? max : next;
    const left = cards[target].offsetLeft - cards[0].offsetLeft;
    if (reduced()) {
      track.scrollLeft = left;
    } else {
      // An eased glide rather than the browser's own smooth scroll; the
      // snap is held off while it runs so it cannot tug the cards.
      gsap.killTweensOf(track);
      track.style.scrollSnapType = "none";
      gsap.to(track, {
        scrollLeft: left,
        duration: 0.9,
        ease: "power3.inOut",
        onComplete: () => {
          track.style.scrollSnapType = "";
        },
      });
    }
    setIndex(target);
  }, []);

  // Keep the index in step with swipes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(track.children) as HTMLElement[];
        const left = track.scrollLeft + cards[0].offsetLeft;
        let nearest = 0;
        cards.forEach((card, i) => {
          if (Math.abs(card.offsetLeft - left) < Math.abs(cards[nearest].offsetLeft - left))
            nearest = i;
        });
        setIndex(nearest);
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Whether the reviews overflow the row (the controls and auto-advance
  // only matter then).
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const check = () => setScrollable(track.scrollWidth > track.clientWidth + 2);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // A soft, staggered fade-up as the section comes into view (once).
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced()) return;
    const cards = Array.from(track.children);
    gsap.set(cards, { autoAlpha: 0, y: 24 });
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        gsap.to(cards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power2.out",
          clearProps: "transform",
        });
      },
      { threshold: 0.25 },
    );
    observer.observe(track);
    return () => {
      observer.disconnect();
      gsap.set(cards, { clearProps: "all" });
    };
  }, []);

  const running = scrollable && playing && !held.hover && !held.focus;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => go(index + 1), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, go]);

  if (!reviews.length) return null;

  const manual = (next: number) => {
    setPlaying(false);
    go(next);
  };

  return (
    <section id="reviews" className="reviews" aria-labelledby={`${id}-heading`}>
      <p className="reviews-eyebrow">{REVIEWS_EYEBROW}</p>
      <h2 id={`${id}-heading`} className="reviews-heading">
        {guide ? guide.heading : REVIEWS_HEADING}
      </h2>
      {guide ? <p className="reviews-intro">{guide.intro}</p> : null}
      <div
        className="reviews-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label={ui.reviews.region}
        onPointerEnter={() => setHeld((h) => ({ ...h, hover: true }))}
        onPointerLeave={() => setHeld((h) => ({ ...h, hover: false }))}
        onFocus={() => setHeld((h) => ({ ...h, focus: true }))}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setHeld((h) => ({ ...h, focus: false }));
          }
        }}
        // A swipe on the cards counts as a manual move.
        onTouchStart={() => setPlaying(false)}
      >
        <ul className="reviews-track" ref={trackRef} aria-live={running ? "off" : "polite"}>
          {reviews.map((review, i) => (
            <li
              key={review.id}
              className="review-card"
              role="group"
              aria-roledescription="slide"
              aria-label={fill(ui.ofTotal, { n: i + 1, total: reviews.length })}
            >
              <ReviewCardBody review={review} />
            </li>
          ))}
        </ul>
        <div className="reviews-controls" hidden={!scrollable}>
          <button
            type="button"
            className="fv-control reviews-prev"
            onClick={() => manual(index - 1)}
            aria-label={ui.reviews.previous}
          >
            <Arrow />
          </button>
          <button
            type="button"
            className="fv-control"
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? ui.reviews.pause : ui.reviews.play}
          >
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="fv-control"
            onClick={() => manual(index + 1)}
            aria-label={ui.reviews.next}
          >
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
