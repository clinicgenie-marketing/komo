/**
 * Section 02 ⇄ 03: "entering the reflection".
 *
 * enter: a fixed copy of the chosen box's photograph (with its glass label)
 *   starts from the box's exact position, arch and crop. The label, the
 *   other boxes and the heading fade as it grows, over ENTER_S, to the full
 *   screen; the arch eases out and the crop follows (same object-position,
 *   so the subject stays in view). At full screen the page moves to
 *   Section 03 underneath, whose scene shows the same photograph
 *   full-bleed with the same focal point, so the copy fades away over an
 *   identical picture. Then Section 03 brings in its title and sessions
 *   ("reflection:entered").
 * back: the reverse. The copy covers the screen, the page returns to
 *   Section 02, the copy shrinks into the originating box while the grid
 *   and heading come back, and focus returns to the box.
 *
 * Reduced motion: a short crossfade through the photograph; no zoom.
 * Native scrolling is never blocked; the copy takes no pointer events.
 */
import { gsap } from "gsap";
import { SIZES, mediaUrl, responsive } from "@/lib/media";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const reduced = () => window.matchMedia(REDUCED_MOTION).matches;

export const REFLECTION_ENTERED = "reflection:entered";
/** The visitor scrolled during the zoom: it was let go, the page left alone. */
export const REFLECTION_CANCELLED = "reflection:cancelled";

/**
 * The zoom never holds the page. While it runs, the visitor's own scrolling
 * (wheel, touch, scroll keys) cancels it: `cancel` is called once and the
 * page stays wherever they take it. Returns the function that stops
 * listening.
 */
function untilScrolled(cancel: () => void) {
  const keys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);
  const onKey = (event: KeyboardEvent) => {
    if (keys.has(event.key)) stop(true);
  };
  const onScroll = () => stop(true);
  const stop = (cancelled = false) => {
    window.removeEventListener("wheel", onScroll);
    window.removeEventListener("touchmove", onScroll);
    window.removeEventListener("keydown", onKey);
    if (cancelled) cancel();
  };
  window.addEventListener("wheel", onScroll, { passive: true });
  window.addEventListener("touchmove", onScroll, { passive: true });
  window.addEventListener("keydown", onKey);
  return () => stop();
}

/** Length of the zoom into (and out of) the chosen photograph, seconds. */
const ENTER_S = 1.1;
/** Reduced motion: each half of the crossfade, seconds. */
const FADE_S = 0.22;

let active: gsap.core.Timeline | null = null;

function overlay(src: string, focus: string, label?: string, poster?: string) {
  const frame = document.createElement("div");
  frame.className = "reflection";
  frame.setAttribute("aria-hidden", "true");
  const img = document.createElement("img");
  const full = responsive(src, SIZES.full);
  if (full.srcSet) {
    img.sizes = full.sizes;
    img.srcset = full.srcSet;
  }
  img.src = full.src;
  // The box's own size beneath carries the picture if this one fails.
  img.onerror = () => {
    img.style.visibility = "hidden";
  };
  img.alt = "";
  img.style.objectPosition = focus;
  // Until the full-screen size has loaded, the source's own (already
  // loaded) copy shows beneath it with the same crop, so the zoom never
  // starts on an empty frame.
  frame.style.background = `url("${poster ?? mediaUrl(src, 480)}") ${focus} / cover no-repeat`;
  frame.append(img);
  if (label) {
    // The box's glass label, carried over so it can fade as the zoom starts.
    const title = document.createElement("span");
    title.className = "treatment-title reflection-label";
    title.textContent = label;
    frame.append(title);
  }
  document.body.append(frame);
  return frame;
}

const CORNERS = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius",
] as const;

const boxOf = (el: HTMLElement) => {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  // GSAP tweens each corner as one radius (it drops a "/ vertical" part),
  // so give it each corner's horizontal radius in px from the start: the
  // copy's first frame then has exactly the arch it keeps (Section 02's
  // arches are semicircles, equal both ways).
  const borderRadius = CORNERS.map((corner) => {
    const horizontal = style[corner].split(" ")[0];
    return horizontal.endsWith("%")
      ? `${(parseFloat(horizontal) / 100) * rect.width}px`
      : horizontal;
  }).join(" ");
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    borderRadius,
  };
};

// The page's own width, without the scrollbar: the size of Section 03's
// photograph, so the copy lands exactly on it.
const fullScreen = () => ({
  left: 0,
  top: 0,
  width: document.documentElement.clientWidth,
  height: window.innerHeight,
  borderRadius: "0px",
});

const jumpTo = (y: number) => window.scrollTo({ top: y, behavior: "instant" });

