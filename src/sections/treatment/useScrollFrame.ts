/**
 * Scroll-linked drawing for the individual treatment pages (parallax, the
 * Living Portrait's curve): `onFrame` runs at most once per animation frame,
 * and only while the element is on or near the screen. No React state is
 * set on scroll; the caller writes styles or attributes directly. Nothing
 * runs with reduced motion: the caller shows the finished state.
 */
import { useEffect, useRef, type RefObject } from "react";

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function useScrollFrame(
  ref: RefObject<HTMLElement | null>,
  onFrame: (rect: DOMRect, viewport: number) => void,
) {
  const frame = useRef(onFrame);
  frame.current = onFrame;

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia(REDUCED_MOTION).matches) return;
    let raf = 0;
    let listening = false;
    const tick = () => {
      raf = 0;
      frame.current(element.getBoundingClientRect(), window.innerHeight);
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      const method = on ? "addEventListener" : "removeEventListener";
      window[method]("scroll", request, { passive: true } as AddEventListenerOptions);
      window[method]("resize", request);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        listen(visible);
        if (visible) request();
      },
      { rootMargin: "20% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      listen(false);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** How far an element has travelled through the screen: 0 as its top
    enters at the bottom, 1 as its bottom leaves at the top. */
export function travel(rect: DOMRect, viewport: number) {
  return Math.min(1, Math.max(0, (viewport - rect.top) / (viewport + rect.height)));
}
