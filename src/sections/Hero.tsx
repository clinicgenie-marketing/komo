/* ---------------------------------------------------------------------------
 * 01 Hero: three photographs blended in place, scalp concerns, then mist
 * into Section 02.
 *
 * hero-1, hero-2 and hero-3 are the same scene (same camera, light, leaves
 * and wall) with the guest, basin and waterfall turning towards the viewer.
 * They are stacked in ONE `.hero-scene` box, so they stay registered for
 * every crop, and blended by scroll: each incoming photograph fades in over
 * the outgoing one, which stays fully opaque beneath it, so the stage
 * background never shows. No zoom, slide or cut.
 *
 * `.hero-persist` is a masked copy of hero-1 over the stack: the leaves
 * (upper left) and the left strip of wall and blurred plants. Those parts
 * are identical in all three frames, so holding one copy keeps them
 * perfectly still and free of flicker while the guest turns beneath.
 *
 * Arrival: hero-1 full screen; the H1 ("Care in Harmony", set as an eyebrow)
 * and the display line rise a short way as they fade in, then P1 and the two
 * actions. No idle motion.
 *
 * One scrubbed GSAP timeline over a CSS-sticky stage, measured in svh of
 * scroll (TRACK below; matches --hero-scroll in index.css). Scrub has a soft
 * lag so fast scrolling stays fluid; it reverses cleanly and holds any blend
 * where the visitor stops:
 *     0– 20  hold on hero-1; the scroll cue goes
 *    20–125  hero-1 → hero-2. The copy stays exactly where it is
 *   125–150  on hero-2, the copy gives way
 *   150–180  "The KOMO approach" (eyebrow, H2, copy, About link) rises in,
 *            in the same copy space
 *   180–265  hold on hero-2 with the approach copy, long enough to read
 *   245–350  hero-2 → hero-3; the approach copy fades out with it (265–330)
 *   350–505  hold on hero-3. Once hero-3 is fully in (by the scrubbed
 *            timeline, not the raw scroll), a 1.5 s delay, then the scalp
 *            dot, the connecting line and the three concern cards play in
 *            (timed, not scrubbed). Scrolling back before 350 reverses them.
 *            Scrolling down stops at 505 until all three cards are in and
 *            have been on screen for READ_MS, so the steam never starts
 *            over cards still arriving.
 *
 * Steam into Section 02 (src/lib/steam.ts; a transparent WebGL overlay
 * above both sections). Transition 430–930, i.e. 0–100 % of its own range:
 *   430–505  ( 0–15 %) hero-3 and the concerns hold
 *   505–605  (15–35 %) delicate vapour rises from the basin, lower right
 *   605–730  (35–60 %) it spreads right to left and upwards over the whole
 *            screen; the concerns, line and dot fade as it passes (640–700)
 *   730–780  (60–70 %) full cover. Beneath it, Section 02's stage (pinned
 *            over the hero, index.css) takes the screen (745–765)
 *   780–930  (70–100 %) the vapour lifts and thins from the bottom up,
 *            revealing Section 02. At 930 the hero releases, Section 02 is
 *            in place and its own scroll behaviour takes over
 *
 * Reduced motion: hero-1 with the H1 and P1, then hero-2 with the approach
 * copy, then hero-3 with the concerns, in normal flow; no steam. Section
 * 02 follows in flow.
 * ------------------------------------------------------------------------- */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Motif } from "@/components/Motif";
import { Arrow } from "@/components/Arrow";
import { approach } from "@/content/approach";
import { hero, heroConcerns } from "@/content/hero";
import { images } from "@/content/images";
import { Volume2, VolumeX } from "lucide-react";
import { setWaterfallLevel, startWaterfall, stopWaterfall } from "@/lib/waterfallSound";
import { createSteam, type Steam, type SteamInput } from "@/lib/steam";

/**
 * Opt-in waterfall ambience (src/lib/waterfallSound.ts). Off until the
 * visitor turns it on; once on, it is loudest in the hero and fades out as
 * the hero scrolls away (and back in on return).
 */
function SoundToggle({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Full while the hero fills the screen; fades over its last screen.
      const bottom = section.getBoundingClientRect().bottom;
      setWaterfallLevel((bottom - window.innerHeight * 0.15) / window.innerHeight);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      stopWaterfall();
    };
  }, [sectionRef]);

  return (
    <button
      type="button"
      className="hero-sound"
      aria-pressed={on}
      onClick={() => {
        if (on) stopWaterfall();
        else startWaterfall();
        setOn(!on);
      }}
    >
      {on ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
      <span>{on ? "Sound on" : "Sound off"}</span>
      <span className="visually-hidden">: waterfall ambience</span>
    </button>
  );
}

