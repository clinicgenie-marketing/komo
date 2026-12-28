/* ---------------------------------------------------------------------------
 * 01 Hero: three photographs faded in place, scalp concerns, then mist
 * into Section 02.
 *
 * hero-1, hero-2 and hero-3 are the same scene (same camera, light, leaves
 * and wall) with the guest, basin and waterfall turning towards the viewer.
 * They are stacked in ONE `.hero-scene` box, so they stay registered for
 * every crop, and changed by scroll with an eased fade (no morph, zoom or
 * slide): each incoming photograph fades in over the outgoing one, which
 * stays opaque beneath it.
 *
 * Arrival: hero-1 full screen; the H1 ("Care in Harmony", set as an eyebrow)
 * and the display line rise a short way as they fade in, then P1 and the two
 * actions. No idle motion.
 *
 * One scrubbed GSAP timeline over a CSS-sticky stage, measured in svh of
 * scroll (TRACK below; matches --hero-scroll in index.css). Scrub has a soft
 * lag so fast scrolling stays fluid; it reverses cleanly and holds any point
 * where the visitor stops:
 *     0– 20  hold on hero-1; the scroll cue goes
 *    42–102  hero-1 fades to hero-2, and the copy changes with it: the
 *            opening copy gives way (45–70) and "The KOMO approach"
 *            (eyebrow, H2, copy, About link) rises in, in the same copy
 *            space (72–102), as hero-2 settles
 *   102–265  hold on hero-2 with the approach copy, long enough to read
 *   245–350  fading to hero-3 over 267–327; the approach copy fades out (265–330)
 *   320–410  hold on hero-3 (shortened, the owner, 28 December 2026). Once
 *            hero-3 is in, the eyebrow and "Understand your scalp" rise in,
 *            then the scalp concerns (HeroConcerns.tsx) play in ONCE (timed,
 *            not scrubbed): head office's six points simply fade in one by
 *            one (PLAIN_EVERY). With three or fewer, each has its point on
 *            her scalp, its line, its close-up and its words.
 *            Scrolling back before 320 fades the block out; returning
 *            shows the finished layout at once. The scroll is never held.
 *            Phones: if the heading and cards run past the foot of the
 *            screen, the photograph and cards move up together with the
 *            scroll (1:1, from FLOW_AT) until the last card is in view.
 *
 * Steam into Section 02 (src/lib/steam.ts; a transparent WebGL overlay
 * above both sections):
 *   410–470  delicate vapour rises from the basin, lower right
 *   470–560  it spreads right to left and upwards over the whole screen;
 *            the concerns fade as it passes (500–545)
 *   560–600  full cover. Beneath it, Section 02's stage (pinned over the
 *            hero, index.css) takes the screen (565–585)
 *   600–750  the vapour lifts and thins from the bottom up, revealing
 *            Section 02. At 750 the hero releases, Section 02 is in place
 *            and its own scroll behaviour takes over
 *
 * Reduced motion: hero-1 with the H1 and P1, then hero-2 with the approach
 * copy, then hero-3 with the concerns, in normal flow; no steam. Section
 * 02 follows in flow.
 * ------------------------------------------------------------------------- */
import { linkProps } from "@/content/routes";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Motif } from "@/components/Motif";
import { Arrow } from "@/components/Arrow";
import { approach } from "@/content/approach";
import { hero } from "@/content/hero";
import { images } from "@/content/images";
import { HERO_PHONE, HeroConcerns } from "@/sections/HeroConcerns";
import { SIZES, mediaUrl, responsive } from "@/lib/media";
import { Volume2, VolumeX } from "lucide-react";
import { setWaterfallLevel, startWaterfall, stopWaterfall } from "@/lib/waterfallSound";
import { createSteam, type Steam, type SteamInput } from "@/lib/steam";
import { ui } from "@/content/ui";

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
      <span>{on ? ui.soundOn : ui.soundOff}</span>
      <span className="visually-hidden">{ui.ambience}</span>
    </button>
  );
}

gsap.registerPlugin(ScrollTrigger);

/** Length of the timeline, in its own units (the times above). The scroll
    distance it is stretched over is --hero-scroll (index.css): 750svh at
    full pace, shortened there by --hero-pace. */
