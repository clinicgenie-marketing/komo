/**
 * 08b Orchard Trial Collection: the homepage section headed "Which Orchard
 * trial is right for you?" (src/sections/OrchardTrials.tsx), between
 * Google Reviews and the footer (in place of The Final Ritual).
 *
 * COPY: docs/content/KOMO_Orchard_Trials.md, word for word, except the
 * three card descriptions, from "KOMO Homepage Concern Blocks Copy", and
 * the intro, the client's own words (both 8 December 2026). Do not alter
 * prices, descriptions or the voucher conditions here without an approved
 * change to that document. Each trial's name and duration are read from
 * the treatment menu (src/content/treatments.ts, from
 * docs/content/KOMO_Treatment_Content.csv, the latest official treatment
 * content).
 *
 * Advanced Scalp Care replaces Signature in the set (the owner, 9 December
 * 2026): its card from the Advanced Scalp Care sheet, S$88 first visit,
 * usual S$368, 60 min. Signature stays as `signatureTrial`, outside the
 * set, for its own page's comparison.
 */
import { localise, isZh } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import {
  OFFICIAL_NAMES,
  menuSession,
  type SessionId,
  type TreatmentId,
} from "@/content/treatments";

/** A trial's name and its compact duration ("45 min"), from the menu. */
const fromMenu = (id: SessionId) => ({
  name: menuSession(id).name,
  duration: `${menuSession(id).minutes} min`,
});

export const ORCHARD_TRIALS = {
  heading: "Which KOMO trial is right for you?",
  /** Two lines, as given: set with a break between them. */
  intro: [
    "Try Advanced for targeted care of persistent scalp concerns at S$88, or Waterfall for warm water and a slow scalp massage at S$58.",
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
  `/contact/?service=${category}&message=${encodeURIComponent(`${name} (first visit trial)`)}#visit-form`;

/** Signature Scalp Care: no longer one of the three trials, kept for the
    Signature page's own comparison (src/content/individualTreatments.ts). */
export const signatureTrial: OrchardTrial = {
  id: "signature",
  ...fromMenu("signature-scalp-care"),
  nameLines: [isZh ? "经典" : "Signature", "Scalp Care"],
  description: "Six scalp treatment options, matched gently to how your scalp feels.",
  trialPrice: "S$58 trial",
  usualPrice: "Usual S$198",
  image: images.sessions.signature,
  focus: "60% 45%",
  cta: {
    label: "Choose Signature",
    href: orchardTrialRequest("scalp-care", OFFICIAL_NAMES["signature-scalp-care"]),
  },
  page: "/treatments/scalp-care/signature/",
};

// In this order: Waterfall first, then Advanced (the owner, 11 December
// 2026), then Moisturising Cuticle.
export const orchardTrials: OrchardTrial[] = [
  {
    id: "waterfall",
    ...fromMenu("aromatic-waterfall-relaxing-scalp-spa"),
    nameLines: isZh ? ["芳香瀑布", "舒缓头皮 SPA"] : ["Aromatic Waterfall", "Relaxing Scalp SPA"],
    description: "A head spa ritual of warm water, aromatic oils and gentle steam.",
    trialPrice: "S$58 trial",
    usualPrice: "Usual S$198",
    // Waterfall's thumbnail: the close view (the owner, 10 December 2026).
    image: images.sessions.waterfallCloseup,
    focus: "58% 45%",
    cta: {
      label: "Choose Waterfall",
      href: orchardTrialRequest(
        "scalp-spa",
        OFFICIAL_NAMES["aromatic-waterfall-relaxing-scalp-spa"],
      ),
    },
    page: "/treatments/head-spa/waterfall/",
  },
  {
    id: "advanced",
    ...fromMenu("advanced-scalp-care"),
    nameLines: [isZh ? "进阶" : "Advanced", "Scalp Care"],
    description: "A targeted treatment for moderate to persistent scalp concerns.",
    trialPrice: "S$88 trial",
    usualPrice: "Usual S$368",
    image: images.sessions.advanced,
    focus: "50% 45%",
    cta: {
      label: "Choose Advanced",
      href: orchardTrialRequest("scalp-care", OFFICIAL_NAMES["advanced-scalp-care"]),
    },
    page: "/treatments/scalp-care/advanced/",
  },
  {
    id: "moisturising-cuticle",
    ...fromMenu("moisturising-cuticle-hair-care"),
    nameLines: ["Moisturising Cuticle", "Hair Care"],
    description: "A frizzy hair treatment that brings comfort back to dry lengths.",
    trialPrice: "S$88 trial",
    usualPrice: "Usual S$288",
    image: images.sessions.moisturisingCuticleThumb,
    focus: "50% 50%",
    cta: {
      label: "Choose Moisturising Cuticle",
      href: orchardTrialRequest("hair-care", OFFICIAL_NAMES["moisturising-cuticle-hair-care"]),
    },
    page: "/treatments/hair-care/moisturising-cuticle/",
  },
];

// The Chinese site (src/content/i18n.ts).
localise({ ORCHARD_TRIALS, orchardTrialRequest, signatureTrial, orchardTrials });

/**
 * Usual ("compare at") prices: hidden until KOMO documents the current rates
 * and the basis for comparison (Phase 1 field guide, 18 Dec 2026, page 07).
 * The values stay in the records; set true to show them again.
 */
export const SHOW_USUAL_PRICES = false;