/** Short crossfade through the photograph (reduced motion). */
function crossfade(src: string, focus: string, between: () => void, after: () => void) {
  const frame = overlay(src, focus);
  gsap.set(frame, { ...fullScreen(), opacity: 0 });
  active = gsap
    .timeline({ onComplete: () => frame.remove() })
    .to(frame, { opacity: 1, duration: FADE_S, ease: "sine.out" })
    .add(between)
    .to(frame, { opacity: 0, duration: FADE_S, ease: "sine.in", onComplete: after });
}

export function enterReflection(options: {
  photo: HTMLElement;
  src: string;
  focus: string;
  /** The box's label, faded as the zoom starts. */
  label?: string;
  /** URL of the source photograph as already drawn on screen, shown until
      the full-screen size has loaded. */
  poster?: string;
  /** The rest of Section 02 (heading, other boxes), faded as it grows. */
  fade?: HTMLElement[];
  /** Scroll position of Section 03's scene. */
  targetY: () => number;
  focusTarget?: () => HTMLElement | null;
}) {
  active?.progress(1);
  const done = () => {
    window.dispatchEvent(new Event(REFLECTION_ENTERED));
    options.focusTarget?.()?.focus({ preventScroll: true });
  };
  const rest = options.fade ?? [];
  if (reduced()) {
    crossfade(options.src, options.focus, () => jumpTo(options.targetY()), done);
    return;
  }
  const frame = overlay(options.src, options.focus, options.label, options.poster);
  const label = frame.querySelector(".reflection-label");
  gsap.set(frame, boxOf(options.photo));
  const timeline = gsap.timeline({ onComplete: () => frame.remove() });
  active = timeline;
  // Scrolling during the zoom lets it go: the copy fades where it is, the
  // gallery comes back, and the page stays with the visitor.
  const release = untilScrolled(() => {
    timeline.kill();
    if (active === timeline) active = null;
    gsap.to(rest, { opacity: 1, duration: 0.3, ease: "sine.out", clearProps: "opacity" });
    gsap.to(frame, {
      opacity: 0,
      duration: 0.3,
      ease: "sine.out",
      onComplete: () => frame.remove(),
    });
    window.dispatchEvent(new Event(REFLECTION_CANCELLED));
  });
  if (label) active.to(label, { opacity: 0, duration: 0.3, ease: "sine.out" }, 0);
  if (rest.length) active.to(rest, { opacity: 0, duration: 0.45, ease: "sine.out" }, 0);
  active
    .to(frame, { ...fullScreen(), duration: ENTER_S, ease: "power2.inOut" }, 0)
    .add(() => {
      release();
      jumpTo(options.targetY());
      // Section 02 is off screen now: put it back as it was.
      gsap.set(rest, { clearProps: "opacity" });
      done();
    })
    .to(frame, { opacity: 0, duration: 0.45, ease: "sine.out" }, "+=0.08");
}

export function leaveReflection(options: {
  src: string;
  focus: string;
  /** The box's label, restored as the copy lands. */
  label?: string;
  /** Scroll position that shows Section 02's boxes. */
  targetY: () => number;
  /** The originating box's photograph (measured after the page moves). */
  photo: () => HTMLElement | null;
  /** The rest of Section 02 (heading, other boxes), restored as it shrinks. */
  fade?: () => HTMLElement[];
  /** Gets focus at the end. */
  focusTarget: () => HTMLElement | null;
}) {
  active?.progress(1);
  const finish = () => options.focusTarget()?.focus({ preventScroll: true });
  if (reduced()) {
    crossfade(options.src, options.focus, () => jumpTo(options.targetY()), finish);
    return;
  }
  const frame = overlay(options.src, options.focus, options.label);
  const label = frame.querySelector(".reflection-label");
  if (label) gsap.set(label, { opacity: 0 });
  gsap.set(frame, { ...fullScreen(), opacity: 0 });
  active = gsap
    .timeline({ onComplete: () => frame.remove() })
    .to(frame, { opacity: 1, duration: 0.3, ease: "sine.in" })
    .add(() => {
      jumpTo(options.targetY());
      const photo = options.photo();
      if (!photo) {
        active?.progress(1);
        frame.remove();
        finish();
        return;
      }
      const rest = options.fade?.() ?? [];
      gsap.set(rest, { opacity: 0 });
      active?.to(frame, { ...boxOf(photo), duration: ENTER_S, ease: "power2.inOut" });
      active?.to(
        rest,
        { opacity: 1, duration: 0.5, ease: "sine.in", clearProps: "opacity" },
        `-=${0.5}`,
      );
      if (label) active?.to(label, { opacity: 1, duration: 0.3, ease: "sine.in" }, "-=0.3");
      active?.add(finish);
    });
}
