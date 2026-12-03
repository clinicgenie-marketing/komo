/* ---------------------------------------------------------------------------
 * 08 The Final Ritual (design lock: KOMO – The Final Ritual V1.0)
 *
 * The homepage's closing invitation, between Google Reviews and the footer:
 * a deep botanical green field (no photograph), a centred two-line headline
 * and one Water Ritual CTA into the visit form.
 *
 *   01 Leaving the reviews   the reviews' ivory eases into botanical green
 *                            across the section's top (CSS gradient).
 *   02 Entering the sanctuary botanical framing fades in at the outer
 *                            edges.
 *   03 The invitation         eyebrow, headline lines, supporting copy rise
 *                            12-20px and fade in, 150ms apart (800ms each).
 *   04 The invitation to visit the CTA, then the microcopy (600ms).
 *   05 The Water Ritual       hover or keyboard focus: the shared button's
 *                            water rises, two or three rings spread from the
 *                            pill like a disturbance on still water.
 *   06 The seamless conclusion the section's foot blends into the footer's
 *                            forest charcoal; the footer wordmark closes.
 *
 * One IntersectionObserver marks the section revealed once (well before it
 * is fully in view), and CSS transitions do the rest. Without JavaScript,
 * or with reduced motion, everything is shown in its final state: the
 * hidden starting state applies only once the script has armed it.
 * No pinning, no scroll listeners, no animation loops.

 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef } from "react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { createWaterRipple } from "@/lib/waterRipple";

export function FinalRitual() {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const rippleRef = useRef<HTMLCanvasElement>(null);

  // Interactive water ripples over the green (src/lib/waterRipple.ts):
  // pointer movement draws them, a click or tap drops a larger one. Off
  // with reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = rippleRef.current;
    if (!section || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const water = createWaterRipple(section, canvas, { hint: true });
    return () => water.destroy();
  }, []);

  // Stage 01: the dawn runs from the middle of Google Reviews (its first
  // 60%, in index.css) into this section (the remaining 40%). Sized here at
  // the same rate as the reviews' share, so the blend never changes pace at
  // the join. Without the reviews, the CSS fallback length is used.
  useEffect(() => {
    const section = sectionRef.current;
    const reviews = section?.previousElementSibling;
    if (!section || !(reviews instanceof HTMLElement) || !reviews.classList.contains("reviews")) {
      return;
    }
    const size = () => {
      const share = (reviews.offsetHeight / 2) * (0.4 / 0.6);
      section.style.setProperty("--ritual-dawn", `${Math.round(Math.min(420, Math.max(120, share)))}px`);
    };
    size();
    const observer = new ResizeObserver(size);
    observer.observe(reviews);
    return () => {
      observer.disconnect();
      section.style.removeProperty("--ritual-dawn");
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    // Reduced motion (or no IntersectionObserver): the final state at once.
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    // Already on screen (a reload part-way down, an anchor link): no
    // entrance, so nothing visible ever disappears.
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    section.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        section.dataset.reveal = "shown";
        observer.disconnect();
      },
      // Starts as the section's top passes the lower fifth of the screen.
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ritual"
      aria-labelledby={`${id}-heading`}
      // Light header controls over the green.
      data-header-tone="light"
    >
      <div className="ritual-veil" aria-hidden="true" />
      <canvas className="ritual-water" ref={rippleRef} aria-hidden="true" />
      <Motif name="sprig" className="ritual-leaf ritual-leaf-start" />
      <Motif name="leaves" className="ritual-leaf ritual-leaf-end" flip />

      <div className="ritual-copy">
        <p className="ritual-eyebrow ritual-step" style={{ "--step": 0 } as React.CSSProperties}>
          A moment for you
        </p>
        <h2 className="ritual-heading" id={`${id}-heading`}>
          <span className="ritual-line ritual-step" style={{ "--step": 1 } as React.CSSProperties}>
            Let everything else
          </span>{" "}
          <span className="ritual-line ritual-step" style={{ "--step": 2 } as React.CSSProperties}>
            wait a little.
          </span>
        </h2>
        <div className="ritual-lead ritual-step" style={{ "--step": 3 } as React.CSSProperties}>
          <p>Warm water. Gentle touch. Thoughtful care.</p>
          <p>A moment that belongs entirely to you.</p>
        </div>
        <div className="ritual-action ritual-cta-step">
          <span className="ritual-ripples" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <a className="session-request ritual-cta" href="/first-visit/#visit-form">
            Request a visit <Arrow />
          </a>
        </div>
        <p className="ritual-micro ritual-micro-step">Visiting for the first time? We’ll guide you.</p>
      </div>
    </section>
  );
}
