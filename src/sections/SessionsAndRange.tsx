/* ---------------------------------------------------------------------------
 * 03 Individual sessions → 04 The product range, as one continuous scene.
 *
 * One pinned stage (.range-stage, sticky) sits behind both sections:
 *   - first the chosen treatment's photograph, full-bleed with the same
 *     focal point as its box in Section 02, so "entering the reflection"
 *     (src/lib/reflection.ts) lands on an identical picture;
 *   - then, scrubbed by scroll, a parallax lift: the treatment photograph
 *     is lifted away upwards (clipped from the bottom, the picture drifting
 *     more slowly) to reveal the one wide photograph of the KOMO range
 *     rising into place beneath, its crop easing to the full frame;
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
 * Hotspots (04): a compact glass panel with the product's name, its
 * approved description where one exists, and a link to its page; one at a
 * time. With a mouse or pen it opens on hover over the circle (after a
 * brief intent delay, so passing over a circle does not flash it) and
 * closes once the pointer has left both circle and panel, with a short
 * grace window to move into the panel. Touch: a tap toggles it. Keyboard:
 * Enter or Space toggles it. Escape or a click elsewhere closes it. Every
 * product category is linked in the list beneath.
 *
 * Reduced motion: no crossfade or crop change (the range photograph shows
 * directly in its own section), no entry animation.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/Arrow";
import { images } from "@/content/images";
import { SIZES, mediaUrl, responsive } from "@/lib/media";
import { productRange, rangeCategories, rangeProducts } from "@/content/productRange";
import {
  BACK_TO_TREATMENTS,
  SESSIONS_MISSING,
  treatmentById,
  type MenuSession,
} from "@/content/treatments";
import { REFLECTION_ENTERED, leaveReflection } from "@/lib/reflection";

/** Hotspot hover: intent delay before opening, grace window before closing (ms). */
const HOVER_OPEN_MS = 80;
const HOVER_CLOSE_MS = 220;
import { useTreatment } from "@/lib/treatmentChoice";
import {
  treatmentBox,
  treatmentPhoto,
  treatmentsRest,
  treatmentsScrollY,
} from "@/sections/Concerns";

gsap.registerPlugin(ScrollTrigger);

/** One session: its name, its duration where the menu gives one, and its
    focus or its options. Nothing else (no price, no further copy). */
