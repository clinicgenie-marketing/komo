/* ---------------------------------------------------------------------------
 * Section 02 → 03 handover: a scroll-driven zoom through the mirror.
 *
 * One fixed frame (`.handover`) carries one photograph through two
 * keyframes, both measured live from the page on every update:
 *   K0  the chosen mirror: its box, arch, crop and ivory veil, exactly
 *   K1  an arch larger than the viewport, the photograph covering the screen
 * The photograph's focal point is anchored the way CSS object-position
 * anchors it (focus fraction of the image on the same fraction of the box),
 * so the start matches the real mirror pixel for pixel and the detail
 * (e.g. water meeting the hairline) stays in view throughout. In between,
 * scale and focal point ease between the keyframes and the scale never
 * drops below what covers the visible part of the frame. The full-screen
 * photograph then fades away, whole, over the session strip.
 *
 * Progress p (0–1) runs from Section 02 filling the screen (its scroll-lock
 * point) to the strip at the top of the viewport, so it reverses with scroll:
 *   0.00–0.06  the frame fades in over the mirror; its text and glare go
 *   0.06–0.40  the reflection grows towards the viewer, the arch passing
 *              beyond the screen edges; the veil clears; other mirrors fall
 *   0.40–0.52  hold on the full-screen photograph
 *   0.52–0.95  the whole screen fades from the photograph into Section 03,
 *              which scrolls into place beneath it (no shrinking)
 * Over the full-screen photograph (≈0.30–0.70) a caption answers the
 * visitor's problem with its solution: the concern they chose, then
 * "Scalp Care" or "Scalp SPA" in the middle of the screen. The caption holds
 * at full strength for an extra HOLD_SVH of scroll: the spacer is that much
 * taller, and `stretchHold` maps that room onto a pause at HOLD_AT, so the
 * zoom and fade keep their pace. On the way down it also lingers there for
 * LINGER_MS, enough time to read it however fast the visitor scrolls:
 * scrolling further down waits until then (up always works). Then the page
 * carries on to Section 03 by itself (AUTO_MS, eased), playing the fade on
 * the way; scrolling up during either cancels it. Each downward pass
 * lingers once; going back above the hold arms it again.
 * "Generating" beat: until the answer is ready, the solution's place holds
 * the KOMO branch (dim) with "Finding your match". When a downward pass
 * reaches the hold, the branch fills with ivory left to right over LOAD_MS,
 * then the solution replaces it; the linger is extended by LOAD_MS so the
 * reading time is unchanged. Arriving any other way (scrolling back up from
 * Section 03, or a reload inside the hold) shows the solution directly.
 * Route: scalp cleansing → Signature; head massage → Waterfall; anything
 * else (no choice, information-only) → the centre mirror into Advanced, a
 * visual default only. Reduced motion: none of this; the strip is in flow.
 * ------------------------------------------------------------------------- */
import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { mirrors } from "@/content/concerns";
import { type SessionCategory, sessions } from "@/content/sessions";
import { getSessionMatches, subscribeSessionMatches } from "@/lib/sessionMatch";

gsap.registerPlugin(ScrollTrigger);

/** Extra scroll (in viewport heights) spent holding on the caption. */
const HOLD_SVH = 1.2;
/** The "generating" beat: the branch fills before the solution appears. */
const LOAD_MS = 1600;
/** Loading plus reading time on the caption before scrolling on is allowed. */
const LINGER_MS = LOAD_MS + 1000;
/** Duration of the automatic scroll from the caption into Section 03. */
const AUTO_MS = 1600;
/** Where the hold sits: the caption fully shown, the photograph full screen. */
const HOLD_AT = 0.46;

/**
 * Raw scroll progress → sequence progress, pausing at HOLD_AT for the
 * `extra` share of the range (the spacer's added height).
 */
function stretchHold(p: number, extra: number) {
  const before = HOLD_AT * (1 - extra);
  if (p < before) return p / (1 - extra);
  if (p < before + extra) return HOLD_AT;
  return (p - extra) / (1 - extra);
}

/** The solution named in the middle of the screen, by session category. */
const SOLUTION: Record<SessionCategory, string> = { scalp: "Scalp Care", spa: "Scalp SPA" };

