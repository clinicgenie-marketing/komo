/**
 * 08b Orchard Trial Collection: the homepage section headed "Which Orchard
 * trial is right for you?" (src/sections/OrchardTrials.tsx), between
 * Google Reviews and the footer (in place of The Final Ritual).
 *
 * COPY: docs/content/KOMO_Orchard_Trials.md, word for word. Do not alter
 * names, durations, prices, descriptions or the voucher conditions here
 * without an approved change to that document.
 */
import { images, type ImageSlot } from "@/content/images";
import { HELP_SERVICE } from "@/content/contactPage";
import type { TreatmentId } from "@/content/treatments";

export const ORCHARD_TRIALS = {
  heading: "Which Orchard trial is right for you?",
  intro:
    "Signature and Waterfall are both S$58. Choose Signature to explore care for your scalp. Choose Waterfall for the warm water and massage. If it’s your hair lengths that need attention, choose Moisturising Cuticle.",
  cta: {
    label: "Find my first visit trial",
    href: `/contact/?service=${HELP_SERVICE}&outlet=wheelock#visit-form`,
  },
  /** Shown in full beneath the action: never in a tooltip or behind a toggle. */
  notes: [
    "Your consultant explains the formula and full price before your session.",
    "Your voucher gives you access to the stated trial price under the offer terms. The Orchard team confirms your appointment separately.",
  ],
};

export type OrchardTrial = {
  id: string;
  duration: string;
  name: string;
  /** The name as set in the heading: always these two lines. */
  nameLines: [string, string];
  description: string;
  trialPrice: string;
  usualPrice: string;
  image: ImageSlot;
  /** Where the photograph's crop is centred (CSS object-position). */
  focus: string;
  cta: { label: string; href: string };
};

/** The visit form, with LANDMARK Orchard, the treatment's category and its
    name filled in (the form's own parameters: src/pages/Contact.tsx). Also
    used by /first-visit/ (src/content/firstVisitPage.ts). */
export const orchardTrialRequest = (category: TreatmentId, name: string) =>
  `/contact/?service=${category}&outlet=wheelock&message=${encodeURIComponent(`${name} (Orchard trial)`)}#visit-form`;

export const orchardTrials: OrchardTrial[] = [
  {
    id: "signature",
    duration: "45 min",
    name: "Signature Scalp Care",
    nameLines: ["Signature", "Scalp Care"],
    description:
      "One of six options: Hydrating, Oil Balancing, Soothing, Refreshing, Purifying or Strengthening.",
    trialPrice: "S$58 trial",
    usualPrice: "Usual S$198",
    // The therapist misting the guest's scalp (also "What brings you to
    // KOMO?", Oil balance).
    image: images.concerns.oilBalance,
    focus: "35% 50%",
    cta: { label: "Choose Signature", href: orchardTrialRequest("scalp-care", "Signature Scalp Care") },
  },
  {
    id: "waterfall",
    duration: "50 min",
    name: "Aromatic Waterfall Relaxing Scalp Spa",
    nameLines: ["Aromatic Waterfall", "Relaxing Scalp Spa"],
    description: "Aromatherapy, waterfall scalp massage and warm steam.",
    trialPrice: "S$58 trial",
    usualPrice: "Usual S$198",
    // The guest under the rain shower head (also "What brings you to
    // KOMO?", Relaxation).
    image: images.concerns.relaxationWaterfall,
    focus: "65% 50%",
    cta: {
      label: "Choose Waterfall",
      href: orchardTrialRequest("scalp-spa", "Aromatic Waterfall Relaxing Scalp Spa"),
    },
  },
  {
    id: "moisturising-cuticle",
    duration: "65 min",
    name: "Moisturising Cuticle Hair Care",
    nameLines: ["Moisturising Cuticle", "Hair Care"],
    description: "Care for dry, frizzy lengths.",
    trialPrice: "S$88 trial",
    usualPrice: "Usual S$288",
    // The therapist working treatment through the guest's curls.
    image: images.sessions.moisturisingCuticle,
    focus: "55% 50%",
    cta: {
      label: "Choose Moisturising Cuticle",
      href: orchardTrialRequest("hair-care", "Moisturising Cuticle Hair Care"),
    },
  },
];
