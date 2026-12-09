/* ---------------------------------------------------------------------------
 * Individual treatment: The Quote (optional, the page data's `quote`).
 *
 * One line set large and light in the brand green, between a muted opening
 * mark and a closing mark, a fine rule beneath (the Advanced Scalp Care
 * sheet, the owner, 9 December 2026). Entrance (useTrialReveal): it rises
 * in. Reduced motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { useTrialReveal } from "@/components/TrialCollection";

export function TreatmentQuote({ quote }: { quote: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });

  return (
    <section ref={sectionRef} className="tt-section tt-quote">
      <div className="tt-wrap">
        <figure className="tt-quote-figure">
          <span className="tt-quote-mark tt-quote-mark--open" aria-hidden="true">
            “
          </span>
          <blockquote className="tt-quote-text">
            <p>{quote}</p>
          </blockquote>
          <span className="tt-quote-mark tt-quote-mark--close" aria-hidden="true">
            ”
          </span>
        </figure>
      </div>
    </section>
  );
}