const TRACK = 750;
/** Timeline point where hero-3 counts as settled (the concerns may begin):
    as its fade (267–327) completes, so the entrance plays by itself where
    the visitor stops on hero-3, without asking for more scroll. */
const THIRD_IN = 320;
/** Timeline point where the steam begins. */
const STEAM_AT = 410;
/** hero-3's timed animation (the heading and the concerns; not the six
    points' own fade, PLAIN_EVERY) runs at this share of its designed length:
    0.5 = twice as fast (the owner, 17 December 2026). 1 restores it. The
    times written in the comments and code below are the designed ones. */
const THIRD_PACE = 0.5;

/** Length of each frame's fade, in svh of scroll. */
const FADE = 60;

/** Timeline point of full cover, where Section 02 takes the screen. */
const FULL_COVER = 565;

/** Timeline point where the vapour reaches the concerns and they fade. */
const CONCERNS_OUT = 500;

/** Timeline point from which, on phones, a concern stack taller than the
    screen moves up with the scroll (photograph and cards together). */
const FLOW_AT = 335;
/** Phones: clear space kept under the opening copy when it has run past
    the foot of the screen and risen into view (px). */
const RISE_FOOT = 24;
/** The opening copy's rise settles back over these timeline times: the
    copy's own fade out (45 to 70). */
const RISE_BACK = [45, 70] as const;

/** Seconds between one concern's entrance beginning and the next's. */
const CONCERN_EVERY = 0.8;
/** More than three concerns (words only): each simply fades in, one after
    another, in real seconds (the owner, 28 December 2026). */
const PLAIN_EVERY = 0.3;
const PLAIN_FADE = 0.6;

/** hero-3's film plays slowed, so the water falls calmly. */
const FILM_RATE = 0.5;

/** The Soft Arrival's own test (index.css): phones, upright. */
const HERO_SOFT_ARRIVAL = "(orientation: portrait) and (max-width: 600px)";

/**
 * Phones: the scroll cue sits centred in the space left beneath the opening
 * copy's actions, as large as fits (up to 58px), and is hidden if there is
 * no room. Laid out from offsets, so the copy's own motion is ignored.
 * Desktop keeps the CSS position.
 *
 * Phones also get the opening copy's height (--hero-copy-h, on <html>):
 * the photograph takes the height the copy does not need (index.css, The
 * Soft Arrival).
 */
function useCuePlacement(sectionRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>(".hero-stage");
    const copy = stage?.querySelector<HTMLElement>(".hero-copy");
    const actions = copy?.querySelector<HTMLElement>(".hero-actions");
    const cue = stage?.querySelector<HTMLElement>(".hero-scroll");
    if (!stage || !copy || !actions || !cue) return;
    const root = document.documentElement;
    const layout = () => {
      // Whole pixels, and only on change: the photograph is sized from it.
      const copyHeight = window.matchMedia(HERO_SOFT_ARRIVAL).matches
        ? `${Math.ceil(copy.offsetHeight)}px`
        : "";
      if (root.style.getPropertyValue("--hero-copy-h") !== copyHeight) {
        if (copyHeight) root.style.setProperty("--hero-copy-h", copyHeight);
        else root.style.removeProperty("--hero-copy-h");
      }
      if (!window.matchMedia(HERO_PHONE).matches) {
        cue.style.top = cue.style.bottom = cue.style.height = cue.style.display = "";
        return;
      }
      const below = copy.offsetTop + actions.offsetTop + actions.offsetHeight;
      const space = stage.clientHeight - below;
      const h = Math.min(58, space - 28);
      if (h < 28) {
        cue.style.display = "none";
        return;
      }
      cue.style.display = "";
      cue.style.bottom = "auto";
      cue.style.height = `${h}px`;
      cue.style.top = `${below + (space - h) / 2}px`;
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(stage);
    observer.observe(copy);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--hero-copy-h");
    };
  }, [sectionRef]);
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

/**
 * Media after the first screen: false until the page has loaded and the
 * browser is idle, or the visitor first scrolls, touches or presses a key
 * (whichever comes first). Hero-2, hero-3's still and the film's poster
 * wait for it, so the opening frame has the network to itself.
 */
