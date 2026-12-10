/**
 * KOMO Individual Treatment Master Template V1.0: the data of each
 * individual treatment page (presentation: src/pages/IndividualTreatment.tsx
 * and src/sections/treatment/).
 *
 *   03 Signature Scalp Care  /treatments/scalp-care/signature/
 *                            docs/content/KOMO_Signature_Scalp_Care.md
 *      Advanced Scalp Care   /treatments/scalp-care/advanced/
 *                            the Advanced Scalp Care sheet (9 December 2026)
 *   04 Aromatic Waterfall    /treatments/head-spa/waterfall/
 *                            docs/content/KOMO_Aromatic_Waterfall_Relaxing_Scalp_Spa.md
 *   05 Moisturising Cuticle  /treatments/hair-care/moisturising-cuticle/
 *                            docs/content/KOMO_Moisturising_Cuticle_Hair_Care.md
 *
 * BENCHMARK: the Advanced Scalp Care page (the owner, 9 December 2026).
 * Every page follows its order: hero, Targeted Concerns, quote,
 * consultation, Care Personalised (options as boxes), steps, comparison,
 * closing. A part with no copy yet is left out.
 *
 * COPY: the approved Markdown, word for word: headings, paragraphs and CTA
 * labels. Change it here only with an approved change to the source file.
 * Section numbers (03.01 …) are internal and never shown.
 *
 * Adding a treatment: a new entry below (copy, photographs, hotspots,
 * options, comparison, closing), an HTML entry and a main.tsx that renders
 * <IndividualTreatmentPage page={individualTreatments.<id>} />, and its
 * `entry` in src/content/launch.ts. Optional parts (hotspots,
 * supporting photographs, options, comparison) are simply left out.
 */
import { localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { orchardTrialRequest, orchardTrials, signatureTrial } from "@/content/orchardTrials";
import { productRange } from "@/content/productRange";
import { SELECTOR_ID } from "@/content/firstVisitPage";
import type { FinalRitualInvitation } from "@/sections/FinalRitual";

export type TreatmentCta = { label: string; href: string };

/** Every treatment page's way back, above its hero's eyebrow. */
export const TREATMENTS_BACK: TreatmentCta = { label: "Back to Treatments", href: "/treatments/" };

/** A photograph and where its crop is centred (CSS object-position). */
export type TreatmentPhoto = {
  image: ImageSlot;
  focus?: string;
  /** Phones and upright tablets (to 860px): another crop centre … */
  mobileFocus?: string;
  /** … or another photograph altogether. */
  mobileImage?: ImageSlot;
};

/** Where a hotspot's box opens, relative to its dot. "auto": beside it,
    on the side with more room, and above it where there is room. */
export type HotspotPlacement = "auto" | "left" | "right" | "above" | "below";

/**
 * A hotspot on one of the consultation photographs. `x` and `y` are a
 * point in the photograph itself (0 to 1 of its full width and height), so
 * the dot stays on its subject however the photograph is cropped. Words:
 * approved copy only.
 */
export type TreatmentHotspot = {
  id: string;
  on: "main" | "first" | "second";
  x: number;
  y: number;
  placement?: HotspotPlacement;
  heading: string;
  body: string;
  /** A small photograph in the box (its alt text from the image slot). */
  photo?: TreatmentPhoto;
  /** Phones and upright tablets (to 860px). */
  mobile?: { x?: number; y?: number; placement?: HotspotPlacement };
};

/**
 * One treatment in 03.04, set as the homepage's trial collection sets it
 * (src/sections/OrchardTrials.tsx): the name on two lines, a description,
 * the first visit price large, the usual price and length beneath, and its
 * own action. Optional parts are simply left out.
 */
export type TreatmentComparisonItem = {
  id: string;
  name: string;
  /** Its side of the toggle (TreatmentComparison), where shorter than the name. */
  toggle?: string;
  /** The name as set: these two lines, where given. */
  nameLines?: [string, string];
  description?: string;
  duration: string;
  /** The first visit price, set large ("S$58") … */
  price: string;
  /** … with this small beside it. */
  priceNote?: string;
  usualPrice?: string;
  photo: TreatmentPhoto;
  /** Its own action (the homepage trial's). */
  cta?: TreatmentCta;
};

export type IndividualTreatment = {
  id: string;
  route: string;
  /** 03.01 */
  hero: {
    /** The page's H1, set small as the eyebrow (in capitals): the
        category and the outlet. */
    h1: string;
    /** The treatment's name, the large display line (a paragraph; the
        page's heading is the eyebrow above it). */
    title: string;
    intro: string;
    cta: TreatmentCta;
    photo: TreatmentPhoto;
  };
  /** 03.02 */
  consultation: {
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    photos: { main: TreatmentPhoto; first?: TreatmentPhoto; second?: TreatmentPhoto };
    hotspots?: TreatmentHotspot[];
  };
  /** 03.03 */
  personalisation: {
    /** Optional: the restrained line above the heading. */
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    /** The options, set as a grid of boxes after the first paragraph. */
    options?: string[];
    photo: TreatmentPhoto;
    /** Optional: an action in the card, where the copy gives one. */
    cta?: TreatmentCta;
  };
  /** Optional: the concerns it targets, as pills, directly below the hero. */
  concerns?: { heading: string; items: string[] };
  /** Optional: one line set as a quote, after the hero. */
  quote?: string;
  /** Optional: the treatment's steps, in order, after Care, Personalised. */
  steps?: {
    eyebrow?: string;
    heading: string;
    lead?: string;
    items: string[];
  };
  /** 03.04: left out where no comparison is approved. */
  comparison?: {
    /** A restrained label above the heading. */
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    items: TreatmentComparisonItem[];
    cta: TreatmentCta;
  };
  /** 03.05, in the Final Ritual. */
  closing: FinalRitualInvitation;
  /** The middle sections' order, as the page's copy sets them (default:
      consultation, personalisation, comparison). */
  order?: MiddleSection[];
};

export type MiddleSection =
  | "concerns"
  | "quote"
  | "consultation"
  | "personalisation"
  | "steps"
  | "comparison";

/**
 * PENDING (CTA destination): no URL issues or preselects a treatment's
 * voucher. The nearest verified destination is the comparison of the three
 * Orchard trials on /first-visit/, where choosing one shows its voucher;
 * the visitor chooses the trial again there. The hero and closing CTAs
 * share this one constant: replace it when a voucher URL exists.
 */
const VOUCHER_DESTINATION = `/first-visit/#${SELECTOR_ID}`;

/** The comparison of the three first visits on /first-visit/ (02.02). */
const COMPARE_FIRST_VISITS = `/first-visit/#${SELECTOR_ID}`;

const trial = (id: string) => [...orchardTrials, signatureTrial].find((item) => item.id === id)!;

/** A comparison item from the homepage's Orchard trial of the same id. */
const trialItem = (id: string, minutes: string, extra: Partial<TreatmentComparisonItem> = {}) => {
  const item = trial(id);
  return {
    id,
    name: item.name,
    nameLines: item.nameLines,
    description: item.description,
    duration: minutes,
    price: item.trialPrice.split(" ")[0],
    priceNote: "first visit",
    usualPrice: item.usualPrice,
    photo: { image: item.image, focus: item.focus },
    cta: item.cta,
    ...extra,
  } satisfies TreatmentComparisonItem;
};

/**
 * Every treatment page's closing (03.05): one wording, with the treatment's
 * name in the heading, its short name in the body, and its own CTA (the
 * owner, 9 December 2026).
 */
const closingFor = (name: string, short: string, cta: TreatmentCta): FinalRitualInvitation => ({
  heading: [`Request ${name} at KOMO`],
  body: [
    `Choose the KOMO outlet that suits you best. Your voucher holds the ${short} price, and our team will be in touch to confirm your appointment.`,
  ],
  cta,
});

export const individualTreatments = {
  signature: {
    id: "signature",
    route: "/treatments/scalp-care/signature/",
    hero: {
      h1: "Scalp Care at KOMO Outlets",
      title: "KOMO Signature Scalp Care",
      intro:
        "You know how your scalp feels on the way home. We want to know how it felt when you left the house, too. That difference helps your consultant understand what brings you in.",
      // Signature is no longer one of the three first visit trials (the
      // owner, 9 December 2026): its own visit request.
      cta: {
        label: "Get my Signature Voucher",
        href: orchardTrialRequest("scalp-care", "Signature Scalp Care"),
      },
      // The male guest at rest as the essence is misted at his parting (the
      // owner, 8 December 2026: the Signature page shows the male guest).
      photo: { image: images.sessions.signatureHero, focus: "30% 40%", mobileFocus: "45% 40%" },
    },
    // As the benchmark (the Advanced page). DRAFT until Signature's sheet is
    // supplied: the pills from its care options, the quote its approved
    // trial description.
    concerns: {
      heading: "Targeted Concerns",
      items: ["Oil Balance", "Hydration", "Scalp Comfort"],
    },
    quote: "Six scalp treatment options, matched gently to how your scalp feels.",
    consultation: {
      eyebrow: "Understanding your scalp",
      heading: "What happens during a scalp consultation?",
      paragraphs: [
        "Show us the area you want to discuss. AI assisted scalp analysis assesses features including oil balance, hydration and buildup. Look at the image with your consultant, then talk about how your scalp feels between washes. The conversation helps guide the choice of care.",
      ],
      photos: {
        // The male guest (the owner, 8 December 2026: Signature only).
        main: { image: images.mirror.partingMale, focus: "60% 50%" },
        first: { image: images.mirror.imaging, focus: "50% 45%" },
        second: { image: images.mirror.discussion, focus: "60% 55%" },
      },
      // PENDING APPROVAL: two hotspots, each on the subject its words
      // describe, each box a phrase and a sentence of the approved
      // paragraph above, nothing added.
      hotspots: [
        {
          // The scalp camera at the guest's parting.
          id: "area",
          on: "main",
          x: 0.465,
          y: 0.315,
          placement: "right",
          heading: "The area you want to discuss",
          body: "Show us the area you want to discuss.",
          mobile: { placement: "below" },
        },
        {
          // The magnified scalp image on the analysis screen.
          id: "analysis",
          on: "first",
          x: 0.43,
          y: 0.38,
          placement: "right",
          heading: "AI assisted scalp analysis",
          body: "Assesses features including oil balance, hydration and buildup.",
          mobile: { placement: "above" },
        },
      ],
    },
    personalisation: {
      // From the 03.03 brief (the copy document gives the section no eyebrow).
      eyebrow: "Care, personalised",
      heading: "Which Signature option should I choose?",
      paragraphs: [
        "Signature offers six options. Greasy roots by lunchtime? Ask about Oil Balancing. Dryness or discomfort after a wash? Ask your consultant to explain Hydrating and Soothing. You can decide together at the visit.",
        "Before the session begins, ask to see the suggested formula and hear why it suits the preference you described.",
      ],
      options: [
        "Hydrating",
        "Oil Balancing",
        "Soothing",
        "Refreshing",
        "Purifying",
        "Strengthening",
      ],
      // Full width (TreatmentPersonalisation): the consultant talks the male
      // guest through two KOMO formulas (also /first-visit/'s Considered Care).
      photo: { image: images.sessions.consideredCare, focus: "50% 45%", mobileFocus: "55% 45%" },
    },
    comparison: {
      // From the 03.04 brief (the copy document gives the section no eyebrow).
      eyebrow: "Finding your ritual",
      heading: "Signature or Waterfall?",
      paragraphs: [
        "Choose Signature to talk through your scalp and its six care options, or Waterfall for a warm waterfall massage and steam.",
      ],
      // As the homepage's trial collection (src/content/orchardTrials.ts).
      items: [
        // The hands and the mist at the scalp: the same session photograph
        // as 03.03 above, cropped to the touch itself.
        // The treatments' own photographs (images.sessions), as everywhere.
        trialItem("signature", "45 minutes", { toggle: "Signature" }),
        trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
      ],
      cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
    },
    closing: closingFor("Signature Scalp Care", "Signature", {
      label: "Choose Signature · S$58",
      href: orchardTrialRequest("scalp-care", "Signature Scalp Care"),
    }),
  },

  waterfall: {
    id: "waterfall",
    route: "/treatments/head-spa/waterfall/",
    hero: {
      h1: "Head Spa at KOMO Outlets",
      title: "Aromatic Waterfall Relaxing Scalp Spa",
      intro:
        "This treatment improves your circulation, micro mist eases tightness, and aromatherapy softens emotional stress.",
      cta: { label: "Get my S$58 Waterfall voucher", href: VOUCHER_DESTINATION },
      // Warm water falling onto the guest's hair at the basin.
      photo: { image: images.sessions.waterfall, focus: "60% 45%", mobileFocus: "62% 45%" },
    },
    // From the Waterfall sheet (the owner, 9 December 2026), in the
    // benchmark's layout (the Advanced page).
    concerns: {
      heading: "Targeted Concerns",
      items: ["Scalp Tightness", "Stress", "Anxiety", "Poor Sleep"],
    },
    quote:
      "A soothing and restorative scalp spa designed to release your tension and calm your senses.",
    // 04.02
    consultation: {
      eyebrow: "The session",
      heading: "What happens during the Waterfall scalp spa?",
      paragraphs: [
        "Over 50 minutes, the session moves through eight steps, from aromatherapy relaxation and a dual purifying cleanse to waterfall hydro-massage and warm scalp and hair steaming. With flowing water and calming fragrance working together, your scalp and mind return to a serene and deeply relaxed state.",
      ],
      // The close view of the waterfall (the owner, 9 December 2026).
      photos: { main: { image: images.sessions.waterfallCloseup, focus: "50% 45%" } },
    },
    // 04.03: the gua sha, in the full-width photograph.
    personalisation: {
      // The owner's words, 10 December 2026.
      heading: "Which KOMO head spa includes scalp gua sha?",
      paragraphs: [
        "Settle into Meridian Hydro Restoring Scalp Spa for a meridian head massage, scalp gua sha and a fine, hydrating mist. The 60-minute ritual is S$368 à la carte.",
        "If you prefer warm water massage and steam, explore the 50-minute Waterfall session.",
      ],
      photo: { image: images.journey.massage, focus: "50% 40%", mobileFocus: "58% 40%" },
      cta: {
        label: "Ask about Meridian at your outlet",
        href: `/contact/?service=scalp-spa&outlet=wheelock&message=${encodeURIComponent("Meridian Hydro Restoring Scalp Spa")}#visit-form`,
      },
    },
    // The sheet's steps, word for word.
    steps: {
      eyebrow: "The treatment, step by step",
      heading: "Eight steps in 50 minutes",
      items: [
        "Aromatherapy Relaxation",
        "Scalp Acupressure Relaxation",
        "Dual Purifying Cleanse",
        "Waterfall Hydro-Massage",
        "Warm Scalp & Hair Steaming",
        "Gentle Blow-Dry",
        "Soothing Head Massage",
        "Calming Finishing Ritual",
      ],
    },
    // 04.04: against Advanced, as the benchmark (Signature has left the
    // first visit trials).
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Waterfall or Advanced?",
      paragraphs: [
        "Choose Waterfall to release tension and calm your senses at the basin, or Advanced for targeted care of persistent scalp concerns.",
      ],
      items: [
        trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
        trialItem("advanced", "60 minutes", { toggle: "Advanced" }),
      ],
      cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
    },
    // 04.05
    closing: closingFor("Aromatic Waterfall Relaxing Scalp Spa", "Waterfall", {
      label: "Choose Waterfall · S$58",
      href: orchardTrialRequest("scalp-spa", "Aromatic Waterfall Relaxing Scalp Spa"),
    }),
  },

  moisturisingCuticle: {
    id: "moisturising-cuticle",
    route: "/treatments/hair-care/moisturising-cuticle/",
    hero: {
      h1: "Hair Care at KOMO Outlets",
      title: "Moisturising Cuticle Hair Care",
      intro:
        "This treatment replenishes moisture-binding polysaccharides, helps seal raised cuticles, and smooths frizz for a softer, more moisturised, silkier finish.",
      cta: { label: "Get my S$88 hair care voucher", href: VOUCHER_DESTINATION },
      // The treatment's own photograph: hands working through damp curls,
      // seated at the round mirror. Held to its right, so her hair and the
      // hands stand clear of the words.
      photo: {
        image: images.sessions.moisturisingCuticleHero,
        focus: "85% 50%",
        mobileFocus: "62% 50%",
      },
    },
    // From the Moisturising Cuticle sheet (the owner, 9 December 2026), in
    // the benchmark's layout (the Advanced page).
    concerns: { heading: "Targeted Concerns", items: ["Frizz", "Dryness"] },
    quote:
      "A moisturising and smoothing treatment designed to repair lifted or damaged cuticles and refine surface texture.",
    // 05.02: the dry ends she notices.
    consultation: {
      // The owner's words, 10 December 2026.
      eyebrow: "The ritual",
      heading: "What to expect from Moisturising Cuticle Hair Care",
      paragraphs: [
        "Your 65-minute, eight-step ritual begins with aromatherapy and a dual purifying cleanse. Moisturising hair curling and warm steam for your scalp and hair help dry lengths feel smoother and easier to manage.",
      ],
      photos: { main: { image: images.concerns.problemDryEnds, focus: "50% 40%" } },
    },
    // 05.04: the range, in the full-width photograph.
    personalisation: {
      // The owner's words, 10 December 2026.
      heading: "How can I care for the ends of my hair at home?",
      paragraphs: [
        "After shampooing, gently work KOMO Silky Smooth Conditioner through the damp lengths and ends of your hair, then rinse.",
        "Available separately for your home hair care routine. S$65 for 280 ml.",
      ],
      photo: {
        image: { src: productRange.image.src, alt: productRange.image.alt, placeholder: false },
        focus: "50% 55%",
        mobileFocus: "52% 55%",
      },
    },
    // The sheet's steps, word for word.
    steps: {
      eyebrow: "The treatment, step by step",
      heading: "Eight steps in 65 minutes",
      items: [
        "Aromatherapy Relaxation",
        "Scalp Acupressure Relaxation",
        "Dual Purifying Cleanse",
        "Moisturising Hair Curling",
        "Warm Scalp & Hair Steaming",
        "Gentle Blow-Dry",
        "Soothing Head Massage",
        "Calming Finishing Ritual",
      ],
    },
    // 05.03
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Hair care, scalp care or head spa?",
      paragraphs: [
        "Choose Hair Care for rough, dry ends, Advanced for persistent scalp concerns, or Waterfall for a warm waterfall massage.",
      ],
      items: [
        trialItem("moisturising-cuticle", "65 minutes", { toggle: "Hair Care" }),
        trialItem("advanced", "60 minutes", { toggle: "Advanced" }),
        trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
      ],
      cta: { label: "Compare first visit trials", href: COMPARE_FIRST_VISITS },
    },
    // 05.05
    closing: closingFor("Moisturising Cuticle Hair Care", "Moisturising Hair Care", {
      label: "Choose Moisturising Hair Care · S$88",
      href: orchardTrialRequest("hair-care", "Moisturising Cuticle Hair Care"),
    }),
  },
} satisfies Record<string, IndividualTreatment>;

