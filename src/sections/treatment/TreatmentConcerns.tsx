/* ---------------------------------------------------------------------------
 * Individual treatment: Targeted Concerns (optional, directly below the
 * hero): a small heading and the concerns as outlined pills, centred (the
 * Advanced Scalp Care sheet, the owner, 9 December 2026). Entrance
 * (useTrialReveal): it rises in. Reduced motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { useId, useRef } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import { Motif } from "@/components/Motif";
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
        {/* Boxed with the statement beneath, as the homepage's KOMO in the
            press panel (the owner, 18 December 2026): a faint stem in the
            corner, the branch under the heading. */}
        <Motif name="leaves" className="press-stem press-stem-left tt-box-motif" />
        <h2 className="tt-concerns-heading" id={headingId}>
          {section.heading}
          <Motif name="branch" className="motif-divider press-branch tt-box-motif" />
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