function useAfterFirstScreen() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    let idle = 0;
    const go = () => setReady(true);
    const onLoad = () => {
      // Safari has no requestIdleCallback: a short timeout instead.
      idle =
        typeof window.requestIdleCallback === "function"
          ? window.requestIdleCallback(go, { timeout: 1500 })
          : window.setTimeout(go, 300);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    const events = ["scroll", "wheel", "touchstart", "keydown"] as const;
    for (const e of events) window.addEventListener(e, go, { once: true, passive: true });
    return () => {
      window.removeEventListener("load", onLoad);
      for (const e of events) window.removeEventListener(e, go);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
    };
  }, [ready]);
  return ready;
}

/**
 * Data saver or a slow connection: hero-3 stays a still (as with reduced
 * motion) instead of streaming its film. Decided by the connection, never
 * by screen size.
 */
function prefersLightMedia() {
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  return (
    !!connection &&
    (connection.saveData === true || /(^|-)(2g|3g)$/.test(connection.effectiveType ?? ""))
  );
}

/* -------------------------------- Section -------------------------------- */

/**
 * Marks <html data-in-hero> while the hero holds the upper part of the
 * screen. On phones the action bar (WhatsApp, Call, Book Now) steps aside
 * meanwhile (index.css), so it covers neither the opening words nor the
 * concerns' close-ups (the owner, 23 December 2026: the Dry, flaking scalp
 * image "is cropped below"); the header's Book Now shows only then.
 */
