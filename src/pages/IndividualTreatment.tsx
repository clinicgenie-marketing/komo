/* ---------------------------------------------------------------------------
 * KOMO Individual Treatment Master Template V1.0: one template for every
 * individual treatment page. The page's words, photographs and links come
 * from src/content/individualTreatments.ts; nothing here is treatment
 * specific.
 *
 *   01 The Intimate Ritual        TreatmentHero
 *   02 The Lens of Care           TreatmentConsultation (hotspots)
 *   03 Care, Personalised         TreatmentPersonalisation (Living Portrait)
 *   04 Finding Your Ritual        TreatmentComparison (optional)
 *   (02–04 in the page's own order, where its copy sets them otherwise)
 *   05 The Final Ritual           the shared FinalRitual, with the page's own
 *                                 invitation; its ivory dome is the shallow
 *                                 concave cream-to-green curve, and its
 *                                 water, ground and footer are unchanged.
 *
 * One continuous cream canvas from the hero to the Final Ritual. Styles:
 * src/styles/individual-treatment.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import type { IndividualTreatment, MiddleSection } from "@/content/individualTreatments";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { TreatmentComparison } from "@/sections/treatment/TreatmentComparison";
import { TreatmentConsultation } from "@/sections/treatment/TreatmentConsultation";
import { TreatmentHero } from "@/sections/treatment/TreatmentHero";
import { TreatmentPersonalisation } from "@/sections/treatment/TreatmentPersonalisation";

const ORDER: MiddleSection[] = ["consultation", "personalisation", "comparison"];

export function IndividualTreatmentPage({ page }: { page: IndividualTreatment }) {
  const middle = {
    consultation: <TreatmentConsultation key="consultation" section={page.consultation} />,
    personalisation: (
      <TreatmentPersonalisation key="personalisation" section={page.personalisation} />
    ),
    comparison: page.comparison ? (
      <TreatmentComparison key="comparison" section={page.comparison} />
    ) : null,
  };
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="tt">
        <TreatmentHero hero={page.hero} />
        {(page.order ?? ORDER).map((part) => middle[part])}
        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
