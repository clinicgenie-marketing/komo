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
 *   350–505  hold on hero-3. Once hero-3 is fully in (by the scrubbed
 *            timeline, not the raw scroll), a 1.5 s delay, then the scalp
 *            three concerns play in, top to bottom (timed, not scrubbed):
 *            each one's point on her scalp, an angular leader line drawn
 *            out from it (45° then level), then its card at the line's end.
 *            Phones: no points or lines, the cards come in on their own.
 *            Scrolling back before 350 reverses them. Scrolling down stops
 *            at 505 until all three cards are in and have been on screen
 *            for READ_MS, so the steam never starts over cards arriving.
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
/** Timeline point where hero-3 counts as settled (the concerns may begin). */
const THIRD_IN = 350;
/** Timeline point where the steam begins; the scroll holds here until the
    three concern cards are in (see the hold in the timeline effect). */
const STEAM_AT = 505;
/** Reading time after the last card lands, before the steam may begin. */
const READ_MS = 900;

/** Length of each frame's fade, in svh of scroll. */
const FADE = 60;

/** Leader line (desktop): how far it rises from the scalp point before
    turning level (px), and where it meets the first card, from its top. */
const RISE = 72;
const LEAD_IN = 44;

/** The hero's phone layout (photograph above, copy and cards beneath):
    phones and portrait tablets. Matches index.css and App.tsx. */
const HERO_PHONE = "(max-width: 720px), (orientation: portrait) and (max-width: 1100px)";

/** Gap between the starts of the three callouts' reveals (s). */
const REVEAL_STAGGER = 0.2;

/** The concern shown on the right of her head on desktop (0-based), and
    its gap from the screen's right edge (px). */
const RIGHT_CARD = 1;
const RIGHT_GAP = 24;

/** hero-3's film plays slowed, so the water falls calmly. */
const FILM_RATE = 0.5;

/**
 * Places the three scalp points on their anchors in the photograph's box
 * and lays out a leader line from each to its concern card: a two-segment
 * elbow (45° out from the point, then level to the card's title) when the
 * cards sit beside her (desktop). Phones have no points or lines. Rerun
 * whenever the layout changes.
 */