const sessionItem = (session: MenuSession) => (
  <li key={session.name} className="session-choice">
    <h3 className="session-choice-name">{session.name}</h3>
    {session.minutes ? <p className="session-choice-time">{session.minutes} min</p> : null}
    {session.focus ? <p className="session-choice-body">{session.focus}</p> : null}
    {session.choice ? (
      <>
        <p className="session-choice-body">{session.choice.label}</p>
        <ul className="session-options">
          {session.choice.options.map((option) => (
            <li key={option}>{option}</li>
          ))}
        </ul>
      </>
    ) : null}
  </li>
);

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
  // Hover popover timing (mouse and pen only): open after a brief intent
  // delay; close after a grace window, cancelled on entering the panel.
  const hoverTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef<string>("mouse");
  const clearHover = () => window.clearTimeout(hoverTimer.current);
  const hoverOpen = (slug: string) => (event: React.PointerEvent) => {
    if (event.pointerType === "touch") return;
    clearHover();
    hoverTimer.current = window.setTimeout(() => setOpen(slug), HOVER_OPEN_MS);
  };
  const hoverClose = (event: React.PointerEvent) => {
    if (event.pointerType === "touch") return;
    clearHover();
    hoverTimer.current = window.setTimeout(() => setOpen(null), HOVER_CLOSE_MS);
  };
  useEffect(() => clearHover, []);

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
      // 0.00–0.62  parallax lift: the treatment photograph is lifted away
      // from the bottom up (its visible area clipped upwards at full speed)
      // while the picture itself drifts up more slowly; beneath it the
      // products scene rises into place at a third of the speed and its
      // photograph settles from 1.14 to the full frame. A soft shadow rides
      // just under the moving edge. Clip and transform only.
      const lift = { duration: 0.62, ease: "power1.inOut" };
      tl.fromTo(
        ".range-prev",
        { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0 },
        { clipPath: "inset(0% 0% 100% 0%)", yPercent: -22, ...lift },
        0,
      )
        // The edge sits at (1 - 1.22 x progress) of the screen height.
        .fromTo(".range-seam", { yPercent: 0 }, { yPercent: -122 * (100 / 18), ...lift }, 0)
        .fromTo(".range-seam", { opacity: 1 }, { opacity: 0, duration: 0.12 }, 0.5)
        .fromTo(
          ".range-frame",
          { y: () => window.innerHeight * 0.2 },
          { y: 0, duration: 0.7, ease: "sine.out" },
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
        .fromTo(
          ".range-spots, .range-list",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.15 },
          0.72,
        )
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
      // Leaving: once the pin lets go, the stage (one screen tall) scrolls
      // away with the page while the photograph, its hotspots and the
      // category row drift up more slowly inside it. Transform only, on
      // yPercent, so it never meets the entry's own `y` above.
      gsap.fromTo(
        ".range-frame",
        { yPercent: 0 },
        {
          yPercent: 22,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: pin,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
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

  // The photograph sits beneath the heading: its top is the heading's foot,
  // measured from the heading's real height (it wraps on narrow screens).
  useLayoutEffect(() => {
    const stage = pinRef.current?.querySelector<HTMLElement>(".range-stage");
    const head = stage?.querySelector<HTMLElement>(".range-head");
    if (!stage || !head) return;
    const chips = stage.querySelector<HTMLElement>(".range-chips");
    const set = () => {
      stage.style.setProperty("--range-top", `${head.offsetTop + head.offsetHeight + 20}px`);
      if (chips) stage.style.setProperty("--chips-h", `${chips.offsetHeight + 22}px`);
    };
    set();
    const observer = new ResizeObserver(set);
    observer.observe(head);
    observer.observe(stage);
    if (chips) observer.observe(chips);
    return () => observer.disconnect();
  }, []);

  // An open panel opens towards its own side of the screen (a bottle left
  // of centre opens to the left, right of centre to the right), falling
  // back to the other side only if it would not fit; and stays clear of the
  // heading and inside the screen. Set before paint.
  useLayoutEffect(() => {
    const panel = pinRef.current?.querySelector<HTMLElement>(".range-panel");
    const head = pinRef.current?.querySelector<HTMLElement>(".range-head");
    const list = pinRef.current?.querySelector<HTMLElement>(".range-list");
    if (list) delete list.dataset.covered;
    if (!panel || !head) return;
    panel.style.marginTop = panel.style.maxHeight = panel.style.overflowY = panel.style.width = "";
    const spot = pinRef.current?.querySelector<HTMLElement>(`[data-spot="${open}"]`);
    if (spot) {
      const s = spot.getBoundingClientRect();
      const x = s.left + s.width / 2;
      // Room beside the circle on each side (gap 26px, margin 12px).
      const room = { left: x - 38, right: window.innerWidth - x - 38 };
      let side: "left" | "right" = x < window.innerWidth / 2 ? "left" : "right";
      // Narrower screens: the panel narrows to its side's room (down to
      // 260px) rather than crossing to the other side.
      if (room[side] < 260) side = side === "left" ? "right" : "left";
      if (room[side] < panel.offsetWidth) panel.style.width = `${Math.max(240, room[side])}px`;
      panel.dataset.side = side;
    }
    const chips = pinRef.current?.querySelector<HTMLElement>(".range-chips");
    const chipsShown = chips && getComputedStyle(chips).display !== "none";
    const ceiling = window.innerHeight - 12;
    const rect = panel.getBoundingClientRect();
    // Phones: the category row sits beneath the product buttons, and the
    // panel beneath the row where it fits; on shorter screens it opens over
    // the row instead of running off the screen.
    const listBottom = chipsShown ? (list?.getBoundingClientRect().bottom ?? 0) : 0;
    const floor =
      Math.max(
        head.getBoundingClientRect().bottom,
        chipsShown ? chips.getBoundingClientRect().bottom : 0,
        listBottom + 12 + rect.height <= ceiling ? listBottom : 0,
      ) + 12;
    let shift = 0;
    if (rect.top < floor) shift = floor - rect.top;
    else if (rect.bottom > ceiling) shift = Math.max(floor - rect.top, ceiling - rect.bottom);
    if (shift) panel.style.marginTop = `${shift}px`;
    // Still too tall for the space (short phones): it scrolls inside.
    const top = rect.top + shift;
    if (top + rect.height > ceiling) {
      panel.style.maxHeight = `${Math.max(120, ceiling - top)}px`;
      panel.style.overflowY = "auto";
    }
    // The panel is drawn inside the photograph's layer, beneath the category
    // row: where the two meet, the row steps aside while the panel is open.
    if (list) {
      const p = panel.getBoundingClientRect();
      const l = list.getBoundingClientRect();
      if (p.bottom > l.top && p.top < l.bottom && p.right > l.left && p.left < l.right) {
        list.dataset.covered = "";
      }
    }
  }, [open]);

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
      if (!(event.target as Element).closest(".range-spot, .range-panel, .range-chip")) setOpen(null);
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
      fade: () => treatmentsRest(treatment.id),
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
            {...responsive(treatment.image.src, SIZES.full)}
            alt=""
            style={{ objectPosition: treatment.focus }}
            loading="lazy"
            decoding="async"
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
            <ul className="session-choices">{treatment.sessions.map(sessionItem)}</ul>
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
              /* Same sizes as the reflection's copy (reflection.ts), so
                 the zoom hands over to the very same, cached picture. */
              <img
                className="range-prev"
                {...responsive(treatment.image.src, SIZES.full)}
                alt=""
                style={{ objectPosition: treatment.focus }}
                loading="lazy"
                decoding="async"
              />
            )}
            {/* The soft shadow under the lifting edge (parallax lift). */}
            {still ? null : <div className="range-seam" aria-hidden="true" />}
            <div className="range-frame">
              <div className="range-zoom">
                <img
                  className="range-photo"
                  {...responsive(productRange.image.src, SIZES.full)}
                  alt={productRange.image.alt}
                  width={productRange.image.width}
                  height={productRange.image.height}
                  loading="lazy"
                  decoding="async"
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
                      onPointerEnter={hoverOpen(item.slug)}
                      onPointerLeave={hoverClose}
                      onPointerDown={(event) => {
                        lastPointer.current = event.pointerType;
                      }}
                      onClick={(event) => {
                        clearHover();
                        // A mouse click on a hovered circle keeps it open;
                        // touch and keyboard (detail 0) toggle it.
                        const mouse = event.detail > 0 && lastPointer.current !== "touch";
                        setOpen(mouse || open !== item.slug ? item.slug : null);
                      }}
                    >
                      <span aria-hidden="true" />
                    </button>
                  ))}
                  {openProduct ? (
                    <div
                      // Keyed by product: moving straight from one circle to
                      // another mounts a fresh box, so every box plays its
                      // push-in, not only the first.
                      key={openProduct.slug}
                      id={`${id}-panel`}
                      className="range-panel"
                      role="group"
                      aria-label={openProduct.name}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== "touch") clearHover();
                      }}
                      onPointerLeave={hoverClose}
                      data-vertical={openProduct.spot!.y > 0.6 ? "above" : "below"}
                      style={{
                        left: `${openProduct.spot!.x * 100}%`,
                        top: `${openProduct.spot!.y * 100}%`,
                      }}
                    >
                      <p className="range-panel-name">{openProduct.name}</p>
                      <p className="range-panel-meta">{openProduct.size}</p>
                      <p className="range-panel-body">{openProduct.description}</p>
                      <div className="range-panel-actions">
                        <a className="session-request" href={openProduct.href}>
                          View product <Arrow />
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
              {/* The product categories, over the plain floor at the foot of
                  the photograph (phones: beneath it). Inside the frame, so
                  the row travels with the photograph. */}
              <nav className="range-list" aria-label={productRange.listLabel}>
                <ul>
                  {rangeCategories.map((category) => (
                    <li key={category.id}>
                      <a href={category.href}>
                        {category.name} <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            {/* Hero 1's foliage, softly blurred, at the outer upper-left edge. */}
            <div
              className="range-foliage"
              aria-hidden="true"
              // Drawn at 300% of a box up to 340px wide, then blurred: a
              // 1024px derivative is indistinguishable from the original.
              style={{ backgroundImage: `url("${mediaUrl(images.hero.first.src, 1020, 1)}")` }}
            />
            {/* Phones: the bottles are too close together on the small
                photograph to tap reliably, so the pictured products are
                offered as buttons beneath it instead. */}
            <div className="range-chips" role="group" aria-label="Products in the photograph">
              {spotted.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className="range-chip"
                  aria-expanded={open === item.slug}
                  aria-controls={`${id}-panel`}
                  onClick={() => setOpen(open === item.slug ? null : item.slug)}
                >
                  {item.name}
                </button>
              ))}
            </div>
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
      </section>
    </div>
  );
}
