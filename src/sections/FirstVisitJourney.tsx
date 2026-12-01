/* ---------------------------------------------------------------------------
 * 05 Your first visit starts with a conversation
 *
 * A quieter pause after the product photograph, on solid soft-sage
 * surfaces: the consultation photograph and the heading lead, then the
 * existing first-visit journey (src/content/firstVisit.ts), from settling in
 * and looking at the scalp together to the wash and treatment.
 *
 * Carousel: one row of cards in a native horizontal scroller (swipe,
 * trackpad, scroll-snap). Each step's label sits above its card; the
 * photograph and description sit inside it. Previous / Next move one card
 * and are disabled at the ends. The page scrolls normally (no pinning).
 * Reduced motion: the carousel moves without smooth scrolling.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/Arrow";
import { visitPhotos } from "@/content/firstVisit";
import { images } from "@/content/images";

export const FIRST_VISIT_TITLE = "Your first visit starts with a conversation";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function FirstVisitJourney() {
  const id = useId();
  const trackRef = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setEdges({
        start: track.scrollLeft < 8,
        end: track.scrollLeft + track.clientWidth > track.scrollWidth - 8,
      });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".fv-step");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = (card?.offsetWidth ?? track.clientWidth) + gap;
    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
    });
  };

  return (
    <section id="first-visit" className="fv" aria-labelledby={`${id}-heading`}>
      <div className="fv-lead">
        <img
          className="fv-lead-photo"
          src={images.mirror.parting.src}
          alt={images.mirror.parting.alt}
          loading="lazy"
        />
        <h2 className="fv-heading" id={`${id}-heading`}>
          {FIRST_VISIT_TITLE}
        </h2>
      </div>

      <div className="fv-carousel">
        <ol className="fv-track" ref={trackRef} aria-label="Your first visit, step by step">
          {visitPhotos.map((photo, index) => (
            <li key={photo.caption} className="fv-step">
              <p className="fv-label">
                <span className="fv-number">{String(index + 1).padStart(2, "0")}</span>
                {photo.caption}
              </p>
              <div className="fv-card">
                <img className="fv-photo" src={photo.src} alt={photo.alt} loading="lazy" />
                <div className="fv-card-body">
                  <p>{photo.body}</p>
                  {photo.links?.some((link) => link.href) ? (
                    <ul className="fv-links">
                      {photo.links
                        .filter((link) => link.href)
                        .map((link) => (
                          <li key={link.label}>
                            <a className="session-detail-link" href={link.href!}>
                              {link.label} <Arrow />
                            </a>
                          </li>
                        ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="fv-controls">
          <button
            type="button"
            className="fv-control"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label="Previous step"
          >
            <Arrow />
          </button>
          <button
            type="button"
            className="fv-control"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label="Next step"
          >
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