function useLineGeometry(sectionRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const blocks = Array.from(section.querySelectorAll<HTMLElement>(".hero-concerns"));
    const layout = () => {
      for (const block of blocks) {
        const box = block.parentElement;
        const list = block.querySelector<HTMLElement>(".hero-concern-list");
        if (!box || !list) continue;
        const anchors = Array.from(box.querySelectorAll<HTMLElement>(".hero-dot-anchor"));
        const dots = Array.from(block.querySelectorAll<HTMLElement>(".hero-dot"));
        const paths = Array.from(block.querySelectorAll<SVGPathElement>(".hero-line path"));
        const cards = Array.from(block.querySelectorAll<HTMLElement>(".hero-concern"));
        const origin = block.getBoundingClientRect();
        // One scalp point per card, placed on its anchor.
        const points = anchors.map((anchor, i) => {
          const a = anchor.getBoundingClientRect();
          const x = a.left + a.width / 2 - origin.left;
          const y = a.top + a.height / 2 - origin.top;
          if (dots[i]) {
            dots[i].style.left = `${x}px`;
            dots[i].style.top = `${y}px`;
          }
          return [x, y] as const;
        });
        // Beside her (desktop): the cards hang so the first line rises RISE
        // from its point before turning level. Phones: no lines.
        const beside = !window.matchMedia(HERO_PHONE).matches;
        const first = points[0];
        const level = first ? Math.max(origin.height * 0.16, first[1] - RISE) : 0;
        list.style.top = beside && first ? `${level - LEAD_IN}px` : "";
        list.style.translate = beside && first ? "0 0" : "";
        if (!beside) {
          for (const card of cards) card.style.left = card.style.top = "";
          continue;
        }
        const l = list.getBoundingClientRect();
        const listLeft = l.left - origin.left;
        const listTop = l.top - origin.top;
        const face = box.querySelector(".hero-face-zone")?.getBoundingClientRect();
        const header = document.querySelector(".site-header")?.getBoundingClientRect();
        const minTop = (header ? header.bottom - origin.top : 0) + 14;
        const firstCard = cards[0];
        cards.forEach((card, i) => {
          const point = points[i];
          const path = paths[i];
          if (!point || !path) return;
          const [dx, dy] = point;
          if (i === RIGHT_CARD && firstCard) {
            // 02 on the right, its top about halfway down 01, against the
            // right edge. If that would cover her face, it rests above her
            // head instead, title only.
            card.classList.remove("is-compact");
            const right = origin.width - RIGHT_GAP;
            const place = () => {
              const w = card.offsetWidth;
              const h = card.offsetHeight;
              return { w, h, left: right - w };
            };
            let { w, h, left } = place();
            let top = listTop + firstCard.offsetTop + firstCard.offsetHeight / 2;
            const covers = (t: number, ht: number, lf: number) =>
              !!face &&
              lf < face.right - origin.left + 4 &&
              t + ht > face.top - origin.top - 8 &&
              t < face.bottom - origin.top;
            const fits = !covers(top, h, left) && left > dx + 40;
            if (!fits) {
              card.classList.add("is-compact");
              ({ w, h, left } = place());
              top = minTop;
            }
            card.style.left = `${left - listLeft}px`;
            card.style.top = `${top - listTop}px`;
            if (fits) {
              // To its left edge, at the title: 45° then level.
              const ey = top + LEAD_IN;
              const kx = Math.min(left - 30, dx + Math.abs(dy - ey));
              path.setAttribute("d", `M${dx} ${dy} L${kx} ${ey} L${left} ${ey}`);
            } else {
              // Up to its bottom edge: 45° up and out, then straight up.
              const bottom = top + h;
              const tx = Math.min(left + w - 24, Math.max(left + 24, dx + Math.max(0, dy - bottom - 24)));
              const run = Math.min(Math.abs(tx - dx), Math.max(0, dy - bottom));
              const kx = dx + Math.sign(tx - dx) * run;
              path.setAttribute("d", `M${dx} ${dy} L${kx} ${dy - run} L${kx} ${bottom}`);
            }
            return;
          }
          // 01 and 03: 45° out from the point, then level to the card's
          // right edge at its title (offsets ignore the entry y).
          const ex = listLeft + card.offsetLeft + card.offsetWidth;
          const ey = listTop + card.offsetTop + LEAD_IN;
          const kx = Math.max(ex + 60, dx - Math.abs(dy - ey));
          path.setAttribute("d", `M${dx} ${dy} L${kx} ${ey} L${ex} ${ey}`);
        });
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

/**
 * Phones: the scroll cue sits centred in the space left beneath the opening
 * copy's actions, as large as fits (up to 58px), and is hidden if there is
 * no room. Laid out from offsets, so the copy's own motion is ignored.
 * Desktop keeps the CSS position.
 */
function useCuePlacement(sectionRef: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector<HTMLElement>(".hero-stage");
    const copy = stage?.querySelector<HTMLElement>(".hero-copy");
    const actions = copy?.querySelector<HTMLElement>(".hero-actions");
    const cue = stage?.querySelector<HTMLElement>(".hero-scroll");
    if (!stage || !copy || !actions || !cue) return;
    const layout = () => {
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
    return () => observer.disconnect();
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
      // Each frame fades in over the last (which stays opaque beneath, so
      // nothing shows through), eased in and out, centred on 72 and 297.
      const fade = (layer: HTMLElement | null, at: number) => {
        if (layer) {
          tl.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, duration: FADE, ease: "power2.inOut" }, at - FADE / 2);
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

      // Each concern in turn, top to bottom: its scalp point, its leader
      // line drawn out from the point, then its card at the line's end.
      // Timed, started 1.5 s after hero-3 is in. Phones: no points or
      // lines (hidden in CSS), so the cards simply come in.
      const reveal = gsap.timeline({ paused: true });
      const dotEls = gsap.utils.toArray<HTMLElement>(".hero-concerns .hero-dot");
      const pathEls = gsap.utils.toArray<SVGPathElement>(".hero-line path");
      const cardEls = gsap.utils.toArray<HTMLElement>(".hero-concern");
      // 01 → 02 → 03, starts REVEAL_STAGGER apart and overlapping: the dot
      // fades in, the line draws towards the box, and the glass box fades
      // in softly as the line reaches its edge.
      cardEls.forEach((card, i) => {
        const at = i * REVEAL_STAGGER;
        if (dotEls[i]) {
          reveal.fromTo(
            dotEls[i],
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.3, ease: "sine.out" },
            at,
          );
        }
        if (pathEls[i]) {
          reveal.fromTo(
            pathEls[i],
            { strokeDashoffset: 1, autoAlpha: 1 },
            { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" },
            at + 0.15,
          );
        }
        reveal.fromTo(
          card,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: "sine.out" },
          at + 0.55,
        );
      });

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
      // hero-3 is a short looping film: it plays only while it is on screen
      // (from the start of its fade until the steam has fully covered it).
      const film = third instanceof HTMLVideoElement ? third : null;
      let filmOn = false;
      const syncFilm = () => {
        if (!film) return;
        const on = tl.time() > 267 && tl.time() < 765;
        if (on === filmOn) return;
        filmOn = on;
        if (on) {
          film.defaultPlaybackRate = film.playbackRate = FILM_RATE;
          film.play().catch(() => {});
        }
        else film.pause();
      };
      tl.eventCallback("onUpdate", () => {
        syncFilm();
        // On hero-3 until the vapour reaches the concerns (640): leaving in
        // either direction cancels a pending reveal.
        const inThird = tl.time() >= THIRD_IN && tl.time() < 640;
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
      // Jumps skip the hold: an in-page link (header menu, booking), a
      // hash change, or any jump of more than a screen in one step (e.g.
      // a treatment box entering Section 03). Back above the hold, it
      // re-arms.
      let skipped = false;
      const held = () => !ready && !skipped && window.scrollY >= holdY() - 1;
      let lastY: number | null = null;
      const onScroll = () => {
        const y = window.scrollY;
        const limit = holdY();
        if (skipped && y < limit - 2) skipped = false;
        const jump = lastY !== null && Math.abs(y - lastY) > window.innerHeight * 1.5;
        if (jump && y > limit) skipped = true;
        // Only a pass that crosses the hold from above is held (not a
        // reload or a link that lands further down).
        if (!ready && !skipped && lastY !== null && lastY <= limit + 2 && y > limit + 1) {
          window.scrollTo({ top: limit, behavior: "instant" });
        }
        lastY = window.scrollY;
      };
      const skip = () => {
        skipped = true;
      };
      const onClick = (event: MouseEvent) => {
        if ((event.target as Element | null)?.closest?.("a[href^='#']")) skip();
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
      window.addEventListener("hashchange", skip);
      document.addEventListener("click", onClick, true);
      onScroll();
      return () => {
        readyTimer?.kill();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("hashchange", skip);
        document.removeEventListener("click", onClick, true);
      };
    }, section);
    return () => ctx.revert();
  }, [still]);

  // 01.3 The connecting line, from the scalp dot to the concern cards.
  useLineGeometry(sectionRef);
  useCuePlacement(sectionRef);

  const concernsBlock = (
    <div className="hero-concerns">
      {/* Three angular leader lines, one per card, each from its own
          point on her scalp (positioned in the photograph's own box). */}
      <svg className="hero-line" aria-hidden="true">
        {heroConcerns.cards.map((card) => (
          <path key={card.title} pathLength={1} />
        ))}
      </svg>
      {heroConcerns.cards.map((card) => (
        <span key={card.title} className="hero-dot" aria-hidden="true" />
      ))}
      <div className="hero-concern-list">
        <p className="visually-hidden">{heroConcerns.label}</p>
        <ul>
          {heroConcerns.cards.map((card, index) => (
            <li
              className={`hero-concern${index === RIGHT_CARD ? " hero-concern-right" : ""}`}
              key={card.title}
            >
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
        className="hero-photo hero-photo-close"
        src={images.hero.third.src}
        alt={images.hero.third.alt}
        loading="lazy"
      />
      <span className="hero-dot-anchor" aria-hidden="true" />
      <span className="hero-dot-anchor hero-dot-anchor-2" aria-hidden="true" />
      <span className="hero-dot-anchor hero-dot-anchor-3" aria-hidden="true" />
      <span className="hero-face-zone" aria-hidden="true" />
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
                {/* hero-3 as a short, silent, looping film; its first frame
                    (the still) shows until it plays (Hero.tsx timeline). */}
                <video
                  className="hero-photo hero-photo-third hero-photo-close"
                  src={images.hero.third.video}
                  poster={images.hero.third.src}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  role="img"
                  aria-label={images.hero.third.alt}
                />
              </div>
              <span className="hero-dot-anchor" aria-hidden="true" />
      <span className="hero-dot-anchor hero-dot-anchor-2" aria-hidden="true" />
      <span className="hero-dot-anchor hero-dot-anchor-3" aria-hidden="true" />
      <span className="hero-face-zone" aria-hidden="true" />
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
