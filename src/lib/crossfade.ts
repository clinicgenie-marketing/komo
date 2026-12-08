/**
 * Photographs lying in one frame, crossfading (opacity only; the frame
 * never moves). The wanted one fades in over the others, which stay as they
 * are until it covers them. Coming back to a photograph that is still
 * showing underneath, the ones above it fade away instead. Either way a
 * fully opaque photograph is always at the bottom of what shows, so a quick
 * run of changes never shows the frame through, and settles on the last.
 */
import { gsap } from "gsap";

const opacityOf = (el: HTMLElement) => Number(gsap.getProperty(el, "opacity"));
const levelOf = (el: HTMLElement) => Number(el.style.zIndex) || 0;

export function crossfadeTo(
  shots: HTMLElement[],
  next: HTMLElement,
  /** The top of the stacking order so far (kept by the caller). */
  level: { current: number },
  options: { seconds: number; instant?: boolean },
) {
  const others = shots.filter((shot) => shot !== next);
  gsap.killTweensOf(shots);
  const settle = () => gsap.set(others, { opacity: 0 });
  if (options.instant) {
    level.current += 1;
    gsap.set(next, { opacity: 1, zIndex: level.current });
    settle();
    return;
  }
  if (opacityOf(next) > 0.01) {
    const above = others.filter((shot) => levelOf(shot) > levelOf(next) && opacityOf(shot) > 0);
    gsap.to(above, { opacity: 0, duration: options.seconds, ease: "sine.inOut" });
  } else {
    level.current += 1;
    gsap.set(next, { opacity: 0, zIndex: level.current });
  }
  gsap.to(next, { opacity: 1, duration: options.seconds, ease: "sine.inOut", onComplete: settle });
}

export const stopCrossfade = (shots: ArrayLike<Element>) => gsap.killTweensOf(shots);
