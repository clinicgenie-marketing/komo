/* ---------------------------------------------------------------------------
 * 05 Your KOMO Care Journey (restored), floating glass treatment
 *
 * The first-visit journey (src/content/firstVisit.ts): six steps, each with
 * its number and title above one frosted linen glass card that holds the
 * step's photograph (inset, never blurred) and its description.
 *
 * Background: warm ivory easing into botanical mist and back, with KOMO's
 * botanical line drawings at the outer edges, faintly visible through the
 * glass.
 *
 * Carousel: a native horizontal scroller (swipe, trackpad, scroll-snap),
 * plus drag-to-scroll with a mouse. Previous / Next move one card and are
 * disabled at the ends; a thin progress line shows the position. The next
 * card always peeks in. No pinning, no scroll locking.
 *
 * Hover (pointer devices, not while dragging): the glass brightens, a soft
 * botanical-green glow appears behind the card, a restrained sheen passes
 * once along the glass, the card lifts 3px and its photograph eases to
 * 1.02. Opacity and transform only. Reduced motion: no lift, sheen or
 * smooth scrolling.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { visitPhotos } from "@/content/firstVisit";
import { mediaColor, responsive } from "@/lib/media";

export const CARE_JOURNEY = {
  eyebrow: "The KOMO experience",
  title: "Your KOMO Care Journey",
  lead: "Thoughtful care, from the moment you arrive.",
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** Drawn width of a card's photograph (css px), for responsive images. */
const PHOTO_SIZES = "(max-width: 760px) 80vw, 380px";

export function CareJourney() {
  const id = useId();
  const trackRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Ends (for Previous / Next) and the progress line, on scroll and resize.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      setEdges({ start: track.scrollLeft < 8, end: track.scrollLeft > max - 8 });
      const fill = fillRef.current;
      if (fill) {
        const shown = Math.min(1, track.clientWidth / track.scrollWidth);
        const at = max > 0 ? track.scrollLeft / max : 0;
        fill.style.width = `${shown * 100}%`;
        // translateX in % of the fill's own width.
        fill.style.transform = `translateX(${((1 - shown) / shown) * at * 100}%)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Drag-to-scroll with a mouse (touch and trackpads scroll natively). A
  // drag of more than a few px suppresses the click that ends it, so links
  // inside the cards are not followed by accident.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;
    let startLeft = 0;
    let dragging = false;
    let moved = false;
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = event.clientX;
      startLeft = track.scrollLeft;
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        track.dataset.dragging = "";
        track.setPointerCapture(event.pointerId);
      }
      if (moved) track.scrollLeft = startLeft - dx;
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
      // Let scroll-snap settle the nearest card once the drag ends.
      delete track.dataset.dragging;
    };
    const onClick = (event: MouseEvent) => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
      }
    };
    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    track.addEventListener("click", onClick, true);
    return () => {
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      track.removeEventListener("click", onClick, true);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".care-step");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = (card?.offsetWidth ?? track.clientWidth) + gap;
    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth",
    });
  };

  return (
    <section id="first-visit" className="care" aria-labelledby={`${id}-heading`}>
      {/* Botanical line drawings at the outer edges, behind the cards. */}
      <Motif name="leaves" className="care-leaf care-leaf-start" />
      <Motif name="branch" className="care-leaf care-leaf-end" />

      <div className="care-inner">
        <header className="care-head">
          <p className="care-eyebrow">{CARE_JOURNEY.eyebrow}</p>
          <h2 className="care-heading" id={`${id}-heading`}>
            {CARE_JOURNEY.title}
          </h2>
          <p className="care-lead">{CARE_JOURNEY.lead}</p>
        </header>

        <ol className="care-track" ref={trackRef} aria-label="Your care journey, step by step">
          {visitPhotos.map((photo, index) => (
            <li key={photo.caption} className="care-step">
              <p className="care-label">
                <span className="care-number">{String(index + 1).padStart(2, "0")}</span>
                {photo.caption}
              </p>
              <div className="care-card">
                {/* Hover layers: the glass brightening, and one sheen. */}
                <span className="care-light" aria-hidden="true" />
                <span className="care-sheen-clip" aria-hidden="true">
                  <span className="care-sheen" />
                </span>
                <div className="care-photo-frame">
                  <img
                    className="care-photo"
                    {...responsive(photo.src, PHOTO_SIZES)}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ backgroundColor: mediaColor(photo.src) }}
                  />
                </div>
                <div className="care-body">
                  <p>{photo.body}</p>
                  {photo.links?.some((link) => link.href) ? (
                    <ul className="care-links">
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

        <div className="care-foot">
          <span className="care-progress" aria-hidden="true">
            <span className="care-progress-fill" ref={fillRef} />
          </span>
          <div className="fv-controls care-controls">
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
      </div>
    </section>
  );
}
