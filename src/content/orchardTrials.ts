/**
 * 08b Orchard Trial Collection: the homepage section headed "Which Orchard
 * trial is right for you?" (src/sections/OrchardTrials.tsx), between
 * Google Reviews and the footer (in place of The Final Ritual).
 *
 * COPY: docs/content/KOMO_Orchard_Trials.md, word for word, except the
 * three card descriptions, from "KOMO Homepage Concern Blocks Copy", and
 * the intro, the client's own words (both 8 December 2026). Do not alter
 * names, durations, prices, descriptions or the voucher conditions here
 * without an approved change to that document.
 */
import { images, type ImageSlot } from "@/content/images";
import type { TreatmentId } from "@/content/treatments";

export const ORCHARD_TRIALS = {
  heading: "Which Orchard trial is right for you?",
  /** Two lines, as given: set with a break between them. */
  intro: [
    "Try Signature for personalised scalp care or Waterfall for warm water and a slow scalp massage. Each is S$58.",
    "For dry lengths, try Moisturising Cuticle.",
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
  /** The treatment's own page (src/content/individualTreatments.ts): where
      the homepage's trial action leads. */
  page: string;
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
    description: "Six scalp treatment options, matched gently to how your scalp feels.",
    trialPrice: "S$58 trial",
    usualPrice: "Usual S$198",
    image: images.sessions.signature,
    focus: "60% 45%",
    cta: {
      label: "Choose Signature",
      href: orchardTrialRequest("scalp-care", "Signature Scalp Care"),
    },
    page: "/treatments/scalp-care/signature/",
  },
  {
    id: "waterfall",
    duration: "50 min",
    name: "Aromatic Waterfall Relaxing Scalp Spa",
    nameLines: ["Aromatic Waterfall", "Relaxing Scalp Spa"],
    description: "A head spa ritual of warm water, aromatherapy and gentle steam.",
    trialPrice: "S$58 trial",
    usualPrice: "Usual S$198",
    image: images.sessions.waterfall,
    focus: "50% 45%",
    cta: {
      label: "Choose Waterfall",
      href: orchardTrialRequest("scalp-spa", "Aromatic Waterfall Relaxing Scalp Spa"),
    },
    page: "/treatments/head-spa/waterfall/",
  },
  {
    id: "moisturising-cuticle",
    duration: "65 min",
    name: "Moisturising Cuticle Hair Care",
    nameLines: ["Moisturising Cuticle", "Hair Care"],
    description: "A frizzy hair treatment that brings comfort back to dry lengths.",
    trialPrice: "S$88 trial",
    usualPrice: "Usual S$288",
    image: images.sessions.moisturisingCuticle,
    focus: "45% 45%",
    cta: {
      label: "Choose Moisturising Cuticle",
      href: orchardTrialRequest("hair-care", "Moisturising Cuticle Hair Care"),
    },
    page: "/treatments/hair-care/moisturising-cuticle/",
  },
];
