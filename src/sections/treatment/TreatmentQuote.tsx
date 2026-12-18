/* ---------------------------------------------------------------------------
 * Individual treatment: The Quote (optional, the page data's `quote`).
 *
 * A quiet, centred statement beneath the Targeted Concerns (which are
 * centred too), and quieter than them: a small quote badge above it (a
 * rounded square with a bold opening mark, the owner's reference,
 * 10 December 2026, as a pale wash of the brand green), then the line at
 * a reading size in the quiet olive. Entrance (useTrialReveal): the badge settles in, the line
 * rises. Reduced motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import { Motif } from "@/components/Motif";

/** One opening mark: a round bulb with its tail swept up to the right. */
const MARK =
  "M4.3 15C4.3 10.5 6.6 7.4 10.2 6.2l.7 1.7c-2 .9-3.1 2.3-3.3 3.9 1.7.1 3.1 1.5 3.1 3.2a3.2 3.2 0 0 1-6.4 0Z";

export function TreatmentQuote({ quote }: { quote: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });

  return (
    <section ref={sectionRef} className="tt-section tt-quote">
      <div className="tt-wrap">
        <figure className="tt-quote-figure">
          <Motif name="corner" className="press-stem press-stem-right tt-box-motif" />
          {/* Decoration: a blockquote is already announced as a quote. */}
          <span className="tt-quote-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d={MARK} />
              <path d={MARK} transform="translate(8.7 0)" />
            </svg>
          </span>
          <blockquote className="tt-quote-text">
            <p>{quote}</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