function useHeroInView(sectionRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    const root = document.documentElement;
    if (!section) return;
    // The section after the hero slides up over the hero's held last
    // screen, so "in the hero" ends as soon as that next section's top
    // rises into the screen (the last tenth of it), not when the hero's
    // own box has gone.
    let frame = 0;
    const measure = () => {
      frame = 0;
      const next = section.nextElementSibling;
      const fold = window.innerHeight * 0.9;
      const inHero = next
        ? next.getBoundingClientRect().top > fold
        : section.getBoundingClientRect().bottom > window.innerHeight * 0.55;
      root.toggleAttribute("data-in-hero", inHero);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.removeAttribute("data-in-hero");
    };
  }, [sectionRef]);
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroInView(sectionRef);
  const still = useReducedMotionQuery();
  const later = useAfterFirstScreen();
  const [lightMedia] = useState(prefersLightMedia);
  // The scroll cue's endless bounce; paused once the cue has gone (01.2).
  const bounceRef = useRef<gsap.core.Tween | null>(null);

  // Steam overlay (01.4). Created before the timeline below, which drives it.
  const steamCanvasRef = useRef<HTMLCanvasElement>(null);
  const steamInputRef = useRef<SteamInput>({ cover: 0, clear: 0 });
  const steamRef = useRef<Steam | null>(null);
  useLayoutEffect(() => {
    const canvas = steamCanvasRef.current;
    if (still || !canvas) return;
    const input = steamInputRef.current;
    steamRef.current = createSteam(canvas, input) ??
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
      bounceRef.current = gsap.to(".hero-scroll", {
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

  // 01.2 Three photographs faded in place, scrubbed by scroll.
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
      // The next section's held stage ([data-hero-stage]: the first visits
      // on the English homepage, Section 02 elsewhere); the steam hides the
      // moment it takes the screen.
      const nextStage =
        section.nextElementSibling?.querySelector<HTMLElement>("[data-hero-stage]") ?? null;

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
      // Each frame fades in over the last (which stays opaque beneath, so
      // nothing shows through), eased in and out, centred on 72 and 297.
      const fade = (layer: HTMLElement | null, at: number) => {
        if (layer) {
          tl.fromTo(
            layer,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: FADE, ease: "power2.inOut" },
            at - FADE / 2,
          );
        }
      };
      fade(second, 72); // 42–102
      fade(third, 297); // 267–327

      // The copy changes with the photograph: the opening copy gives way in
      // the first half of the hero-1 → hero-2 fade, the approach copy (same
      // copy space) rises in over the second half, holds long enough to
      // read, then fades as hero-3 comes in. autoAlpha keeps hidden links
      // out of reach.
      if (copy) tl.to(copy, { autoAlpha: 0, y: -10, duration: 25, ease: "power1.in" }, 45);
      if (approachCopy) {
        tl.fromTo(
          approachCopy,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 30, ease: "power1.out" },
          72,
        ).to(approachCopy, { autoAlpha: 0, duration: 65, ease: "power1.inOut" }, 265);
      }

      // Steam into Section 02, scrubbed like everything else. The overlay
      // reads `steamInput` every frame; waking it keeps the ambient drift
      // running only while vapour is on screen.
      const steamInput = steamInputRef.current;
      const wakeSteam = () => steamRef.current?.wake();
      tl.to(steamInput, { cover: 0.35, duration: 60, ease: "none", onUpdate: wakeSteam }, STEAM_AT)
        .to(steamInput, { cover: 1, duration: 90, ease: "sine.inOut", onUpdate: wakeSteam }, 470)
        .to(steamInput, { clear: 1, duration: 150, ease: "sine.inOut", onUpdate: wakeSteam }, 600);

      // The concerns, line and dot fade as the vapour passes over them.
      if (concerns)
        tl.to(concerns, { autoAlpha: 0, duration: 45, ease: "sine.inOut" }, CONCERNS_OUT);

      // At full cover, Section 02 takes the screen beneath the steam.
      if (nextStage) {
        tl.fromTo(nextStage, { autoAlpha: 0 }, { autoAlpha: 1, duration: 20 }, FULL_COVER);
      }
      tl.set({}, {}, TRACK);

      // 01c The showcase (HeroConcerns.tsx): timed, not scrubbed, and played
      // ONCE. From hero-3 settling (THIRD_IN):
      //   0–1.5 s    the photograph alone
      //   0.95 s     the eyebrow and heading rise in (0.7 s), overlapping
      //   1.5 s      concern 1, then 2 at 2.3 s and 3 at 3.1 s. Each, from
      //              its own cue: its scalp point appears and its ring
      //              opens; its line is drawn from the scalp to the
      //              close-up; the close-up is unmasked; its words rise in.
      // Phones: no points or lines; each row's close-up and words the same.
      const block = concerns;
      // Words only (HeroConcerns.tsx, data-plain).
      const plain = block?.hasAttribute("data-plain") ?? false;
      const headEls = block
        ? Array.from(
            block.querySelectorAll<HTMLElement>(".hero-concern-eyebrow, .hero-concern-heading"),
          )
        : [];
      const cardEls = gsap.utils.toArray<HTMLElement>(".hero-concerns .hero-concern");
      const pick = <T extends Element>(selector: string) =>
        Array.from(block?.querySelectorAll<T>(selector) ?? []);
      const textEls = pick<HTMLElement>(".hero-concern-text");
      const thumbEls = pick<HTMLElement>(".hero-concern-thumb");
      const spotEls = pick<HTMLElement>(".hero-hotspot");
      const tipEls = pick<HTMLElement>(".hero-line-end");
      const lineEls = pick<SVGPathElement>(".hero-line");
      // Everything of the block's that comes and goes with hero-3 (the
      // block itself belongs to the steam's fade below).
      const presence = pick<HTMLElement>(".hero-concern-list, .hero-connector");

      /** Before the entrance: nothing of it shows. */
      const resetReveal = () => {
        gsap.set(headEls, { autoAlpha: 0, y: 12 });
        gsap.set(textEls, { autoAlpha: 0, y: plain ? 0 : 10 });
        gsap.set(thumbEls, { autoAlpha: 0, "--reveal": 0 });
        gsap.set(spotEls, { autoAlpha: 0, scale: 0.4, "--ring": 0 });
        gsap.set(tipEls, { autoAlpha: 0 });
        gsap.set(lineEls, { "--draw": 0 });
        for (const card of cardEls) delete card.dataset.revealed;
      };
      /** The finished layout, at once. */
      const settleReveal = () => {
        gsap.set(headEls, { autoAlpha: 1, y: 0 });
        gsap.set(textEls, { autoAlpha: 1, y: 0 });
        gsap.set(thumbEls, { autoAlpha: 1, "--reveal": 1 });
        gsap.set(spotEls, { autoAlpha: 1, scale: 1, "--ring": 1 });
        gsap.set(tipEls, { autoAlpha: 1 });
        gsap.set(lineEls, { "--draw": 1 });
        for (const card of cardEls) card.dataset.revealed = "";
      };
      const buildReveal = () => {
        const phone = window.matchMedia(HERO_PHONE).matches;
        const timeline = gsap.timeline({ paused: true });
        if (plain) {
          // The points fade in one by one, nothing else moves. (The
          // pictures, points and lines are not shown: left finished.)
          timeline.set(thumbEls, { autoAlpha: 1, "--reveal": 1 }, 0);
          timeline.set(spotEls, { autoAlpha: 1, scale: 1, "--ring": 1 }, 0);
          timeline.set(tipEls, { autoAlpha: 1 }, 0);
          timeline.set(lineEls, { "--draw": 1 }, 0);
          textEls.forEach((text, i) => {
            timeline.to(
              text,
              { autoAlpha: 1, duration: PLAIN_FADE, ease: "sine.out" },
              i * PLAIN_EVERY,
            );
          });
          return timeline;
        }
        // One easing for the whole sequence: a long, soft settle.
        const ease = "power3.out";
        if (phone) {
          // Points and lines are not shown on phones; they are left
          // finished, in case the screen is turned later.
          timeline.set(spotEls, { autoAlpha: 1, scale: 1, "--ring": 1 }, 0);
          timeline.set(tipEls, { autoAlpha: 1 }, 0);
          timeline.set(lineEls, { "--draw": 1 }, 0);
        }
        cardEls.forEach((card, i) => {
          // Phones have no line to wait for.
          const at = i * (phone ? 0.35 : CONCERN_EVERY);
          let photoAt = at;
          if (!phone) {
            const spot = spotEls[i];
            if (spot) {
              timeline.to(spot, { autoAlpha: 1, scale: 1, duration: 0.45, ease }, at);
              timeline.to(spot, { "--ring": 1, duration: 0.8, ease }, at + 0.1);
            }
            if (lineEls[i]) {
              timeline.to(
                lineEls[i],
                { "--draw": 1, duration: 0.75, ease: "power2.inOut" },
                at + 0.2,
              );
            }
            if (tipEls[i]) {
              timeline.to(tipEls[i], { autoAlpha: 1, duration: 0.3, ease: "sine.out" }, at + 0.8);
            }
            photoAt = at + 0.7;
          }
          // The close-up: a feathered mask opens from the side its line
          // arrives at (--reveal, index.css), under a gentle fade.
          if (thumbEls[i]) {
            timeline.to(thumbEls[i], { autoAlpha: 1, duration: 0.3, ease: "sine.out" }, photoAt);
            timeline.to(thumbEls[i], { "--reveal": 1, duration: 0.7, ease: "power2.out" }, photoAt);
          }
          if (textEls[i]) {
            timeline.to(
              textEls[i],
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease,
                onComplete: () => {
                  // The mask is dropped (index.css).
                  card.dataset.revealed = "";
                },
              },
              photoAt + 0.2,
            );
          }
        });
        return timeline;
      };

      // The scroll is never held: a visitor who moves on before the points
      // are all in simply moves on (the owner, 28 December 2026: "reduce the
      // scrolling"; until then the page stopped here until they had played).
      let played = false;
      let reveal: gsap.core.Timeline | null = null;
      const playReveal = () => {
        reveal?.kill();
        reveal = buildReveal().timeScale(plain ? 1 : 1 / THIRD_PACE);
        reveal.eventCallback("onComplete", () => {
          played = true;
        });
        reveal.play();
      };

      let wait: gsap.core.Tween | null = null;
      let presenceFade: gsap.core.Tween | null = null;
      let shown = false;
      // hero-3 is a short looping film: it plays only while it is on screen
      // (from the start of its fade until the steam has fully covered it).
      const film = third instanceof HTMLVideoElement ? third : null;
      let filmOn = false;
      const syncFilm = () => {
        if (!film) return;
        // Fetch the film once hero-2 is in (well before hero-3's fade at
        // 245); a fast scroller who gets there first has it start on play().
        if (film.preload !== "auto" && tl.time() > 100) {
          film.preload = "auto";
          if (film.readyState === 0) film.load();
        }
        const on = tl.time() > 267 && tl.time() < FULL_COVER + 20;
        if (on === filmOn) return;
        filmOn = on;
        if (on) {
          film.defaultPlaybackRate = film.playbackRate = FILM_RATE;
          film.play().catch(() => {});
        } else film.pause();
      };
      // The living images run only while hero-3's concerns are on screen
      // (from hero-3 settling until the vapour has covered them).
      let living = false;
      const syncLiving = () => {
        const on = tl.time() >= THIRD_IN && tl.time() < CONCERNS_OUT + 45;
        if (on === living || !concerns) return;
        living = on;
        if (on) concerns.dataset.active = "";
        else delete concerns.dataset.active;
      };
      // A safety net (the owner, 17 December 2026: coming back up, the
      // left side sometimes stayed hidden). Once the entrance has played,
      // anything of the block still hidden while hero-3 is on screen, and
      // not on its way in, fades back in. Run on every scroll update inside
      // hero-3 and once more just after arriving there.
      let healLater: gsap.core.Tween | null = null;
      const heal = () => {
        if (!played || tl.time() < THIRD_IN || tl.time() >= CONCERNS_OUT) return;
        if (reveal?.isActive()) return;
        const hidden = [...presence, ...headEls, ...textEls, ...thumbEls].filter(
          (el) => !gsap.isTweening(el) && parseFloat(getComputedStyle(el).opacity) < 0.99,
        );
        if (!hidden.length) return;
        gsap.to(hidden, { autoAlpha: 1, y: 0, duration: 0.3, ease: "sine.out" });
        gsap.set(thumbEls, { "--reveal": 1 });
        gsap.set(spotEls, { autoAlpha: 1, scale: 1, "--ring": 1 });
        gsap.set(tipEls, { autoAlpha: 1 });
        gsap.set(lineEls, { "--draw": 1 });
        for (const card of cardEls) card.dataset.revealed = "";
      };
      tl.eventCallback("onUpdate", () => {
        syncFilm();
        syncLiving();
        // The cue has faded by 20: stop its bounce so the animation ticker
        // can idle; it resumes if the visitor scrolls back to the top.
        const bounce = bounceRef.current;
        if (bounce) {
          const off = tl.time() > 30;
          if (off !== bounce.paused()) bounce.paused(off);
        }
        // Past the concerns without the entrance having played (a link or
        // a reload further down): they are simply finished, so coming back
        // up shows the completed layout.
        const t = tl.time();
        if (t >= CONCERNS_OUT && !played) {
          wait?.kill();
          wait = null;
          reveal?.kill();
          reveal = null;
          settleReveal();
          played = true;
        }
        const inThird = t >= THIRD_IN;
        if (inThird === shown) {
          if (inThird) heal();
          return;
        }
        shown = inThird;
        wait?.kill();
        wait = null;
        presenceFade?.kill();
        healLater?.kill();
        if (inThird) healLater = gsap.delayedCall(0.6, heal);
        if (inThird) {
          if (played) {
            // Returning: the completed layout, at once.
            presenceFade = gsap.to(presence, { autoAlpha: 1, duration: 0.3, ease: "sine.out" });
          } else {
            // First arrival: the photograph alone, then the heading, then
            // the entrance on its cue.
            gsap.set(presence, { autoAlpha: 1 });
            presenceFade = gsap.to(headEls, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7 * THIRD_PACE,
              delay: 0.95 * THIRD_PACE,
              stagger: 0.1 * THIRD_PACE,
              ease: "power3.out",
            });
            wait = gsap.delayedCall(1.5 * THIRD_PACE, () => {
              if (tl.time() < CONCERNS_OUT) playReveal();
            });
          }
        } else {
          // Back above hero-3: the block fades out. An entrance that had
          // not finished starts again from nothing next time.
          presenceFade = gsap.to(presence, {
            autoAlpha: 0,
            duration: 0.3,
            ease: "sine.in",
            onComplete: () => {
              if (played) return;
              reveal?.kill();
              reveal = null;
              resetReveal();
            },
          });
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

      // Phones: a heading and cards that run past the foot of the screen
      // scroll naturally. From FLOW_AT the photograph and the cards move up
      // together, 1:1 with the page, until the last card is in view (and
      // back down on the way up). Measured on layout changes only; the
      // scroll handler just reads the page's position.
      const stage = section.querySelector<HTMLElement>(".hero-stage");
      const flowList = block?.querySelector<HTMLElement>(".hero-concern-list") ?? null;
      let flowRoom = 0;
      // The same for the opening copy (--hero-rise): on a short screen, or
      // with enlarged text, the actions and the price can lie past the
      // foot. From the top of the page the photograph and the copy move up
      // 1:1 with the scroll until the price is in view, and settle back as
      // the copy fades out (RISE_BACK), so hero-2 opens where it always
      // does. Where everything fits, nothing moves.
      let riseRoom = 0;
      let riseNow = 0;
      const at = (time: number) => trigger.start + (time / TRACK) * (trigger.end - trigger.start);
      const applyFlow = () => {
        if (!stage) return;
        const from = at(FLOW_AT);
        const shift = flowRoom > 0 ? Math.max(0, Math.min(window.scrollY - from, flowRoom)) : 0;
        stage.style.setProperty("--hero-flow", `${-shift}px`);
        let rise = 0;
        if (riseRoom > 0) {
          const y = window.scrollY;
          const back = (y - at(RISE_BACK[0])) / (at(RISE_BACK[1]) - at(RISE_BACK[0]));
          rise =
            Math.max(0, Math.min(y - trigger.start, riseRoom)) *
            (1 - Math.max(0, Math.min(back, 1)));
        }
        riseNow = rise;
        stage.style.setProperty("--hero-rise", `${-rise}px`);
      };
      const measureFlow = () => {
        const phone = window.matchMedia(HERO_PHONE).matches;
        flowRoom =
          stage && flowList && phone
            ? Math.max(0, flowList.offsetTop + flowList.offsetHeight + 24 - stage.clientHeight)
            : 0;
        // The copy's resting foot: its `top` carries the rise (index.css).
        const foot = stage && copy && phone ? copy.offsetTop + riseNow + copy.offsetHeight : 0;
        riseRoom = stage && foot ? Math.max(0, foot + RISE_FOOT - stage.clientHeight) : 0;
        // No room left beneath the copy for the scroll cue: it steps aside.
        if (stage) {
          const cueRoom = (cue?.offsetHeight ?? 0) + 32;
          stage.toggleAttribute("data-tight", foot > 0 && foot + cueRoom > stage.clientHeight);
        }
        applyFlow();
      };
      const flowObserver = new ResizeObserver(measureFlow);
      if (stage) flowObserver.observe(stage);
      if (flowList) flowObserver.observe(flowList);
      if (copy) flowObserver.observe(copy);

      window.addEventListener("scroll", applyFlow, { passive: true });
      // A hidden tab never decodes the film; it resumes where it should.
      const onVisibility = () => {
        if (!film) return;
        if (document.hidden) film.pause();
        else if (filmOn) film.play().catch(() => {});
      };
      document.addEventListener("visibilitychange", onVisibility);
      applyFlow();
      return () => {
        healLater?.kill();
        flowObserver.disconnect();
        stage?.style.removeProperty("--hero-flow");
        stage?.style.removeProperty("--hero-rise");
        stage?.removeAttribute("data-tight");
        for (const card of cardEls) delete card.dataset.revealed;
        window.removeEventListener("scroll", applyFlow);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }, section);
    return () => ctx.revert();
  }, [still]);

  useCuePlacement(sectionRef);

  // 01c "Understand your scalp" (its entrance is played by the timeline above).
  const concernsBlock = <HeroConcerns />;

  const approachBlock = (
    <div className="hero-approach">
      <p className="hero-eyebrow">{approach.eyebrow}</p>
      <h2 className="hero-h2" id="approach-heading">
        {/* Two lines (approach.ts). */}
        {approach.h2Lines.map((line) => (
          <span className="hero-h2-line" key={line}>
            {line}
          </span>
        ))}
      </h2>
      <p className="hero-approach-body hero-approach-statement">
        {approach.statement.map((line, index) => (
          <span key={line}>
            {line}
            {index < approach.statement.length - 1 ? " " : null}
          </span>
        ))}
      </p>
      {approach.body.map((paragraph) => (
        <p className="hero-approach-body" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <a className="hero-approach-link" {...linkProps(approach.link.href)}>
        {approach.link.label} <Arrow />
      </a>
    </div>
  );

  const thirdScene = (
    <div className="hero-scene">
      <img
        className="hero-photo hero-photo-close"
        {...responsive(images.hero.third.src, SIZES.heroClose)}
        alt={images.hero.third.alt}
        loading="lazy"
        decoding="async"
      />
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
              <img
                className="hero-photo"
                {...responsive(dry.src, SIZES.hero)}
                alt={dry.alt}
                fetchPriority="high"
              />
              <img
                className="hero-photo hero-photo-wet"
                {...responsive(images.hero.first.src, SIZES.hero)}
                alt=""
                aria-hidden="true"
              />
            </>
          ) : (
            <img
              className="hero-photo"
              {...responsive(images.hero.first.src, SIZES.hero)}
              alt={images.hero.first.alt}
              fetchPriority="high"
            />
          )}
          {still ? null : (
            <>
              <div className="hero-subject">
                <img
                  className="hero-photo"
                  {...responsive(images.hero.first.src, SIZES.hero)}
                  alt=""
                  aria-hidden="true"
                />
                {/* hero-2 and hero-3 load after the first screen (`later`);
                    until then hero-1 beneath shows through. */}
                <img
                  className="hero-photo hero-photo-second"
                  {...(later ? responsive(images.hero.second.src, SIZES.hero) : {})}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                />
                {/* The still: while the film is switched off
                    (images.ts), on slow connections, or with Data Saver. */}
                {lightMedia || !images.hero.third.video ? (
                  <img
                    className="hero-photo hero-photo-third hero-photo-close"
                    {...(later ? responsive(images.hero.third.src, SIZES.heroClose) : {})}
                    alt={images.hero.third.alt}
                    decoding="async"
                  />
                ) : (
                  /* hero-3 as a short, silent, looping film; its first frame
                     (the still) shows until it plays (Hero.tsx timeline). The
                     film itself is fetched only once hero-2 is on screen. */
                  <video
                    className="hero-photo hero-photo-third hero-photo-close"
                    src={images.hero.third.video ?? undefined}
                    poster={
                      later ? mediaUrl(images.hero.third.src, window.innerWidth * 1.2) : undefined
                    }
                    muted
                    loop
                    playsInline
                    preload="none"
                    role="img"
                    aria-label={images.hero.third.alt}
                  />
                )}
              </div>
            </>
          )}
        </div>
        <div className="hero-shade" aria-hidden="true" />
        {still ? null : concernsBlock}
        <div className="hero-copy">
          <h1 className="hero-eyebrow" id="hero-heading">
            {hero.h1}
          </h1>
          <p className="hero-title">{hero.title}</p>
          {/* The KOMO line and its dot, between the display line and P1:
              phones only (index.css, "The Soft Arrival"). The same fine
              line as the scalp concerns' own (.hero-line). */}
          <Motif name="branch" className="hero-motif" />
          <p className="hero-lead">{hero.lead}</p>
          <div className="hero-actions">
            <a className="session-request hero-primary" {...linkProps(hero.primary.href)}>
              {hero.primary.label} <Arrow />
            </a>
            {hero.price ? <p className="hero-price">{hero.price}</p> : null}
            {/* The starting price as a small caption under the button, not
                in it (the owner, 10 December 2026). Only where the copy has
                a second action (the Phase 1 opening has a single one, content/hero.ts). */}
            {hero.secondary ? (
              <div className="hero-secondary-group">
                <a
                  className="session-detail-link hero-secondary"
                  {...linkProps(hero.secondary.href)}
                >
                  {hero.secondary.label} <Arrow />
                </a>
                <p className="hero-secondary-note">{hero.secondary.note}</p>
              </div>
            ) : null}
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
                {...responsive(images.hero.second.src, SIZES.hero)}
                alt={images.hero.second.alt}
                loading="lazy"
                decoding="async"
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