gsap.registerPlugin(ScrollTrigger);

/** Scroll length of the sequence in svh; keep in step with --hero-scroll. */
const TRACK = 930;
/** Timeline point where hero-3 is fully in and sharp (end of its blend). */
const THIRD_IN = 350;
/** Timeline point where the steam begins; the scroll holds here until the
    three concern cards are in (see the hold in the timeline effect). */
const STEAM_AT = 505;
/** Reading time after the last card lands, before the steam may begin. */
const READ_MS = 900;
/** Peak softness (SVG blur, px) of the subject while two frames cross. */
const SOFT = 4.5;

/**
 * Places the scalp dot on its anchor in the photograph's box and draws the
 * connecting line from it to the concern cards: across to the cards' right
 * edge when they sit beside her (desktop), down to their top when they sit
 * below (phones). Rerun whenever the layout changes.
 */
function useLineGeometry(sectionRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const blocks = Array.from(section.querySelectorAll<HTMLElement>(".hero-concerns"));
    const layout = () => {
      for (const block of blocks) {
        const box = block.parentElement;
        const anchor = box?.querySelector<HTMLElement>(".hero-dot-anchor");
        const dot = block.querySelector<HTMLElement>(".hero-dot");
        const list = block.querySelector<HTMLElement>(".hero-concern-list");
        const path = block.querySelector<SVGPathElement>(".hero-line path");
        if (!box || !anchor || !dot || !list || !path) continue;
        const origin = block.getBoundingClientRect();
        const a = anchor.getBoundingClientRect();
        const l = list.getBoundingClientRect();
        const dx = a.left + a.width / 2 - origin.left;
        const dy = a.top + a.height / 2 - origin.top;
        dot.style.left = `${dx}px`;
        dot.style.top = `${dy}px`;
        const left = l.left - origin.left;
        const right = l.right - origin.left;
        const top = l.top - origin.top;
        let d: string;
        if (right < dx - 40) {
          const ex = right + 12;
          const ey = top + l.height / 2;
          const w = dx - ex;
          d = `M${dx} ${dy} C${dx - w * 0.45} ${dy} ${ex + w * 0.35} ${ey} ${ex} ${ey}`;
        } else {
          // Cards below her (phones): arc out to the left of her face and
          // down onto the first card, never across her features.
          const ex = left + (right - left) / 6;
          const ey = top - 10;
          const h = ey - dy;
          d = `M${dx} ${dy} C${ex - 12} ${dy} ${ex - 12} ${dy + h * 0.55} ${ex} ${ey}`;
        }
        path.setAttribute("d", d);
      }
    };
    layout();
    const observer = new ResizeObserver(layout);
    for (const block of blocks) if (block.parentElement) observer.observe(block.parentElement);
    window.addEventListener("resize", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
    };
  });
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function useReducedMotionQuery() {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* -------------------------------- Section -------------------------------- */

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const still = useReducedMotionQuery();

  // Steam overlay (01.4). Created before the timeline below, which drives it.
  const steamCanvasRef = useRef<HTMLCanvasElement>(null);
  const steamInputRef = useRef<SteamInput>({ cover: 0, clear: 0 });
  const steamRef = useRef<Steam | null>(null);
  useLayoutEffect(() => {
    const canvas = steamCanvasRef.current;
    if (still || !canvas) return;
    const input = steamInputRef.current;
    steamRef.current =
      createSteam(canvas, input) ??
      // No WebGL: a soft layered cream veil, same scroll timing.
      {
        wake: () => {
          canvas.classList.add("is-fallback");
          const amount = Math.min(1, input.cover * 1.4) * (1 - input.clear);
          canvas.style.opacity = amount.toFixed(3);
          canvas.style.visibility = amount > 0.001 ? "visible" : "hidden";
        },
        dispose: () => {},
      };
    return () => {
      steamRef.current?.dispose();
      steamRef.current = null;
    };
  }, [still]);
  const dry = images.hero.dry;

  // 01.1 Arrival: H1 rises as it fades in, P1 follows beneath it.
  useLayoutEffect(() => {
    if (still) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.15 })
        .from(".hero-copy .hero-eyebrow", { opacity: 0, y: 12, duration: 0.8, ease: "power2.out" })
        .from(".hero-title", { opacity: 0, y: 26, duration: 0.95, ease: "power2.out" }, 0.1)
        .from(".hero-lead", { opacity: 0, y: 16, duration: 0.8, ease: "power2.out" }, 0.45)
        .from(".hero-actions", { opacity: 0, y: 12, duration: 0.8, ease: "power2.out" }, 0.7)
        // The scroll cue arrives last, settling down into place.
        .from(".hero-scroll-in", { opacity: 0, y: -10, duration: 0.7, ease: "power2.out" }, 1.1);
      // Then a slight, endless bounce: down and back, soft at both ends.
      gsap.to(".hero-scroll", {
        y: 8,
        duration: 0.9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.8,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [still]);

  // 01.2 Three photographs blended in place, scrubbed by scroll.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (still || !section) return;
    const ctx = gsap.context(() => {
      const wet = section.querySelector<HTMLElement>(".hero-photo-wet");
      const second = section.querySelector<HTMLElement>(".hero-photo-second");
      const third = section.querySelector<HTMLElement>(".hero-photo-third");
      const copy = section.querySelector<HTMLElement>(".hero-copy");
      const approachCopy = section.querySelector<HTMLElement>(".hero-approach");
      const concerns = section.querySelector<HTMLElement>(".hero-concerns");
      const cue = section.querySelector<HTMLElement>(".hero-scroll");
      // Section 02's pinned stage lives in that section; the steam hides the
      // moment it takes the screen.
      const nextStage = document.querySelector<HTMLElement>(".concerns-stage");

      const tl = gsap.timeline({ defaults: { ease: "none" } });

      // Water reaches the hairline, top-down from the fixture (dry frame only).
      if (wet) tl.fromTo(wet, { "--water": "0%" }, { "--water": "130%", duration: 20 }, 0);

      // The scroll cue goes as soon as the visitor starts scrolling (and comes
      // back at the top). Opacity only: its y belongs to the bounce.
      if (cue) tl.to(cue, { opacity: 0, duration: 12 }, 2);

      // hero-1 → hero-2 → hero-3: each fades in over the last, which stays
      // opaque beneath it. autoAlpha hides a layer completely (and from the
      // header's brightness check) while it is not showing.
      //
      // Her head moves between frames, so a plain crossfade would show two
      // faces. Each blend is a focus pull instead: the subject layer softens
      // (SVG blur, edges duplicated so nothing shows at the frame edge), the
      // photographs cross while it is soft, then it sharpens on the new
      // frame. The leaves and left edge (.hero-persist) stay sharp throughout.
      const soften = section.querySelector<SVGFEGaussianBlurElement>("#hero-soften feGaussianBlur");
      const subject = section.querySelector<HTMLElement>(".hero-subject");
      const focus = { blur: 0 };
      const applyFocus = () => {
        if (!soften || !subject) return;
        soften.setAttribute("stdDeviation", focus.blur.toFixed(2));
        subject.style.filter = focus.blur > 0.05 ? "url(#hero-soften)" : "";
      };
      const blend = (layer: HTMLElement | null, at: number) => {
        tl.to(focus, { blur: SOFT, duration: 32, ease: "sine.inOut", onUpdate: applyFocus }, at)
          .to(focus, { blur: 0, duration: 32, ease: "sine.inOut", onUpdate: applyFocus }, at + 73);
        if (layer) {
          tl.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 55, ease: "sine.inOut" }, at + 25);
        }
      };
      blend(second, 20); // 20–125
      blend(third, 245); // 245–350

      // The copy holds through hero-1 → hero-2. Landed on hero-2, it gives
      // way to the approach copy (same copy space), which holds long enough
      // to read, then fades as hero-3 crosses in. autoAlpha keeps hidden
      // links out of reach.
      if (copy) tl.to(copy, { autoAlpha: 0, y: -10, duration: 25, ease: "power1.in" }, 125);
      if (approachCopy) {
        tl.fromTo(
          approachCopy,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 30, ease: "power1.out" },
          150,
        ).to(approachCopy, { autoAlpha: 0, duration: 65, ease: "power1.inOut" }, 265);
      }

      // Steam into Section 02, scrubbed like everything else. The overlay
      // reads `steamInput` every frame; waking it keeps the ambient drift
      // running only while vapour is on screen.
      const steamInput = steamInputRef.current;
      const wakeSteam = () => steamRef.current?.wake();
      tl.to(steamInput, { cover: 0.35, duration: 100, ease: "none", onUpdate: wakeSteam }, 505)
        .to(steamInput, { cover: 1, duration: 125, ease: "sine.inOut", onUpdate: wakeSteam }, 605)
        .to(steamInput, { clear: 1, duration: 150, ease: "sine.inOut", onUpdate: wakeSteam }, 780);

      // The concerns, line and dot fade as the vapour passes over them.
      if (concerns) tl.to(concerns, { autoAlpha: 0, duration: 60, ease: "sine.inOut" }, 640);

      // At full cover, Section 02 takes the screen beneath the steam.
      if (nextStage) {
        tl.fromTo(nextStage, { autoAlpha: 0 }, { autoAlpha: 1, duration: 20 }, 745);
      }
      tl.set({}, {}, TRACK);

      // Scalp dot → line → cards: timed, started 1.5 s after hero-3 is in.
      const reveal = gsap.timeline({ paused: true });
      reveal
        .fromTo(
          ".hero-dot",
          { autoAlpha: 0, scale: 0 },
          { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(2.2)" },
        )
        .fromTo(
          ".hero-line path",
          { strokeDashoffset: 1, autoAlpha: 1 },
          { strokeDashoffset: 0, duration: 0.75, ease: "power2.inOut" },
          0.3,
        )
        .fromTo(
          ".hero-concern",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.16, ease: "power2.out" },
          0.85,
        );

      // The steam waits for the concerns: scrolling down holds just before
      // the steam begins until all three cards are in, plus READ_MS to take
      // them in. Scrolling up always works; above hero-3 the hold re-arms.
      let ready = false;
      let readyTimer: gsap.core.Tween | null = null;
      reveal.eventCallback("onComplete", () => {
        readyTimer?.kill();
        readyTimer = gsap.delayedCall(READ_MS / 1000, () => {
          ready = true;
        });
      });

      let wait: gsap.core.Tween | null = null;
      let shown = false;
      tl.eventCallback("onUpdate", () => {
        const inThird = tl.time() >= THIRD_IN;
        if (inThird === shown) return;
        shown = inThird;
        wait?.kill();
        if (inThird) {
          wait = gsap.delayedCall(1.5, () => {
            reveal.timeScale(1).play();
          });
        } else {
          ready = false;
          readyTimer?.kill();
          reveal.timeScale(2.5).reverse();
        }
      });

      const trigger = ScrollTrigger.create({
        animation: tl,
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        // Gentle interpolation: a sudden flick of the wheel is eased out.
        scrub: 0.9,
        invalidateOnRefresh: true,
      });

      // Scroll position where the steam begins (timeline time STEAM_AT).
      // A few steps short of it, so not a wisp shows while the hold is on.
      const holdY = () =>
        trigger.start + ((STEAM_AT - 6) / TRACK) * (trigger.end - trigger.start);
      const held = () => !ready && window.scrollY >= holdY() - 1;
      let lastY: number | null = null;
      const onScroll = () => {
        const y = window.scrollY;
        const limit = holdY();
        // Only a pass that crosses the hold from above is held (not a
        // reload or a link that lands further down).
        if (!ready && lastY !== null && lastY <= limit + 2 && y > limit + 1) {
          window.scrollTo({ top: limit, behavior: "instant" });
        }
        lastY = window.scrollY;
      };
      const onWheel = (event: WheelEvent) => {
        if (event.deltaY > 0 && held()) event.preventDefault();
      };
      let touchY = 0;
      const onTouchStart = (event: TouchEvent) => {
        touchY = event.touches[0]?.clientY ?? 0;
      };
      const onTouchMove = (event: TouchEvent) => {
        // Finger moving up = page scrolling down.
        if ((event.touches[0]?.clientY ?? 0) < touchY && held()) event.preventDefault();
      };
      const DOWN_KEYS = new Set(["ArrowDown", "PageDown", "End", " ", "Spacebar"]);
      const onKey = (event: KeyboardEvent) => {
        if (DOWN_KEYS.has(event.key) && !event.shiftKey && held()) event.preventDefault();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("keydown", onKey);
      onScroll();
      return () => {
        readyTimer?.kill();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKey);
      };
    }, section);
    return () => ctx.revert();
  }, [still]);

  // 01.3 The connecting line, from the scalp dot to the concern cards.
  useLineGeometry(sectionRef);

  const concernsBlock = (
    <div className="hero-concerns">
      <svg className="hero-line" aria-hidden="true">
        <path pathLength={1} />
      </svg>
      {/* On her scalp, positioned in the photograph's own box (see CSS). */}
      <span className="hero-dot" aria-hidden="true" />
      <div className="hero-concern-list">
        <p className="visually-hidden">{heroConcerns.label}</p>
        <ul>
          {heroConcerns.cards.map((card, index) => (
            <li className="hero-concern" key={card.title}>
              <span className="hero-concern-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="hero-concern-title">{card.title}</p>
              <p className="hero-concern-body">{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const approachBlock = (
    <div className="hero-approach">
      <p className="hero-eyebrow">{approach.eyebrow}</p>
      <h2 className="hero-h2" id="approach-heading">
        {/* Two lines, broken after the comma. */}
        {approach.h2.split(/(?<=,)\s+/).map((line) => (
          <span className="hero-h2-line" key={line}>
            {line}
          </span>
        ))}
      </h2>
      {approach.body.map((paragraph) => (
        <p className="hero-approach-body" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <a className="hero-approach-link" href={approach.link.href}>
        {approach.link.label} <Arrow />
      </a>
    </div>
  );

  const thirdScene = (
    <div className="hero-scene">
      <img
        className="hero-photo"
        src={images.hero.third.src}
        alt={images.hero.third.alt}
        loading="lazy"
      />
      <span className="hero-dot-anchor" aria-hidden="true" />
    </div>
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className={`hero ${still ? "is-still" : "is-scrubbed"}`}
      aria-labelledby="hero-heading"
    >
      <div className="hero-stage">
        <div className="hero-scene">
          {dry ? (
            <>
              <img className="hero-photo" src={dry.src} alt={dry.alt} fetchPriority="high" />
              <img
                className="hero-photo hero-photo-wet"
                src={images.hero.first.src}
                alt=""
                aria-hidden="true"
              />
            </>
          ) : (
            <img
              className="hero-photo"
              src={images.hero.first.src}
              alt={images.hero.first.alt}
              fetchPriority="high"
            />
          )}
          {still ? null : (
            <>
              <div className="hero-subject">
                <img
                  className="hero-photo"
                  src={images.hero.first.src}
                  alt=""
                  aria-hidden="true"
                />
                <img
                  className="hero-photo hero-photo-second"
                  src={images.hero.second.src}
                  alt=""
                  aria-hidden="true"
                />
                <img
                  className="hero-photo hero-photo-third"
                  src={images.hero.third.src}
                  alt={images.hero.third.alt}
                />
              </div>
              {/* The still parts of the scene, held from hero-1. */}
              <img
                className="hero-photo hero-persist"
                src={images.hero.first.src}
                alt=""
                aria-hidden="true"
              />
              <span className="hero-dot-anchor" aria-hidden="true" />
            </>
          )}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        {still ? null : (
          <svg className="hero-filters" aria-hidden="true" focusable="false">
            <filter id="hero-soften" x="0" y="0" width="100%" height="100%">
              <feGaussianBlur stdDeviation="0" edgeMode="duplicate" />
            </filter>
          </svg>
        )}
        {still ? null : concernsBlock}
        <div className="hero-copy">
          <h1 className="hero-eyebrow" id="hero-heading">
            {hero.h1}
          </h1>
          <p className="hero-title">{hero.title}</p>
          <p className="hero-lead">{hero.lead}</p>
          <div className="hero-actions">
            <a className="session-request hero-primary" href={hero.primary.href}>
              {hero.primary.label} <Arrow />
            </a>
            <a className="session-detail-link hero-secondary" href={hero.secondary.href}>
              {hero.secondary.label} <Arrow />
            </a>
          </div>
        </div>
        {/* 01b The KOMO approach: over hero-2, after the opening copy. */}
        {still ? null : approachBlock}
        {/* Scroll cue: the KOMO leaves, tips down, bouncing slightly. Three
            layers so the tweens never share a property: the outer one
            bounces (y) and fades on scroll (opacity), the inner one arrives
            (opacity, y), and the leaves themselves are turned in CSS. */}
        <div className="hero-scroll" aria-hidden="true">
          <div className="hero-scroll-in">
            <Motif name="leaves" className="hero-scroll-leaf" />
          </div>
        </div>
        <SoundToggle sectionRef={sectionRef} />
      </div>
      {/* The steam sits above both sections (and below the header), so it
          lives outside the hero's stacking context. Never takes pointer
          events. */}
      {still
        ? null
        : createPortal(
            <canvas className="hero-steam" ref={steamCanvasRef} aria-hidden="true" />,
            document.body,
          )}
      {/* Reduced motion: hero-2 with the approach copy, then hero-3 with the
          concerns, follow in normal flow. */}
      {still ? (
        <>
          <div className="hero-third">
            <div className="hero-scene">
              <img
                className="hero-photo"
                src={images.hero.second.src}
                alt={images.hero.second.alt}
                loading="lazy"
              />
            </div>
            <div className="hero-shade" aria-hidden="true" />
            {approachBlock}
          </div>
          <div className="hero-third">
            {thirdScene}
            <div className="hero-shade" aria-hidden="true" />
            {concernsBlock}
          </div>
        </>
      ) : null}
    </section>
  );
}
