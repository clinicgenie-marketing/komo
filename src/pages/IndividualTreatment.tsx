/* ---------------------------------------------------------------------------
 * KOMO Individual Treatment Master Template V1.0: one template for every
 * individual treatment page. The page's words, photographs and links come
 * from src/content/individualTreatments.ts; nothing here is treatment
 * specific.
 *
 *   01 The Intimate Ritual        TreatmentHero
 *      Targeted Concerns          TreatmentConcerns (optional, after 01)
 *      The Quote                  TreatmentQuote (optional, after 01)
 *   02 The Lens of Care           TreatmentConsultation (hotspots)
 *   03 Care, Personalised         TreatmentPersonalisation (Living Portrait)
 *      The Steps                  TreatmentSteps (optional, after 03)
 *   04 Finding Your Ritual        TreatmentComparison (optional)
 *   (02–04 in the page's own order, where its copy sets them otherwise)
 *      Short answers              TreatmentAnswers (the English pages: the
 *                                 Phase 1 field guide's short sections,
 *                                 placed by the data's `sections`, which then
 *                                 sets the whole order between the hero and 05)
 *      The visit               TreatmentVisit: the press box, the time,
 *                                 Find KOMO, the Orchard rating (shared)
 *   05 The Final Ritual           the shared FinalRitual, with the page's own
 *                                 invitation; its ivory dome is the shallow
 *                                 concave cream-to-green curve, and its
 *                                 water, ground and footer are unchanged.
 *
 * One continuous cream canvas from the hero to the Final Ritual. Styles:
 * src/styles/individual-treatment.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { VISIT_TIME, type IndividualTreatment, type MiddleSection } from "@/content/individualTreatments";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { TreatmentComparison } from "@/sections/treatment/TreatmentComparison";
import { TreatmentConsultation } from "@/sections/treatment/TreatmentConsultation";
import { TreatmentHero } from "@/sections/treatment/TreatmentHero";
import { TreatmentPersonalisation } from "@/sections/treatment/TreatmentPersonalisation";
import { TreatmentQuote } from "@/sections/treatment/TreatmentQuote";
import { TreatmentConcerns } from "@/sections/treatment/TreatmentConcerns";
import { TreatmentSteps } from "@/sections/treatment/TreatmentSteps";
import { TreatmentAnswers } from "@/sections/treatment/TreatmentAnswers";
import { TreatmentVisit } from "@/sections/treatment/TreatmentVisit";

const ORDER: MiddleSection[] = ["concerns", "quote", "consultation", "personalisation", "steps", "comparison"];

export function IndividualTreatmentPage({ page }: { page: IndividualTreatment }) {
  const middle = {
    concerns: page.concerns ? (
      <TreatmentConcerns key="concerns" section={page.concerns} />
    ) : null,
    quote: page.quote ? <TreatmentQuote key="quote" quote={page.quote} /> : null,
    consultation: (
      <TreatmentConsultation
        key="consultation"
        section={page.consultation}
        time={
          page.timeWithConsultation
            ? { ...VISIT_TIME, photo: page.timePhoto ?? VISIT_TIME.photo }
            : undefined
        }
      />
    ),
    personalisation: page.personalisation ? (
      <TreatmentPersonalisation key="personalisation" section={page.personalisation} />
    ) : null,
    steps: page.steps ? <TreatmentSteps key="steps" section={page.steps} /> : null,
    comparison: page.comparison ? (
      <TreatmentComparison key="comparison" section={page.comparison} />
    ) : null,
    visit: <TreatmentVisit key="visit" id={page.id} withoutTime={page.timeWithConsultation} />,
  };
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      {/* tt--<id>: a page's own trial looks (Signature, 22 December 2026). */}
      <main id="main" className={`tt tt--${page.id}`}>
        <TreatmentHero hero={page.hero} />
        {(page.sections ?? page.order ?? ORDER).map((part, index) =>
          typeof part === "string" ? (
            middle[part]
          ) : (
            <TreatmentAnswers key={`answers-${index}`} section={part} />
          ),
        )}
        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
