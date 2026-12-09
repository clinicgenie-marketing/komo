/* ---------------------------------------------------------------------------
 * "Back to top": a small glass button fixed at the bottom right of every
 * page. Hidden on the first screen; it appears once the visitor has scrolled
 * a screen down, and returns them to the hero beneath a lifting mist. Rendered from the shared footer (Footer.tsx) into <body>,
 * so no section's stacking or transform affects it.
 * Styles: .back-to-top in index.css.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUp } from "lucide-react";
import { ui } from "@/content/ui";

const LABEL = ui.backToTop;

export function BackToTop() {
  const [shown, setShown] = useState(false);
  const veilRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight * 0.9);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // The return to the hero: a warm ivory mist gathers over the page, the
  // page goes to the top behind it, then the mist lifts off the hero. (A
  // long scroll back up would run every section's animation in reverse.)
  const toTop = async () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const veil = veilRef.current;
    if (!calm && veil && !busy.current) {
      busy.current = true;
      veil.dataset.active = "";
      await veil.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 420,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      }).finished;
      window.scrollTo({ top: 0, behavior: "auto" });
      // Let the hero settle at the top before it is shown.
      await new Promise((done) => setTimeout(done, 160));
      await veil.animate(
        [
          { opacity: 1, transform: "none" },
          { opacity: 0, transform: "translateY(-6%) scale(1.04)" },
        ],
        { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      ).finished;
      veil.getAnimations().forEach((animation) => animation.cancel());
      delete veil.dataset.active;
      busy.current = false;
    } else if (!busy.current) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    // Keyboard and screen-reader users continue from the top of the page.
    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  };

  return createPortal(
    <>
      <div className="to-top-veil" ref={veilRef} aria-hidden="true" />
      <button
        type="button"
        className="back-to-top"
        data-shown={shown || undefined}
        aria-label={LABEL}
        title={LABEL}
        tabIndex={shown ? 0 : -1}
        onClick={toTop}
      >
        <ArrowUp aria-hidden="true" size={20} strokeWidth={1.5} />
      </button>
    </>,
    document.body,
  );
}
