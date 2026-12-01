/**
 * Section 02 ⇄ 03: "entering the reflection".
 *
 * enter: a fixed copy of the chosen box's photograph grows from the box's
 *   exact box, arch and crop (same object-position) to the full screen. At
 *   full screen the page moves to Section 03 underneath, whose scene shows
 *   the same photograph full-bleed with the same focal point, so the copy
 *   fades away over an identical picture. Then Section 03 brings in its
 *   title and sessions ("reflection:entered").
 * back: the reverse. The copy covers the screen, the page returns to
 *   Section 02, the copy shrinks into the originating box and focus goes
 *   back to it.
 *
 * Reduced motion: the page moves at once and focus follows; no copy.
 * Native scrolling is never blocked; the copy takes no pointer events.
 */
import { gsap } from "gsap";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const reduced = () => window.matchMedia(REDUCED_MOTION).matches;

export const REFLECTION_ENTERED = "reflection:entered";

let active: gsap.core.Timeline | null = null;

function overlay(src: string, focus: string) {
  const frame = document.createElement("div");
  frame.className = "reflection";
  frame.setAttribute("aria-hidden", "true");
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.style.objectPosition = focus;
  frame.append(img);
  document.body.append(frame);
  return frame;
}

const boxOf = (el: HTMLElement) => {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    borderRadius: style.borderRadius,
  };
};

const fullScreen = () => ({
  left: 0,
  top: 0,
  width: window.innerWidth,
  height: window.innerHeight,
  borderRadius: "0px",
});

const jumpTo = (y: number) => window.scrollTo({ top: y, behavior: "instant" });

export function enterReflection(options: {
  photo: HTMLElement;
  src: string;
  focus: string;
  /** Scroll position of Section 03's scene. */
  targetY: () => number;
  focusTarget?: () => HTMLElement | null;
}) {
  active?.progress(1);
  const done = () => {
    window.dispatchEvent(new Event(REFLECTION_ENTERED));
    options.focusTarget?.()?.focus({ preventScroll: true });
  };
  if (reduced()) {
    jumpTo(options.targetY());
    done();
    return;
  }
  const frame = overlay(options.src, options.focus);
  gsap.set(frame, boxOf(options.photo));
  active = gsap
    .timeline({ onComplete: () => frame.remove() })
    .to(frame, { ...fullScreen(), duration: 0.95, ease: "power3.inOut" })
    .add(() => {
      jumpTo(options.targetY());
      done();
    })
    .to(frame, { opacity: 0, duration: 0.45, ease: "sine.out" }, "+=0.08");
}

export function leaveReflection(options: {
  src: string;
  focus: string;
  /** Scroll position that shows Section 02's boxes. */
  targetY: () => number;
  /** The originating box's photograph (measured after the page moves). */
  photo: () => HTMLElement | null;
  /** Gets focus at the end. */
  focusTarget: () => HTMLElement | null;
}) {
  active?.progress(1);
  const finish = () => options.focusTarget()?.focus({ preventScroll: true });
  if (reduced()) {
    jumpTo(options.targetY());
    finish();
    return;
  }
  const frame = overlay(options.src, options.focus);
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
      active?.to(frame, { ...boxOf(photo), duration: 0.9, ease: "power3.inOut" });
      active?.to(frame, { opacity: 0, duration: 0.3, ease: "sine.out", onStart: finish });
    });
}
