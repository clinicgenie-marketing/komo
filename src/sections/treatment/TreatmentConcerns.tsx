/* ---------------------------------------------------------------------------
 * Individual treatment: Targeted Concerns (optional, directly below the
 * hero): a small heading and the concerns as outlined pills, centred (the
 * Advanced Scalp Care sheet, the owner, 9 December 2026). Entrance
 * (useTrialReveal): it rises in. Reduced motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { useId, useRef } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import type { IndividualTreatment } from "@/content/individualTreatments";

export function TreatmentConcerns({
  section,
}: {
  section: NonNullable<IndividualTreatment["concerns"]>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();

  return (
    <section ref={sectionRef} className="tt-concerns" aria-labelledby={headingId}>
      <div className="tt-wrap tt-concerns-inner">
        <h2 className="tt-concerns-heading" id={headingId}>
          {section.heading}
        </h2>
        <ul className="tt-concerns-list">
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
