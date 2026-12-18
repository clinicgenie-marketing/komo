/* ---------------------------------------------------------------------------
 * Individual treatment: The Steps (optional, after Care, Personalised).
 *
 * The treatment's steps in order (the Advanced Scalp Care sheet, the owner,
 * 9 December 2026): an eyebrow and heading, then a numbered list in two
 * columns on wide screens (one on phones), each number set light in the
 * brand green beside its step. Entrance (useTrialReveal): the words, then
 * the steps one after another. Reduced motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { useId, useRef, type CSSProperties } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import type { IndividualTreatment } from "@/content/individualTreatments";

export function TreatmentSteps({
  section,
}: {
  section: NonNullable<IndividualTreatment["steps"]>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();

  return (
    <section ref={sectionRef} className="tt-section tt-steps" aria-labelledby={headingId}>
      <div className="tt-wrap">
        <header className="tt-copy tt-steps-head">
          {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
          <h2 className="tt-title" id={headingId}>
            {section.heading}
          </h2>
          {section.lead ? <p className="tt-body">{section.lead}</p> : null}
        </header>
        <ol
          className="tt-steps-list"
          style={{ "--rows": Math.ceil(section.items.length / 2) } as CSSProperties}
        >
          {section.items.map((step, index) => (
            <li key={step} style={{ "--step": index } as CSSProperties}>
              <span className="tt-step-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="tt-step-name">{step}</span>
            </li>
          ))}
        </ol>
        {section.note ? <p className="tt-body tt-steps-note">{section.note}</p> : null}
      </div>
    </section>
  );
}
