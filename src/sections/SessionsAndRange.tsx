/* ---------------------------------------------------------------------------
 * 03 Individual sessions → 04 The product range, as one continuous scene.
 *
 * One pinned stage (.range-stage, sticky) sits behind both sections:
 *   - first the chosen treatment's photograph, full-bleed with the same
 *     focal point as its box in Section 02, so "entering the reflection"
 *     (src/lib/reflection.ts) lands on an identical picture;
 *   - then, scrubbed by scroll, it crossfades into the one wide photograph
 *     of the KOMO range while the crop eases from close to the full frame;
 *     a softly blurred sprig of Hero 1's foliage comes in at the outer
 *     upper-left edge, clear of every label; the heading, link and hotspots
 *     settle last.
 * Section 03's content (title, sessions, "Back to treatments") scrolls over
 * the stage on a lightly shaded glass panel; at least one screen tall, taller
 * when the content needs it. The product list follows beneath the stage in
 * normal flow. Both sections are adjacent: no blank band between them.
 *
 * Section 03 shows the treatment chosen in 02, or Scalp Care for a visitor
 * who scrolls on without choosing. Arriving through a box, the title and
 * sessions come in once the photograph has settled.
 *
 * Hotspots (04): tap, click, Enter or Space opens a compact glass panel with
 * the product's name, its approved description where one exists, and a link
 * to its page; one at a time; Escape or a click elsewhere closes it. Every
 * product, with or without a hotspot, is linked in the list beneath.
 *
 * Reduced motion: no crossfade or crop change (the range photograph shows
 * directly in its own section), no entry animation.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/Arrow";
import { VISIT_HREF } from "@/content/contact";
import { images } from "@/content/images";
import { productRange, rangeProducts } from "@/content/productRange";
import { requestLabel } from "@/content/sessions";
import { BACK_TO_TREATMENTS, SESSIONS_MISSING, treatmentById } from "@/content/treatments";
import { REFLECTION_ENTERED, leaveReflection } from "@/lib/reflection";
import { useTreatment } from "@/lib/treatmentChoice";
import { treatmentBox, treatmentPhoto, treatmentsScrollY } from "@/sections/Concerns";

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const spotted = rangeProducts.filter((item) => item.spot);

export function SessionsAndRange() {
  const id = useId();
  const still = useReducedMotion();
  const treatment = treatmentById(useTreatment());
  const journeyRef = useRef<HTMLDivElement>(null);
  const sessionsRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  // 03 → 04, scrubbed: the stage is pinned while Section 03 scrolls over it,
  // then crossfades into the range. The pin is as long as Section 03 plus
  // the crossfade and a short rest, measured from Section 03's real height.
  useLayoutEffect(() => {
    const journey = journeyRef.current;
    const sessions = sessionsRef.current;
    const pin = pinRef.current;
    if (still || !journey || !sessions || !pin) return;

    const size = () => {
      pin.style.setProperty("--sessions-h", `${sessions.offsetHeight}px`);
    };
    size();
    const observer = new ResizeObserver(() => {
      size();
      ScrollTrigger.refresh();
    });
    observer.observe(sessions);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      // 0.00–0.55  the photographs cross; the crop eases out to the full frame
      tl.fromTo(
        ".range-prev",
        { opacity: 1 },
        { opacity: 0, duration: 0.55, ease: "sine.inOut" },
        0,
      )
        .fromTo(
          ".range-frame",
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ease: "sine.inOut" },
          0,
        )
        .fromTo(".range-zoom", { scale: 1.14 }, { scale: 1, duration: 0.7, ease: "sine.out" }, 0)
        // 0.30–0.65  the foliage drifts in at the outer edge
        .fromTo(
          ".range-foliage",
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.35, ease: "sine.out" },
          0.3,
        )
        // 0.65–0.85  heading, link and hotspots settle once the photograph is in
        .fromTo(
          ".range-head",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.2, ease: "power1.out" },
          0.65,
        )
        .fromTo(".range-spots", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.72)
        .set({}, {}, 1);
      ScrollTrigger.create({
        animation: tl,
        trigger: sessions,
        // From Section 03's foot reaching two thirds down the screen, over
        // one and a half screens of scroll.
        start: "bottom 66%",
        end: () => `+=${window.innerHeight * 1.5}`,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onLeaveBack: () => setOpen(null),
      });
    }, journey);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [still]);

  // Arriving through a box: title and sessions come in after the photograph.
  useEffect(() => {
    if (still) return;
    const onEntered = () => {
      const panel = sessionsRef.current?.querySelector(".sessions-panel");
      if (!panel) return;
      // Opacity only: the title holds keyboard focus meanwhile.
      gsap.fromTo(
        panel.querySelectorAll(".sessions-back, .sessions-title, .session-choice"),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.25, ease: "power2.out" },
      );
    };
    window.addEventListener(REFLECTION_ENTERED, onEntered);
    return () => window.removeEventListener(REFLECTION_ENTERED, onEntered);
  }, [still]);

  // One hotspot panel at a time; Escape or a click elsewhere closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const spot = document.querySelector<HTMLButtonElement>(`[data-spot="${open}"]`);
      setOpen(null);
      spot?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!(event.target as Element).closest(".range-spot, .range-panel")) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const back = (event: React.MouseEvent) => {
    event.preventDefault();
    leaveReflection({
      src: treatment.image.src,
      focus: treatment.focus,
      targetY: treatmentsScrollY,
      photo: () => treatmentPhoto(treatment.id),
      focusTarget: () => treatmentBox(treatment.id),
    });
  };

  const openProduct = spotted.find((item) => item.slug === open);

  return (
    <div className={`journey ${still ? "is-still" : "is-scrubbed"}`} ref={journeyRef}>
      {/* 03 Individual sessions */}
      <section
        id="sessions"
        ref={sessionsRef}
        className="sessions-scene"
        aria-labelledby="sessions-heading"
      >
        {/* Reduced motion: the scene's photograph in its own section. */}
        {still ? (
          <img
            className="sessions-still-photo"
            src={treatment.image.src}
            alt=""
            style={{ objectPosition: treatment.focus }}
          />
        ) : null}
        <div className="sessions-panel">
          <a className="sessions-back" href="#concerns" onClick={back}>
            <Arrow /> {BACK_TO_TREATMENTS}
          </a>
          <h2 className="sessions-title" id="sessions-heading" tabIndex={-1}>
            {treatment.name}
          </h2>
          {treatment.sessions.length ? (
            <ul className="session-choices">
              {treatment.sessions.map((session) => (
                <li key={session.name} className="session-choice">
                  <h3 className="session-choice-name">{session.name}</h3>
                  <p className="session-choice-summary">{session.summary}</p>
                  <p className="session-choice-body">{session.body}</p>
                  {session.minutes ? (
                    <p className="session-choice-time">
                      Treatment time · {session.minutes} minutes
                    </p>
                  ) : null}
                  <div className="session-choice-actions">
                    <a className="session-request" href={VISIT_HREF}>
                      {requestLabel(session)} <Arrow />
                    </a>
                    {session.explore.href ? (
                      <a className="session-detail-link" href={session.explore.href}>
                        {session.explore.label} <Arrow />
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="session-choice-missing">{SESSIONS_MISSING}</p>
          )}
        </div>
      </section>

      {/* 04 The product range */}
      <section id="products" className="range" aria-labelledby={`${id}-range-heading`}>
        <div className="range-pin" ref={pinRef}>
          <div className="range-stage">
            {/* Section 03's scene: the chosen treatment, full-bleed. */}
            {still ? null : (
              <img
                className="range-prev"
                src={treatment.image.src}
                alt=""
                style={{ objectPosition: treatment.focus }}
              />
            )}
            <div className="range-frame">
              <div className="range-zoom">
                <img
                  className="range-photo"
                  src={productRange.image.src}
                  alt={productRange.image.alt}
                  width={productRange.image.width}
                  height={productRange.image.height}
                  loading="lazy"
                />
                <div className="range-spots">
                  {spotted.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="range-spot"
                      data-spot={item.slug}
                      style={{ left: `${item.spot!.x * 100}%`, top: `${item.spot!.y * 100}%` }}
                      aria-expanded={open === item.slug}
                      aria-controls={`${id}-panel`}
                      aria-label={item.name}
                      onClick={() => setOpen(open === item.slug ? null : item.slug)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  ))}
                  {openProduct ? (
                    <div
                      id={`${id}-panel`}
                      className="range-panel"
                      role="group"
                      aria-label={openProduct.name}
                      data-side={openProduct.spot!.x > 0.6 ? "left" : "right"}
                      data-vertical={openProduct.spot!.y > 0.6 ? "above" : "below"}
                      style={{
                        left: `${openProduct.spot!.x * 100}%`,
                        top: `${openProduct.spot!.y * 100}%`,
                      }}
                    >
                      <p className="range-panel-name">{openProduct.name}</p>
                      {openProduct.description ? (
                        <p className="range-panel-body">{openProduct.description}</p>
                      ) : null}
                      <a className="session-detail-link" href={openProduct.href}>
                        View product <Arrow />
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
            {/* Hero 1's foliage, softly blurred, at the outer upper-left edge. */}
            <div
              className="range-foliage"
              aria-hidden="true"
              style={{ backgroundImage: `url("${images.hero.first.src}")` }}
            />
            <div className="range-head">
              <h2 className="range-heading" id={`${id}-range-heading`}>
                {productRange.heading}
              </h2>
              <a className="session-detail-link" href={productRange.link.href}>
                {productRange.link.label} <Arrow />
              </a>
            </div>
          </div>
        </div>
        <nav className="range-list" aria-label={productRange.listLabel}>
          <ul>
            {rangeProducts.map((item) => (
              <li key={item.slug}>
                <a href={item.href}>
                  {item.name} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </div>
  );
}