/**
 * Advanced Scalp Care  /treatments/scalp-care/advanced/
 *
 * From the Advanced Scalp Care sheet (the owner, 9 December 2026): select
 * one from four, 60 min, the ten steps, the four options and the sheet's
 * description; S$88 first visit, usual S$368. Signature's consultation
 * photographs, without their hotspots (those quote Signature's copy).
 */
export const advancedScalpCare: IndividualTreatment = {
  id: "advanced",
  route: "/treatments/scalp-care/advanced/",
  hero: {
    h1: "Scalp Care at KOMO Outlets",
    title: "KOMO Advanced Scalp Care",
    intro:
      "Based on your scalp’s condition, one focused solution is selected from four advanced directions and built into a single advanced protocol.",
    cta: { label: "Get my S$88 Advanced voucher", href: VOUCHER_DESTINATION },
    // Scalp essence applied along the parting with a fine airbrush.
    photo: { image: images.sessions.advanced, focus: "55% 45%", mobileFocus: "55% 45%" },
  },
  // The sheet's Targeted Concerns and its quote.
  concerns: {
    heading: "Targeted Concerns",
    items: ["Advanced Balancing", "Precision Care", "Microbiome Balance"],
  },
  quote: "A targeted treatment created for moderate to persistent scalp concerns.",
  consultation: {
    eyebrow: "Understanding your scalp",
    heading: "What happens during Advanced Scalp Care?",
    paragraphs: [
      "Over 60 minutes, the session moves through ten steps, from scalp acupressure relaxation and a dual purifying cleanse to targeted scalp essence care and a calming finishing ritual. The care chosen for your scalp guides each one.",
    ],
    photos: {
      main: { image: images.mirror.partingMale, focus: "60% 50%" },
      first: { image: images.mirror.imaging, focus: "50% 45%" },
      second: { image: images.mirror.discussion, focus: "60% 55%" },
    },
  },
  personalisation: {
    eyebrow: "Care, personalised",
    heading: "Which Advanced option is right for me?",
    paragraphs: [
      "Advanced offers four directions. Based on your scalp’s condition, one is selected and built into a single advanced protocol.",
      "Through deeper infusion and gentle activation, supported by refined technology, the care goes beyond short-term relief, so your scalp can feel calmer, clearer and more balanced over time.",
    ],
    options: [
      "Oil Rebalancing",
      "Sensitivity Relief",
      "Dandruff Control & Itch Relief",
      "Hair Thinning Control",
    ],
    photo: { image: images.sessions.consideredCare, focus: "50% 45%", mobileFocus: "55% 45%" },
  },
  // The sheet's steps, word for word.
  steps: {
    eyebrow: "The treatment, step by step",
    heading: "Ten steps in 60 minutes",
    items: [
      "Scalp Acupressure Relaxation",
      "Dual Purifying Cleanse",
      "Softening Hair Conditioning",
      "Gentle Blow-Dry",
      "Targeted Scalp Essence Care",
      "Soothing Head Massage",
      "Scalp Revitalising Gua Sha",
      "LED Light Therapy",
      "Ampoule Infusion Therapy",
      "Calming Finishing Ritual",
    ],
  },
  comparison: {
    eyebrow: "Finding your ritual",
    heading: "Advanced or Waterfall?",
    paragraphs: [
      "Choose Advanced for targeted care of persistent scalp concerns, or Waterfall for a warm waterfall massage and steam.",
    ],
    items: [
      trialItem("advanced", "60 minutes", { toggle: "Advanced" }),
      trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
    ],
    cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
  },
  closing: closingFor("Advanced Scalp Care", "Advanced", {
    label: "Choose Advanced · S$88",
    href: orchardTrialRequest("scalp-care", "Advanced Scalp Care"),
  }),
};

// The Chinese site (src/content/i18n.ts).
localise({ TREATMENTS_BACK, individualTreatments, advancedScalpCare });
