/* ---------------------------------------------------------------------------
 * 01 Hero: two photographs, then mist into Section 02 (storyboard frames 01–03)
 *
 * Arrival: hero-1 shows at once, full screen. The H1 ("Care in Harmony", set
 * as an eyebrow) and the display line rise a short way as they fade in, then
 * P1 and the two actions beneath them. No idle motion: while the visitor pauses,
 * the scene rests.
 *
 * One scrubbed GSAP timeline over a CSS-sticky stage, tied to natural
 * scroll (reverses cleanly; the visitor can scroll on at any time):
 *   0.00–0.08  hold on hero-1 (water reaches the hairline here once a dry
 *              frame, `images.hero.dry`, is supplied)
 *   0.08–0.38  hero-1 morphs into hero-2. They are the same frame, hero-2
 *              with steam, so both share one slow zoom towards her face and
 *              stay registered while hero-2 is revealed through a soft edge
 *              rising from the basin: the steam forms and climbs through the
 *              scene. H1 and P1 fade as it passes
 *   0.36–0.44  "The KOMO approach" (eyebrow, H2, copy, About link) rises in
 *              over hero-2, in the copy space
 *   0.44–0.58  hold on hero-2 with the approach copy, long enough to read
 *   0.58–0.64  the approach copy gives way as the mist begins
 *   0.60–0.82  warm ivory mist rises from the basin and thickens (.hero-fog)
 *   0.78–0.88  Section 02's own heading appears in the mist, in the copy space
 *              (starts as Section 02's overlap reaches the stage)
 *   0.88–1.00  hold; the stage releases and the mist runs straight on into
 *              the ivory section, where the heading settles
 * Each photograph sits in a `.hero-scene` box with its own proportions, sized
 * like object-fit: cover, so any overlay keeps to the same crop.
 *
 * Reduced motion: hero-1 with the H1 and P1, then hero-2 with the approach
 * copy, in normal flow;
 * Section 02's heading follows.
 * ------------------------------------------------------------------------- */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Motif } from "@/components/Motif";
import { Arrow } from "@/components/Arrow";
import { approach } from "@/content/approach";
import { CONCERNS_HEADING_ID } from "@/content/concerns";
import { hero } from "@/content/hero";
import { images } from "@/content/images";
import { Volume2, VolumeX } from "lucide-react";
import { setWaterfallLevel, startWaterfall, stopWaterfall } from "@/lib/waterfallSound";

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

  // 01.2 Two photographs, then mist, scrubbed by scroll.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (still || !section) return;
    const ctx = gsap.context(() => {
      // The zoom goes on the photographs, not their scene boxes, whose
      // percentage translate positions the crop.
      const first = gsap.utils.toArray<HTMLElement>(".hero-scene-first .hero-photo", section);
      const wet = section.querySelector<HTMLElement>(".hero-photo-wet");
      const second = section.querySelector<HTMLElement>(".hero-second");
      const copy = section.querySelector<HTMLElement>(".hero-copy");
      const approachCopy = section.querySelector<HTMLElement>(".hero-approach");
      const fog = section.querySelector<HTMLElement>(".hero-fog");
      const cue = section.querySelector<HTMLElement>(".hero-scroll");
      // Section 02's heading lives in that section; this sequence reveals it.
      const heading = document.getElementById(CONCERNS_HEADING_ID);

      const tl = gsap.timeline({ defaults: { ease: "none" } });

      // Water reaches the hairline, top-down from the fixture (dry frame only).
      if (wet) tl.fromTo(wet, { "--water": "0%" }, { "--water": "130%", duration: 0.08 }, 0);

      // The morph: one shared zoom keeps both photographs registered while
      // hero-2 is revealed upward from the basin (--morph drives its mask).
      const photos = [...first, ...(second ? [second.querySelector(".hero-photo")] : [])];
      tl.to(photos, { scale: 1.06, duration: 0.3, ease: "sine.inOut" }, 0.08);
      if (second) {
        tl.set(second, { autoAlpha: 1 }, 0.09).fromTo(
          second,
          { "--morph": "0%" },
          { "--morph": "140%", duration: 0.24, ease: "sine.inOut" },
          0.09,
        );
      }

      // The scroll cue goes as soon as the visitor starts scrolling (and comes
      // back at the top). Opacity only: its y belongs to the bounce.
      if (cue) tl.to(cue, { opacity: 0, duration: 0.05 }, 0.01);

      // The opening copy gives way as hero-2 takes the screen.
      if (copy) tl.to(copy, { opacity: 0, y: -10, duration: 0.11 }, 0.17);

      // Landing on hero-2: the approach copy rises in, holds, then gives way
      // to the mist. autoAlpha keeps its link out of reach while hidden.
      if (approachCopy) {
        tl.fromTo(
          approachCopy,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.08, ease: "power1.out" },
          0.36,
        ).to(approachCopy, { autoAlpha: 0, y: -10, duration: 0.06, ease: "power1.in" }, 0.58);
      }

      // Warm ivory mist rises from the basin and thickens into the next section.
      if (fog) {
        tl.fromTo(
          fog,
          { yPercent: 45, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.22, ease: "sine.out" },
          0.6,
        );
      }

      // Section 02's heading appears in the mist, where the copy was.
      if (heading) {
        tl.fromTo(
          heading,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.1, ease: "power1.out" },
          0.78,
        );
      }
      tl.set({}, {}, 1);

      ScrollTrigger.create({
        animation: tl,
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        invalidateOnRefresh: true,
      });
    }, section);
    return () => ctx.revert();
  }, [still]);

  const secondPhoto = (
    <div className="hero-second">
      <div className="hero-scene hero-scene-second">
        <img
          className="hero-photo"
          src={images.hero.second.src}
          alt={images.hero.second.alt}
          loading={still ? "lazy" : undefined}
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      {/* 01b The KOMO approach: shown once the visitor lands on hero-2. */}
      <div className="hero-approach">
        <p className="hero-eyebrow">{approach.eyebrow}</p>
        <h2 className="hero-h2" id="approach-heading">
          {approach.h2}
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
        <div className="hero-scene hero-scene-first">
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
        </div>
        <div className="hero-shade" aria-hidden="true" />
        {still ? null : secondPhoto}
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
        {/* Mist into Section 02. Slot for the shadcn.io Fog background. */}
        {/* data-header-mist: the header reads its dense lower part as ivory. */}
        {still ? null : <div className="hero-fog" aria-hidden="true" data-header-mist="0.6" />}
      </div>
      {/* Reduced motion: the second photograph follows in normal flow. */}
      {still ? secondPhoto : null}
    </section>
  );
}