type Box = { l: number; t: number; w: number; h: number; rx: number; ry: number; rb: number };

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => (value < 0.5 ? 2 * value * value : 1 - (-2 * value + 2) ** 2 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixBox = (a: Box, b: Box, t: number): Box => ({
  l: mix(a.l, b.l, t),
  t: mix(a.t, b.t, t),
  w: mix(a.w, b.w, t),
  h: mix(a.h, b.h, t),
  rx: mix(a.rx, b.rx, t),
  ry: mix(a.ry, b.ry, t),
  rb: mix(a.rb, b.rb, t),
});

/** "62% 30%" → [0.62, 0.3]. */
function parseFocus(focus = "50% 50%"): [number, number] {
  const [x = 50, y = 50] = focus.split(/\s+/).map((part) => parseFloat(part));
  return [x / 100, y / 100];
}

/** Which mirror (and session panel) the zoom travels through. */
function routeIndex() {
  const matches = getSessionMatches();
  const reflecting = mirrors.findIndex((mirror) => matches?.[0] === mirror.reflects);
  if (reflecting >= 0) return reflecting;
  // Head massage matches Waterfall and Meridian; Waterfall is the photograph.
  const massage = mirrors.findIndex((mirror) => matches?.includes(mirror.reflects));
  return massage >= 0 ? massage : 1;
}

export function MirrorHandover({ still }: { still: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLParagraphElement>(null);
  const solutionRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    const veil = veilRef.current;
    const caption = captionRef.current;
    const problem = problemRef.current;
    const solution = solutionRef.current;
    const mirrorList = document.querySelector<HTMLElement>(".mirrors");
    const strip = document.querySelector<HTMLElement>(".sessions-strip");
    if (
      still ||
      !frame ||
      !img ||
      !veil ||
      !caption ||
      !problem ||
      !solution ||
      !mirrorList ||
      !strip
    )
      return;

    const mirrorEls = () => Array.from(document.querySelectorAll<HTMLElement>(".mirror"));
    const panelEls = () => Array.from(document.querySelectorAll<HTMLElement>(".session-panel"));

    const reset = () => {
      frame.style.visibility = "hidden";
      caption.style.visibility = "hidden";
      for (const el of [...mirrorEls(), ...panelEls()]) {
        el.style.opacity = "";
        el.style.translate = "";
      }
    };

    let progress = 0;
    // Scroll position where the sequence starts: the zoom grows from where the
    // mirror sat then, while the page scrolls on beneath the frame.
    let startScroll = 0;
    const render = (p: number) => {
      progress = p;
      // Faded out completely by 0.95.
      if (p <= 0 || p >= 0.96) {
        reset();
        return;
      }
      const index = routeIndex();
      const mirrorEl = mirrorEls()[index];
      const session = sessions.find((s) => s.name === mirrors[index].reflects);
      const source = mirrorEl?.querySelector<HTMLImageElement>(".mirror-reflection");
      if (!mirrorEl || !session || !source) return;

      if (img.getAttribute("src") !== source.getAttribute("src")) {
        img.src = source.getAttribute("src")!;
      }
      // The mirror's own photograph when it has one (its focus with it).
      const mirror = mirrors[index];
      const [fx, fy] = parseFocus(mirror.image ? mirror.focus : session.focus);
      const iw = source.naturalWidth || img.naturalWidth || 1600;
      const ih = source.naturalHeight || img.naturalHeight || 1000;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const narrow = vw <= 720;

      // K0: the mirror as it sat at the start (a semicircular arch, or a
      // lower ellipse on phones).
      const m = mirrorEl.getBoundingClientRect();
      const k0: Box = {
        l: m.left,
        t: m.top + (window.scrollY - startScroll),
        w: m.width,
        h: m.height,
        rx: m.width / 2,
        ry: narrow ? m.width * 0.34 : m.width / 2,
        rb: narrow ? 22 : 24,
      };
      // K1: the same arch, grown until it lies beyond every screen edge.
      const w1 = vw * 1.3;
      const ry1 = (w1 / 2) * (k0.ry / k0.rx);
      const k1: Box = {
        l: (vw - w1) / 2,
        t: -ry1 - 40,
        w: w1,
        h: vh + ry1 + 80,
        rx: w1 / 2,
        ry: ry1,
        rb: 0,
      };
      const screen: Box = { l: 0, t: 0, w: vw, h: vh, rx: 0, ry: 0, rb: 0 };

      const cover = (box: Box) => Math.max(box.w / iw, box.h / ih);
      const anchor = (box: Box): [number, number] => [box.l + fx * box.w, box.t + fy * box.h];

      let clip: Box;
      let scale: number;
      let point: [number, number];
      let veilOpacity = 0;
      if (p < 0.46) {
        const a = ease(clamp((p - 0.06) / 0.34));
        clip = mixBox(k0, k1, a);
        scale = Math.exp(mix(Math.log(cover(k0)), Math.log(cover(screen)), a));
        const [x0, y0] = anchor(k0);
        const [x1, y1] = anchor(screen);
        point = [mix(x0, x1, a), mix(y0, y1, a)];
        veilOpacity = 1 - a;
      } else {
        // Full screen until it has faded away.
        clip = k1;
        scale = cover(screen);
        point = anchor(screen);
      }

      // Never leave a gap: cover the visible part of the frame.
      const left = Math.max(clip.l, 0);
      const right = Math.min(clip.l + clip.w, vw);
      const top = Math.max(clip.t, 0);
      const bottom = Math.min(clip.t + clip.h, vh);
      const [px, py] = point;
      scale = Math.max(
        scale,
        fx > 0 ? (px - left) / (fx * iw) : 0,
        fx < 1 ? (right - px) / ((1 - fx) * iw) : 0,
        fy > 0 ? (py - top) / (fy * ih) : 0,
        fy < 1 ? (bottom - py) / ((1 - fy) * ih) : 0,
      );

      frame.style.visibility = "visible";
      // Until it has faded in, let the pointer through: at Section 02's
      // scroll lock p is just above 0, and the near-invisible frame would
      // otherwise sit over the mirror beneath it and block its hover.
      frame.style.pointerEvents = p < 0.06 ? "none" : "";
      // In over the mirror; out, whole screen, over the session strip.
      frame.style.opacity = String(Math.min(clamp(p / 0.06), 1 - ease(clamp((p - 0.52) / 0.43))));
      frame.style.left = `${clip.l}px`;
      frame.style.top = `${clip.t}px`;
      frame.style.width = `${clip.w}px`;
      frame.style.height = `${clip.h}px`;
      frame.style.borderRadius = `${clip.rx}px ${clip.rx}px ${clip.rb}px ${clip.rb}px / ${clip.ry}px ${clip.ry}px ${clip.rb}px ${clip.rb}px`;
      img.style.width = `${iw * scale}px`;
      img.style.height = `${ih * scale}px`;
      img.style.left = `${px - fx * iw * scale - clip.l}px`;
      img.style.top = `${py - fy * ih * scale - clip.t}px`;
      veil.style.opacity = String(veilOpacity);

      // Problem → solution, centred on the full-screen photograph.
      const chosen = getSessionMatches() !== null;
      const problemText = chosen ? `“${mirror.label}”` : "Your solution";
      if (problem.textContent !== problemText) problem.textContent = problemText;
      const solutionText = SOLUTION[session.category];
      if (solution.textContent !== solutionText) solution.textContent = solutionText;
      const captionIn = ease(clamp((p - 0.28) / 0.12));
      const captionOut = ease(clamp((p - 0.56) / 0.14));
      const captionOpacity = Math.min(captionIn, 1 - captionOut);
      caption.style.visibility = captionOpacity > 0 ? "visible" : "hidden";
      caption.style.opacity = String(captionOpacity);
      caption.style.translate = `0 ${(1 - captionIn) * 16 - captionOut * 16}px`;

      // The other mirrors fall away; the chosen one hides under the frame.
      mirrorEls().forEach((el, i) => {
        const fall = clamp((p - 0.06) / 0.24);
        el.style.opacity = String(i === index ? 1 - clamp(p / 0.06) : 1 - fall);
        el.style.translate = i === index ? "" : `0 ${fall * 48}px`;
      });
      // The other panels come into view alongside; the matching one waits
      // for the frame to land.
      // The strip stays as it is: the photograph fades away over it.
    };

    const holdExtra = (self: ScrollTrigger) => {
      const range = self.end - self.start;
      return range > 0 ? Math.min(4, (HOLD_SVH * window.innerHeight) / range) : 0;
    };
    const sequenceProgress = (self: ScrollTrigger) => stretchHold(self.progress, holdExtra(self));

    // Linger: once per downward pass, hold the page inside the caption's
    // hold for LINGER_MS before it may scroll on.
    let lingerArmed = true;
    let lingerUntil = 0;
    let lingerY = 0;
    let advanceTimer = 0;
    let advanceFrame = 0;
    let advancing = false;
    const lingering = () => performance.now() < lingerUntil;
    const cancelAdvance = () => {
      window.clearTimeout(advanceTimer);
      window.cancelAnimationFrame(advanceFrame);
      advancing = false;
      lingerUntil = 0;
    };
    // After the linger: scroll on to Section 03 (the strip at the top).
    const autoAdvance = () => {
      const from = window.scrollY;
      const to = trigger.end;
      if (to <= from + 1) return;
      advancing = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = clamp((now - t0) / AUTO_MS);
        window.scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" });
        if (t < 1 && advancing) advanceFrame = window.requestAnimationFrame(step);
        else advancing = false;
      };
      advanceFrame = window.requestAnimationFrame(step);
    };
    const holdBounds = (self: ScrollTrigger) => {
      const range = self.end - self.start;
      const extra = holdExtra(self);
      const holdStart = self.start + HOLD_AT * (1 - extra) * range;
      return [holdStart, holdStart + extra * range] as const;
    };

    // The caption's "generating" state: idle (dim branch), loading (the
    // branch filling), ready (the solution shown).
    let loadTimer = 0;
    const setLoad = (state: "idle" | "loading" | "ready") => {
      if (caption.dataset.load !== state) caption.dataset.load = state;
    };
    const resetLoad = () => {
      window.clearTimeout(loadTimer);
      setLoad("idle");
    };
    // Not on a fresh downward pass (back up from Section 03, a reload or a
    // jump into the hold): the solution is shown without loading.
    const settleLoad = (self: ScrollTrigger) => {
      const [holdStart] = holdBounds(self);
      if (window.scrollY >= holdStart && caption.dataset.load === "idle") setLoad("ready");
    };

    const updateLinger = (self: ScrollTrigger) => {
      const [holdStart, holdEnd] = holdBounds(self);
      const y = window.scrollY;
      if (y < holdStart - 2) {
        lingerArmed = true;
        resetLoad();
        if (!advancing) cancelAdvance();
        return;
      }
      if (lingerArmed && self.direction > 0 && y >= holdStart) {
        lingerArmed = false;
        setLoad("loading");
        window.clearTimeout(loadTimer);
        loadTimer = window.setTimeout(() => setLoad("ready"), LOAD_MS);
        lingerUntil = performance.now() + LINGER_MS;
        // Wait in the middle of the hold, where the caption is centred.
        lingerY = Math.min(y, (holdStart + holdEnd) / 2);
        window.clearTimeout(advanceTimer);
        advanceTimer = window.setTimeout(autoAdvance, LINGER_MS);
      }
      if (lingering() && y > lingerY + 1) {
        window.scrollTo({ top: lingerY, behavior: "instant" });
      }
      settleLoad(self);
    };
    // Down is held while lingering or advancing; up cancels and hands back.
    const holding = () => lingering() || advancing;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY < 0 && holding()) cancelAdvance();
      else if (event.deltaY > 0 && holding()) event.preventDefault();
    };
    let touchY = 0;
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY ?? 0;
      // Finger moving up = page scrolling down.
      if (y > touchY && holding()) cancelAdvance();
      else if (y < touchY && holding()) event.preventDefault();
    };
    const DOWN_KEYS = new Set(["ArrowDown", "PageDown", "End", " ", "Spacebar"]);
    const onKeyDown = (event: KeyboardEvent) => {
      if (!holding()) return;
      if (DOWN_KEYS.has(event.key) && !event.shiftKey) event.preventDefault();
      else if (["ArrowUp", "PageUp", "Home"].includes(event.key) || event.shiftKey) cancelAdvance();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    const trigger = ScrollTrigger.create({
      // Starts exactly where Section 02's scroll lock holds (the section's
      // foot at the viewport's foot), so the zoom never covers the options
      // while the visitor is held there.
      trigger: mirrorList.closest("section") ?? mirrorList,
      start: "bottom bottom",
      endTrigger: strip,
      end: "top top",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        startScroll = self.start;
        updateLinger(self);
        render(sequenceProgress(self));
      },
      onRefresh: (self) => {
        startScroll = self.start;
        settleLoad(self);
        render(sequenceProgress(self));
      },
    });
    const onResize = () => render(progress);
    window.addEventListener("resize", onResize);
    const unsubscribe = subscribeSessionMatches(() => render(progress));

    return () => {
      trigger.kill();
      cancelAdvance();
      window.clearTimeout(loadTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      unsubscribe();
      reset();
    };
  }, [still]);

  if (still) return null;
  // Portalled to <body>: inside a section it would sit in that section's
  // stacking context, beneath the sections before it. pointer-events stay
  // on while it is visible, so the header can read the photograph beneath
  // it; it covers the screen then anyway.
  return createPortal(
    <>
      <div className="handover" ref={frameRef} aria-hidden="true">
        <img ref={imgRef} alt="" />
        <div className="mirror-veil" ref={veilRef} />
      </div>
      <div className="handover-caption" ref={captionRef} data-load="idle" aria-hidden="true">
        <p className="handover-problem" ref={problemRef} />
        {/* The loader and the solution share one spot; one fades for the other. */}
        <div className="handover-result">
          <div className="handover-loader">
            <span className="handover-branch-glow">
              <span className="handover-branch" />
            </span>
            <p className="handover-loading">Finding your match</p>
          </div>
          <p className="handover-solution" ref={solutionRef} />
        </div>
      </div>
    </>,
    document.body,
  );
}
