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
 * ENGLISH PAGES (18 December 2026): the KOMO Phase 1 field guide's copy and
 * section order, at the end of this file (`englishPages`,
 * `englishAdvanced`). What follows down to there is the earlier copy, kept
 * for the Chinese pages only, whose phrase book translates it.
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
 * FACTS: each treatment's steps, targeted concerns, quote (the sheet's
 * introductory statement), care options and listed time are not written
 * here. They are read from the treatment menu (src/content/treatments.ts,
 * from docs/content/KOMO_Treatment_Content.csv, the latest official
 * treatment content), so a page cannot differ from the menu.
 *
 * Adding a treatment: a new entry below (copy, photographs, hotspots,
 * options, comparison, closing), an HTML entry and a main.tsx that renders
 * <IndividualTreatmentPage page={individualTreatments.<id>} />, and its
 * `entry` in src/content/launch.ts. Optional parts (hotspots,
 * supporting photographs, options, comparison) are simply left out.
 */
import { PRESS_AWARDS, type PressAward } from "@/content/press";
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { isZh, localise, tr } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { orchardTrialRequest, orchardTrials, signatureTrial } from "@/content/orchardTrials";
import { ORCHARD_MAP_URL } from "@/content/outlets";
import { productRange } from "@/content/productRange";
import { ORCHARD_GOOGLE_REVIEWS_URL } from "@/content/reviews";
import {
  OFFICIAL_NAMES,
  menuSession,
  stepsHeading,
  type SessionId,
  type TreatmentId,
} from "@/content/treatments";
import { SELECTOR_ID } from "@/content/firstVisitPage";
import type { FinalRitualInvitation } from "@/sections/FinalRitual";

export type TreatmentCta = { label: string; href: string };

/** Every treatment page's way back, above its hero's eyebrow. */
export const TREATMENTS_BACK: TreatmentCta = { label: "Back to treatments", href: "/treatments/" };

/** A photograph and where its crop is centred (CSS object-position). */
export type TreatmentPhoto = {
  image: ImageSlot;
  focus?: string;
  /** Phones and upright tablets (to 860px): another crop centre … */
  mobileFocus?: string;
  /** … or another photograph altogether. */
  mobileImage?: ImageSlot;
  /** Wide screens: enlarged from the right edge (SplitHero's zoom). */
  zoom?: number;
  /** Wide screens: lowered by this much (SplitHero's drop). */
  drop?: string;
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
  price?: string;
  /** … with this small beside it. */
  priceNote?: string;
  usualPrice?: string;
  photo: TreatmentPhoto;
  /** Its own action (the homepage trial's). */
  cta?: TreatmentCta;
};

/** A link that closes one of the field guide's paragraphs (its "bold teal
    phrase"), with any words after it ("."). */
export type TreatmentLink = TreatmentCta & { external?: boolean; after?: string };

/** One of the field guide's short sections: its heading, its paragraphs
    and the link that ends the last one. */
export type TreatmentAnswer = {
  heading: string;
  paragraphs?: string[];
  link?: TreatmentLink;
};

/**
 * Short sections side by side (one to three across; stacked on phones),
 * in the page's own type (src/sections/treatment/TreatmentAnswers.tsx).
 * `aside`: a photograph beside them, or a placeholder naming the one the
 * field guide asks for until KOMO supplies it.
 */
export type TreatmentAnswers = {
  kind: "answers";
  items: TreatmentAnswer[];
  /** Shown as the site's question accordion (as on the home and outlet
      pages) instead of side-by-side answers. */
  accordion?: boolean;
  aside?: ({ photo: TreatmentPhoto } | { placeholder: string }) & {
    /** Wide screens: the photograph on the right (still first on phones). */
    reverse?: boolean;
  };
};

/** One section of a page, in its order: a template section or answers. */
export type PageSection = MiddleSection | TreatmentAnswers;

export type IndividualTreatment = {
  id: string;
  route: string;
  /** 03.01 */
  hero: {
    /** The page's H1, set small as the eyebrow (in capitals): the
        category and the outlet. With `heading: "title"`, a quiet line
        above the H1 instead. */
    h1: string;
    /** The treatment's name, the large display line (a paragraph; the
        page's heading is the eyebrow above it, unless `heading`). */
    title: string;
    /** "title": the display line is the page's H1 (the field guide's
        heading, 18 December 2026). */
    heading?: "title";
    intro: string;
    cta: TreatmentCta;
    /** The first visit terms, beneath the action (the field guide's
        opening: heading, key fact and terms). */
    terms?: { heading: string; text: string; link: TreatmentCta };
    /** An award or press note under the button (src/content/press.ts). */
    award?: PressAward;
    photo: TreatmentPhoto;
  };
  /** 03.02 */
  consultation: {
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    /** Further questions under the first, in the same box (Waterfall's "Is
        this the session for me?", the owner, 19 December 2026). */
    more?: { heading: string; paragraphs: string[] }[];
    photos: { main: TreatmentPhoto; first?: TreatmentPhoto; second?: TreatmentPhoto };
    hotspots?: TreatmentHotspot[];
  };
  /** 03.03; left out where the page's copy has no such section. */
  personalisation?: {
    /** Optional: the restrained line above the heading. */
    eyebrow?: string;
    heading: string;
    paragraphs: string[];
    /** The options, set as a grid of boxes after the first paragraph. */
    options?: string[];
    /** The first this many paragraphs numbered 01, 02 … instead of ruled
        apart (the owner, 18 December 2026). */
    numbered?: number;
    /** "split": the card beside the photograph on the leaf ground, which
        flows on from the opening section above (the owner, 18 December
        2026). Otherwise the photograph full width, the card over it. */
    layout?: "split";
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
    /** A sentence after the list. */
    note?: string;
    /** One photograph per step, in the same order: the steps are then an
        accordion gallery (TreatmentSteps). */
    photos?: ImageSlot[];
    /** The Targeted Concerns, shown under the heading in place of their
        own section (Signature, the owner, 22 December 2026). */
    concerns?: { heading: string; items: string[] };
    /** The treatment's statement under the steps, in quotation marks, in
        place of its own section (Signature, the owner, 22 December 2026). */
    quote?: string;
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
  /** Every section between the hero and the closing, in order (the field
      guide's phone layout); in place of `order` where given. */
  sections?: PageSection[];
  /** How much time should I allow? as a second row of the consultation
      (its words left, its photograph right) instead of in the shared close
      (Signature, the owner, 22 December 2026). */
  timeWithConsultation?: boolean;
  /** That row's own photograph, where the page has one (Waterfall and
      Moisturising Cuticle, the owner, 23 December 2026). */
  timePhoto?: ImageSlot;
};

export type MiddleSection =
  | "concerns"
  | "quote"
  | "consultation"
  | "personalisation"
  | "steps"
  | "comparison"
  /** The shared close before the invitation: the press box, the time
      (with a photograph), Find KOMO and the Orchard rating. */
  | "visit";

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

/** From the treatment menu (src/content/treatments.ts): a page's Targeted
    Concerns, its steps and its listed time. */
/** Menu concerns the treatment pages leave out: they read as health
    claims, which the field guide avoids (review of 19 December 2026). */
const HELD_CONCERNS = ["Anxiety", "Poor Sleep"];

/** Each page's own heading for the list (the owner's content check, 24
    December 2026). */
const CONCERNS_HEADING: Partial<Record<SessionId, string>> = {
  "signature-scalp-care": "Choosing an essence",
  "advanced-scalp-care": "Choose one area of care",
  "aromatic-waterfall-relaxing-scalp-spa": "What you can look forward to",
  "moisturising-cuticle-hair-care": "What this treatment focuses on",
};

const concernsOf = (id: SessionId) => ({
  heading: CONCERNS_HEADING[id] ?? "Targeted Concerns",
  // The menu is already in Chinese on the Chinese site: hold back the
  // translated words too.
  items: menuSession(id).concerns.filter(
    (item) => !HELD_CONCERNS.some((held) => item === held || item === tr(held)),
  ),
});

const stepsOf = (id: SessionId) => ({
  eyebrow: "The treatment, step by step",
  heading: stepsHeading(menuSession(id)),
  items: menuSession(id).steps,
});

const minutesOf = (id: SessionId) => `${menuSession(id).minutes} minutes`;

const SIGNATURE = "signature-scalp-care";
const ADVANCED = "advanced-scalp-care";
const WATERFALL = "aromatic-waterfall-relaxing-scalp-spa";
const MERIDIAN = "meridian-hydro-restoring-scalp-spa";
const CUTICLE = "moisturising-cuticle-hair-care";

type PageKey = "signature" | "waterfall" | "moisturisingCuticle";

/**
 * CHINESE PAGES ONLY (/zh/…): the copy before the Phase 1 field guide,
 * which the phrase book (src/content/zh/phrases.ts) translates. The English
 * pages use the field guide's copy (`englishPages` below). Retire these once
 * the guide's copy is translated.
 */
const chinesePages: Record<PageKey, IndividualTreatment> = {
  signature: {
    id: "signature",
    route: "/treatments/scalp-care/signature/",
    hero: {
      h1: "Scalp Care at KOMO Outlets",
      title: "KOMO Signature Scalp Care",
      intro:
        "You know how your scalp feels on the way home. We want to know how it felt when you left the house, too. That difference helps your specialist understand what brings you in.",
      // Signature is no longer one of the three first visit trials (the
      // owner, 9 December 2026): its own visit request.
      cta: {
        label: "Get my Signature Voucher",
        href: orchardTrialRequest("scalp-care", OFFICIAL_NAMES[SIGNATURE]),
      },
      // The male guest at rest as the essence is misted at his parting (the
      // owner, 8 December 2026: the Signature page shows the male guest).
      photo: { image: images.sessions.signatureHero, focus: "55% 40%", mobileFocus: "45% 40%" },
    },
    // As the benchmark (the Advanced page): the sheet's targeted concerns
    // and its statement for Signature.
    concerns: concernsOf(SIGNATURE),
    quote: "You can decide on your essence when you arrive. Tell us about any ingredients or fragrances you avoid.",
    consultation: {
      eyebrow: "Understanding your scalp",
      heading: "What happens during a scalp consultation?",
      paragraphs: [
        "Show us the area you want to discuss. AI Scalp & Hair Analysis assesses features including oil balance, hydration and buildup. Look at the image with your specialist, then talk about how your scalp feels between washes. The conversation helps guide the choice of care.",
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
          heading: "AI Scalp & Hair Analysis",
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
        "Signature offers six options. Greasy roots by lunchtime? Ask about Oil Balancing. Dryness or discomfort after a wash? Ask your specialist to explain Hydrating and Soothing. You can decide together at the visit.",
        "Before the session begins, ask to see the suggested formula and hear why it suits the preference you described.",
      ],
      options: menuSession(SIGNATURE).choice!.options,
      // Full width (TreatmentPersonalisation): the consultant talks the male
      // guest through two KOMO formulas (also /first-visit/'s Considered Care).
      photo: { image: images.sessions.consideredCare, focus: "76% 45%", mobileFocus: "76% 45%" },
    },
    // The sheet's steps, word for word (as every treatment page).
    steps: stepsOf(SIGNATURE),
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
        trialItem("signature", minutesOf(SIGNATURE), { toggle: "Signature" }),
        trialItem("waterfall", minutesOf(WATERFALL), { toggle: "Waterfall" }),
      ],
      cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
    },
    closing: closingFor(OFFICIAL_NAMES[SIGNATURE], "Signature", {
      label: "Choose Signature · S$58",
      href: orchardTrialRequest("scalp-care", OFFICIAL_NAMES[SIGNATURE]),
    }),
  },

  waterfall: {
    id: "waterfall",
    route: "/treatments/head-spa/waterfall/",
    hero: {
      h1: "Head Spa at KOMO Outlets",
      title: OFFICIAL_NAMES[WATERFALL],
      // The sheet's description, its first paragraph.
      intro: menuSession(WATERFALL).description[0],
      cta: { label: "Get my S$58 Waterfall voucher", href: VOUCHER_DESTINATION },
      award: PRESS_AWARDS.waterfall,
      // Warm water falling onto the guest's hair at the basin.
      photo: { image: images.sessions.waterfall, focus: "85% 45%", mobileFocus: "62% 45%" },
    },
    // From the Waterfall sheet (the owner, 9 December 2026), in the
    // benchmark's layout (the Advanced page).
    concerns: concernsOf(WATERFALL),
    quote: "If you’d prefer a quiet visit, let us know before you settle in.",
    // 04.02
    consultation: {
      eyebrow: "The session",
      heading: "What happens during the Waterfall scalp spa?",
      paragraphs: [
        "Over 50 minutes, the session moves through eight steps, from aroma relaxation and a dual purifying cleanse to waterfall hydro-massage and warm scalp and hair steaming. With flowing water and calming fragrance working together, your scalp and mind return to a serene and deeply relaxed state.",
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
        label: "Ask about Meridian Head Spa",
        href: `/contact/?service=scalp-spa&outlet=landmark-orchard&message=${encodeURIComponent(OFFICIAL_NAMES[MERIDIAN])}#visit-form`,
      },
    },
    // The sheet's steps, word for word.
    steps: stepsOf(WATERFALL),
    // 04.04: against Advanced, as the benchmark (Signature has left the
    // first visit trials).
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Waterfall or Advanced?",
      paragraphs: [
        "Choose Waterfall to release tension and calm your senses at the basin, or Advanced for targeted care of persistent scalp concerns.",
      ],
      items: [
        trialItem("waterfall", minutesOf(WATERFALL), { toggle: "Waterfall" }),
        trialItem("advanced", minutesOf(ADVANCED), { toggle: "Advanced" }),
      ],
      cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
    },
    // 04.05
    closing: closingFor(OFFICIAL_NAMES[WATERFALL], "Waterfall", {
      label: "Choose Waterfall · S$58",
      href: orchardTrialRequest("scalp-spa", OFFICIAL_NAMES[WATERFALL]),
    }),
  },

  moisturisingCuticle: {
    id: "moisturising-cuticle",
    route: "/treatments/hair-care/moisturising-cuticle/",
    hero: {
      h1: "Hair care / 65 minutes",
      title: OFFICIAL_NAMES[CUTICLE],
      // The sheet's description, its first paragraph.
      intro: menuSession(CUTICLE).description[0],
      cta: { label: "Get my S$88 hair care voucher", href: VOUCHER_DESTINATION },
      // The treatment's own photograph: hands working through damp curls,
      // seated at the round mirror. Held to its right, so her hair and the
      // hands stand clear of the words.
      photo: {
        image: images.sessions.moisturisingCuticleHero,
        // Further left than the crop allows: enlarged from the right on
        // wide screens (the owner, 18 December 2026).
        focus: "100% 50%",
        zoom: 1.2,
        mobileFocus: "62% 50%",
      },
    },
    // From the Moisturising Cuticle sheet (the owner, 9 December 2026), in
    // the benchmark's layout (the Advanced page).
    concerns: concernsOf(CUTICLE),
    quote: menuSession(CUTICLE).statement,
    // 05.02: the dry ends she notices.
    consultation: {
      // The owner's words, 10 December 2026.
      eyebrow: "The ritual",
      heading: "What to expect from Moisturising Cuticle Hair Care",
      paragraphs: [
        "Your 65-minute, eight-step ritual begins with aroma relaxation and a dual purifying cleanse. Moisturising hair curling and warm steam for your scalp and hair help dry lengths feel smoother and easier to manage.",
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
    steps: stepsOf(CUTICLE),
    // 05.03
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Hair care, scalp care or head spa?",
      paragraphs: [
        "Choose Hair Care for rough, dry ends, Advanced for persistent scalp concerns, or Waterfall for a warm waterfall massage.",
      ],
      items: [
        trialItem("moisturising-cuticle", minutesOf(CUTICLE), { toggle: "Hair Care" }),
        trialItem("advanced", minutesOf(ADVANCED), { toggle: "Advanced" }),
        trialItem("waterfall", minutesOf(WATERFALL), { toggle: "Waterfall" }),
      ],
      cta: { label: "Compare first visit trials", href: COMPARE_FIRST_VISITS },
    },
    // 05.05
    closing: closingFor(OFFICIAL_NAMES[CUTICLE], "Moisturising Hair Care", {
      label: "Choose Moisturising Hair Care · S$88",
      href: orchardTrialRequest("hair-care", OFFICIAL_NAMES[CUTICLE]),
    }),
  },
};

/**
 * Advanced Scalp Care  /treatments/scalp-care/advanced/ (CHINESE PAGE ONLY,
 * as `chinesePages` above; the English page: `englishAdvanced` below)
 *
 * From the Advanced Scalp Care sheet (the owner, 9 December 2026): select
 * one from four, 60 min, the four options and the sheet's description;
 * S$88 first visit, usual S$368. Signature's consultation photographs,
 * without their hotspots (those quote Signature's copy).
 *
 * Its steps are the treatment menu's nine (KOMO_Treatment_Content.csv,
 * 11 December 2026). The earlier sheet listed ten, with "LED Light
 * Therapy" eighth: the latest official content does not have that step.
 */
const chineseAdvanced: IndividualTreatment = {
  id: "advanced",
  route: "/treatments/scalp-care/advanced/",
  hero: {
    h1: "Scalp Care at KOMO Outlets",
    title: "KOMO Advanced Scalp Care",
    intro:
      "Based on your scalp’s condition, one focused solution is selected from four advanced directions and built into a single advanced protocol.",
    cta: { label: "Get my S$88 Advanced voucher", href: VOUCHER_DESTINATION },
    award: PRESS_AWARDS.advanced,
    // Scalp essence applied along the parting with a fine airbrush.
    photo: { image: images.sessions.advanced, focus: "55% 22%", mobileFocus: "55% 45%" },
  },
  // The sheet's Targeted Concerns and its quote.
  concerns: concernsOf(ADVANCED),
  quote: "Let us know where you’d like a softer touch, especially around the temples or behind the ears.",
  consultation: {
    eyebrow: "Understanding your scalp",
    heading: "What happens during Advanced Scalp Care?",
    paragraphs: [
      "Over 60 minutes, the session moves through nine steps, from scalp acupressure relaxation and a dual purifying cleanse to targeted scalp essence care and a calming finishing ritual. The care chosen for your scalp guides each one.",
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
    options: menuSession(ADVANCED).choice!.options,
    photo: { image: images.sessions.consideredCare, focus: "76% 45%", mobileFocus: "76% 45%" },
  },
  // The sheet's steps, word for word.
  steps: stepsOf(ADVANCED),
  comparison: {
    eyebrow: "Finding your ritual",
    heading: "Advanced or Waterfall?",
    paragraphs: [
      "Choose Advanced for targeted care of persistent scalp concerns, or Waterfall for a warm waterfall massage and steam.",
    ],
    items: [
      trialItem("advanced", minutesOf(ADVANCED), { toggle: "Advanced" }),
      trialItem("waterfall", minutesOf(WATERFALL), { toggle: "Waterfall" }),
    ],
    cta: { label: "Compare the three first visits", href: COMPARE_FIRST_VISITS },
  },
  closing: closingFor(OFFICIAL_NAMES[ADVANCED], "Advanced", {
    label: "Choose Advanced · S$88",
    href: orchardTrialRequest("scalp-care", OFFICIAL_NAMES[ADVANCED]),
  }),
};

/* ===========================================================================
 * THE ENGLISH PAGES: the KOMO Phase 1 field guide (18 December 2026), pages
 * W10 to W13. Its words, word for word; its sections in its phone order
 * (`sections`). Where a guide section is a template section (the
 * consultation, Care Personalised, the steps, the comparison), that section
 * carries the guide's words; the rest are short answers (TreatmentAnswers).
 * The Targeted Concerns and the quote (the treatment menu's, not in the
 * guide) are kept, after the steps.
 *
 * PENDING: no KOMO booking system yet. "Book …" and "Book now" lead to the
 * visit form with the treatment chosen (orchardTrialRequest), as the site's
 * other booking buttons; the closing says so instead of "in KOMO’s booking
 * system".
 * ======================================================================== */

/** A treatment's visit request: the form with its category and name. */
const book = (category: TreatmentId, id: SessionId) =>
  orchardTrialRequest(category, OFFICIAL_NAMES[id]);

/** Signature has no price yet (the owner): an enquiry, Signature chosen. */
const SIGNATURE_ENQUIRY = `/contact/?service=scalp-care&message=${encodeURIComponent(OFFICIAL_NAMES[SIGNATURE])}#visit-form`;

/** The booking and trial terms (a draft on hold: linkProps shows it greyed
    where the page is not published). */
const FIRST_VISIT_TERMS: NonNullable<IndividualTreatment["hero"]["terms"]> = {
  heading: "First visit terms",
  text: "Available once per new guest at KOMO Singapore, subject to availability. Includes a consultation and AI Scalp & Hair Analysis.",
  link: { label: "View first visit terms", href: "/booking-terms/" },
};

const answers = (
  items: TreatmentAnswer[],
  aside?: TreatmentAnswers["aside"],
): TreatmentAnswers => ({ kind: "answers", items, aside });

/** Questions in the site's shared accordion (the owner, 18 December 2026). */
const questions = (items: TreatmentAnswer[]): TreatmentAnswers => ({
  kind: "answers",
  items,
  accordion: true,
});

/** The same on every treatment page, before Find KOMO (the owner, 19
    December 2026): the time, beside a guest talking with a consultant. */
/** "In the press" on a treatment page: the one feature about that
    treatment, as the field guide words it (W11 Advanced, W12 Waterfall;
    the owner, 21 December 2026: "build according to guide"). Signature and
    Moisturising Cuticle have none in the guide, so their pages show no
    press box. `publication` matches src/content/press.ts, for the link. */
export type TreatmentPress = {
  heading: string;
  publication: string;
  /** A plain sentence before the link, where the guide has one. */
  lead?: string;
  text: string;
};

export const TREATMENT_PRESS: Partial<Record<string, TreatmentPress>> = {
  waterfall: {
    heading: "In the press",
    publication: "Harper’s BAZAAR Singapore",
    lead: "Harper’s BAZAAR Singapore named KOMO’s Aromatic Waterfall Scalp Spa Best Head Spa Experience in its 2026/2027 Spa & Aesthetics Awards.",
    text: "Read the feature",
  },
  advanced: {
    heading: "In the press",
    publication: "Vogue Singapore",
    text: "Read Vogue Singapore’s experience of Advanced Scalp Care",
  },
};

export const VISIT_TIME = {
  heading: "How much time should I allow?",
  paragraphs: [
    "The time shown is for your treatment. Allow extra time for your consultation. If you have plans afterwards, tell us when you need to leave.",
  ],
  photo: images.mirror.discussion,
};

/** The Orchard rating, as on First Visit. */
export const VISIT_RATING = {
  heading: "What guests say about KOMO Orchard",
  rating: { score: 4.9, count: "543 Google reviews" },
  link: {
    label: "Read LANDMARK Orchard reviews on Google",
    href: ORCHARD_GOOGLE_REVIEWS_URL ?? ORCHARD_MAP_URL,
    external: true,
  },
};

/** The closing of every page but Signature's. */
const readyToVisit = (href: string): FinalRitualInvitation => ({
  heading: ["When would you like to come in?"],
  // The guide: "Choose your outlet, treatment and time in KOMO’s booking
  // system." The visit form asks for the outlet and treatment; the team
  // confirms the time (the closing's earlier words).
  body: ["Tell us which studio and time suit you. We’ll be in touch to confirm your treatment, date and time."],
  cta: { label: "Request a visit", href },
});

/** The guide's steps, its own short names (the menu's, in the menu's order). */
const sessionSteps = (items: string[], note: string, photos?: ImageSlot[]) => ({
  heading: "Your session, step by step",
  items,
  note,
  ...(photos ? { photos } : {}),
});

/** "A closer look at your scalp", the same on all four treatment pages
    (the owner, 23 December 2026: "across all treatments these sections
    should layout the same way"): the scalp camera and the analysis screen,
    How much time should I allow? as its second row. */
const closerLook = {
  heading: "A closer look at your scalp",
  paragraphs: [
    "With AI Scalp & Hair Analysis, you and your specialist can see the skin around your roots, even at the back of your head. What you see together helps guide your choice of care. The image cannot provide a medical diagnosis.",
  ],
  photos: {
    main: { image: images.mirror.partingMale, focus: "60% 50%" },
    first: { image: images.mirror.imaging, focus: "50% 45%" },
    second: { image: images.mirror.discussion, focus: "60% 55%" },
  },
};

/** The closer look with a page's own scalp-camera photograph (Waterfall and
    Moisturising Cuticle, the owner, 23 December 2026). */
const closerLookWith = (main: ImageSlot) => ({
  ...closerLook,
  photos: { ...closerLook.photos, main: { image: main, focus: "45% 45%" } },
});

const englishPages: Record<PageKey, IndividualTreatment> = {
  // W10
  signature: {
    id: "signature",
    route: "/treatments/scalp-care/signature/",
    hero: {
      h1: "Scalp care / 45 minutes",
      title: "Signature Scalp Care in Singapore",
      heading: "title",
      intro:
        "A thorough wash, a slow head massage and an essence chosen for your scalp. Let us know how your roots feel between washes and we’ll help you choose one of six.",
      cta: { label: "Ask about Signature pricing", href: SIGNATURE_ENQUIRY },
      photo: { image: images.sessions.signatureHero, focus: "55% 40%", mobileFocus: "45% 40%" },
    },
    concerns: concernsOf(SIGNATURE),
    quote: "You can decide on your essence when you arrive. Tell us about any ingredients or fragrances you avoid.",
    // "A closer look at your scalp": the scalp camera and the analysis
    // screen. No hotspots: theirs quoted the earlier paragraph.
    consultation: {
      heading: "A closer look at your scalp",
      paragraphs: [
        "With AI Scalp & Hair Analysis, you and your specialist can see the skin around your roots, even at the back of your head. What you see together helps guide your choice of care. The image cannot provide a medical diagnosis.",
      ],
      photos: {
        main: { image: images.mirror.partingMale, focus: "60% 50%" },
        first: { image: images.mirror.imaging, focus: "50% 45%" },
        second: { image: images.mirror.discussion, focus: "60% 55%" },
      },
    },
    // "Which essence suits my scalp?": the paragraph names the six
    // options, so they are not repeated as boxes.
    personalisation: {
      heading: "Which essence suits my scalp?",
      paragraphs: [
        "For roots that feel heavy, ask about Oil Balancing. For dryness, consider Hydrating. Soothing and Refreshing focus on comfort, Purifying on visible flakes and Strengthening on care at the roots. We’ll help you choose one.",
      ],
      layout: "split",
      photo: { image: images.sessions.consideredCare, focus: "76% 45%", mobileFocus: "76% 45%" },
    },
    // The owner, 22 December 2026 ("try signature page"): the Targeted
    // Concerns inside the steps (a column before step 01), the sentence
    // under the heading, the statement in quotation marks under the
    // photographs; neither is a section of its own.
    steps: {
      ...sessionSteps(
      [
        "Scalp acupressure",
        "Double cleanse",
        "Conditioning",
        "Gentle blow-dry",
        "Head massage",
        "Scalp essence",
        "Finishing touch",
      ],
      "",
      [
        images.steps.signature.acupressure,
        images.steps.signature.cleanse,
        images.steps.signature.conditioning,
        images.steps.signature.blowDry,
        images.steps.signature.massage,
        images.steps.signature.essence,
        images.steps.signature.finishing,
      ],
      ),
      lead: "After the head massage, your specialist parts your hair and applies the chosen essence directly to your scalp.",
      concerns: concernsOf(SIGNATURE),
      quote: "You can decide on your essence when you arrive. Tell us about any ingredients or fragrances you avoid.",
    },
    timeWithConsultation: true,
    timePhoto: images.mirror.tabletSignature,

    comparison: {
      heading: "Signature or Advanced?",
      paragraphs: [
        "Both sessions include a double cleanse, conditioning and a head massage. Advanced adds 15 minutes, scalp gua sha and an ampoule.",
      ],
      items: [
        trialItem("signature", minutesOf(SIGNATURE), {
          toggle: "Signature",
          description: "After your head massage, we apply one of six essences chosen with you.",
          cta: { label: "Ask about Signature pricing", href: SIGNATURE_ENQUIRY },
        }),
        trialItem("advanced", minutesOf(ADVANCED), {
          toggle: "Advanced",
          description: "Focus on one scalp concern, with gua sha and an ampoule after the massage.",
          cta: { label: "Request Advanced Scalp Care", href: book("scalp-care", ADVANCED) },
        }),
      ],
      // The Scalp Care page (not yet published: shown greyed until then).
      cta: { label: "Compare both scalp treatments", href: "/treatments/scalp-care/" },
    },
    sections: [
      // The guide's opening photograph, "Six labelled essence bottles":
      // KOMO's own picture of five of them (Hydrating is not in it), first
      // after the hero (the guide's order; the owner, 18 December 2026).
      answers(
        [
          {
            heading: "When would I choose Signature?",
            paragraphs: [
              "If you’d love a good wash and a head massage, with a little extra care at the roots, start here. Signature is the shorter scalp treatment and leaves out gua sha.",
            ],
          },
        ],
        { photo: { image: images.sessions.essences100Close, focus: "50% 55%" } },
      ),
      "personalisation",
      "steps",
      "comparison",
      questions([
        {
          heading: "Does Signature include the Waterfall ritual?",
          paragraphs: [
            "No. Signature includes two washes, a head massage and a scalp essence. Choose Waterfall for the stream of warm water and steam at the basin.",
          ],
        },
        {
          heading: "Can I choose my essence at the visit?",
          paragraphs: [
            "Yes. We’ll talk through the six options and show you the essence we suggest before we apply it.",
          ],
        },
        {
          heading: "Can I use the S$88 first visit offer for Signature?",
          paragraphs: [
            "The S$88 scalp care offer is for Advanced Scalp Care. If you prefer a shorter session without gua sha, ask us for the price of one Signature visit.",
          ],
        },
        {
          heading: "Do I need to buy the essence separately?",
          paragraphs: [
            "One application is part of the treatment. A bottle for home use is a separate purchase.",
          ],
        },
        {
          heading: "Can I be in and out in 45 minutes?",
          paragraphs: [
            "The treatment itself takes 45 minutes. Allow time for the consultation and for choosing your essence, especially on your first visit.",
          ],
        },
      ]),
      "consultation",
      "visit",
    ],
    closing: {
      heading: ["Which essence would you choose?"],
      body: ["Tell us when your roots start to feel oily, dry or uncomfortable. We can talk through your options and the price of one Signature session."],
      cta: {
        label: "Chat on WhatsApp",
        href: ORCHARD_WHATSAPP ? `https://wa.me/${ORCHARD_WHATSAPP}` : SIGNATURE_ENQUIRY,
      },
    },
  },

  // W12. The menu's "Aromatic Waterfall Relaxing Scalp SPA"; the guide's
  // headings call it the Waterfall Head Spa.
  waterfall: {
    id: "waterfall",
    route: "/treatments/head-spa/waterfall/",
    hero: {
      h1: "Head spa / 50 minutes",
      title: "Aromatic Waterfall Relaxing Scalp SPA in Singapore",
      heading: "title",
      intro:
        "If the rinse is your favourite part of a hair appointment, stay a little longer at the basin. Warm water flows over your scalp in a gentle, steady rhythm. First visit S$58.",
      cta: { label: "Request Aromatic Waterfall Relaxing Scalp SPA", href: book("scalp-spa", WATERFALL) },
      terms: FIRST_VISIT_TERMS,
      // The guide's opening photograph: water flowing over a reclined guest.
      photo: { image: images.sessions.waterfall, focus: "85% 45%", mobileFocus: "62% 45%" },
    },
    concerns: concernsOf(WATERFALL),
    quote: "If you’d prefer a quiet visit, let us know before you settle in.",
    // As Signature and Advanced (the owner, 23 December 2026): the basin
    // first with its photograph, Is this the session for me? a section of
    // its own beside its own photograph, the closer look near the end.
    // Its own consultation photographs (the owner, 23 December 2026).
    consultation: closerLookWith(images.mirror.scanningWaterfall),
    timePhoto: images.mirror.tabletWaterfall,
    personalisation: {
      heading: "Is Waterfall right for me?",
      paragraphs: [
        "Choose Waterfall if you love the sound and feel of running water. If the head massage is what you’d like to linger over, Meridian includes two, with a fine mist in between.",
      ],
      layout: "split",
      // A step photograph until its own comes (the owner will send more).
      photo: { image: images.steps.waterfall.waterfall, focus: "50% 45%", mobileFocus: "50% 45%" },
    },
    // As Signature's trial (the owner, 23 December 2026): the Targeted
    // Concerns a column before step 01, the sentence under the heading, the
    // statement in quotation marks under the photographs.
    steps: {
      ...sessionSteps(
        [
          "Aroma",
          "Scalp acupressure",
          "Double cleanse",
          "Waterfall massage",
          "Warm steam",
          "Gentle blow-dry",
          "Head massage",
          "Finishing touch",
        ],
        "",
        [
          images.steps.waterfall.aromatherapy,
          images.steps.waterfall.acupressure,
          images.steps.waterfall.cleanse,
          images.steps.waterfall.waterfall,
          images.steps.waterfall.steam,
          images.steps.waterfall.blowDry,
          images.steps.waterfall.massage,
          images.steps.waterfall.finishing,
        ],
      ),
      lead: "Your head massage comes after the blow-dry. You can ask for a lighter touch at the temples or anywhere you prefer.",
      concerns: concernsOf(WATERFALL),
      quote: "If you’d prefer a quiet visit, let us know before you settle in.",
    },
    // How much time should I allow? as the closer look's second row, as
    // Signature and Advanced (the owner, 23 December 2026).
    timeWithConsultation: true,
    comparison: {
      heading: "Waterfall or Meridian?",
      paragraphs: [
        "Waterfall pairs a stream of warm water with steam and one head massage. Meridian takes ten minutes longer and includes two head massages, conditioning and scalp gua sha.",
      ],
      items: [
        trialItem("waterfall", minutesOf(WATERFALL), {
          toggle: "Waterfall",
          description: undefined,
          cta: { label: "Request Aromatic Waterfall Relaxing Scalp SPA", href: book("scalp-spa", WATERFALL) },
        }),
        {
          id: "meridian",
          name: OFFICIAL_NAMES[MERIDIAN],
          toggle: "Meridian",
          duration: minutesOf(MERIDIAN),
          photo: { image: images.sessions.meridian, focus: "50% 40%" },
          cta: {
            label: "Ask about Meridian Head Spa",
            href: `/contact/?service=scalp-spa&message=${encodeURIComponent(OFFICIAL_NAMES[MERIDIAN])}#visit-form`,
          },
        },
      ],
      // The Head Spa page (not yet published: shown greyed until then).
      cta: { label: "Compare both head spas", href: "/treatments/head-spa/" },
    },
    sections: [
      answers(
        [
          {
            heading: "What happens at the basin?",
            paragraphs: [
              "After two washes, you’ll hear the water before you feel it moving through your hair. Tell us when the temperature feels just right. Warm steam follows.",
            ],
          },
        ],
        { photo: { image: images.sessions.waterfallCloseup, focus: "50% 45%" } },
      ),
      "personalisation",
      "steps",
      "comparison",
      questions([
        {
          heading: "Will my hair be washed and dried?",
          paragraphs: [
            "Yes. Your treatment includes two washes and a gentle blow-dry before the final head massage. If you have a particular style in mind, ask us about it before you come.",
          ],
        },
        {
          heading: "Can I check the fragrance first?",
          paragraphs: [
            "Yes. Waterfall begins with aroma relaxation. Tell us which scents you avoid when you send your request so we can discuss the products before your visit.",
          ],
        },
        {
          heading: "Does the S$58 first visit cover the full session?",
          paragraphs: [
            "Yes. The offer covers the 50-minute Aromatic Waterfall Relaxing Scalp SPA, including the running water, steam, blow-dry and massage. Your consultation and AI Scalp & Hair Analysis are also included.",
          ],
        },
        {
          heading: "Is the water running for all 50 minutes?",
          paragraphs: [
            "The Waterfall stream is one part of the visit. It comes after the two washes and before the steam. The 50 minutes cover the whole treatment.",
          ],
        },
        {
          heading: "Can I use the S$58 price again at another studio?",
          paragraphs: [
            "The offer is for one trial per new guest across KOMO Singapore. You can return to either studio for a regular Waterfall session.",
          ],
        },
      ]),
      "consultation",
      "visit",
    ],
    closing: readyToVisit(book("scalp-spa", WATERFALL)),
  },

  // W13
  moisturisingCuticle: {
    id: "moisturising-cuticle",
    route: "/treatments/hair-care/moisturising-cuticle/",
    hero: {
      h1: "Hair care / 65 minutes",
      title: "Moisturising Cuticle Hair Care in Singapore",
      heading: "title",
      intro:
        "If your brush glides through your hair and catches at the tips, we’ll give those last few centimetres extra attention with moisture and warm steam. First visit S$88.",
      cta: {
        label: "Request Moisturising Cuticle Hair Care",
        href: book("hair-care", CUTICLE),
      },
      terms: FIRST_VISIT_TERMS,
      photo: {
        image: images.sessions.moisturisingCuticleHero,
        // Further left than the crop allows: enlarged from the right on
        // wide screens (the owner, 18 December 2026).
        focus: "100% 50%",
        zoom: 1.2,
        mobileFocus: "62% 50%",
      },
    },
    concerns: concernsOf(CUTICLE),
    // No menu statement here: "designed to repair lifted or damaged
    // cuticles" is a result the field guide does not promise (19 December 2026).
    // "At the basin": the treatment worked through damp curls at the basin
    // (the nearest supplied photograph to the guide's "product on the ends").
    // The closer look near the end, as on every treatment page (the owner,
    // 23 December 2026); At the basin the first section. Its consultation
    // photographs swapped with Advanced's (the owner, 23 December 2026):
    // the shared tablet photograph; then its own scalp-camera photograph
    // (the owner, the same day), framed to keep the guest, the consultant
    // and the screen.
    consultation: closerLookWith(images.mirror.scanningMoisturising),
    // "Looking after your ends at home": the KOMO range. No price or size
    // (the guide: packaging details to be confirmed separately).
    personalisation: {
      heading: "Looking after your ends at home",
      paragraphs: [
        "For fine hair, try conditioner on the ends first. For dry or curly hair, work it through the lengths. Your specialist can show you where to apply KOMO Silky Smooth Conditioner.",
      ],
      photo: {
        image: { src: productRange.image.src, alt: productRange.image.alt, placeholder: false },
        focus: "50% 55%",
        mobileFocus: "52% 55%",
      },
    },
    // As Signature's trial (the owner, 23 December 2026): the Targeted
    // Concerns a column before step 01, the sentence under the heading.
    // No statement here (see above).
    steps: {
      ...sessionSteps(
        [
          "Aroma",
          "Scalp acupressure",
          "Double cleanse",
          "Moisturising the lengths",
          "Warm steam",
          "Gentle blow-dry",
          "Head massage",
          "Finishing touch",
        ],
        "",
        [
          // Its own photographs (the owner, 23 December 2026); the
          // aroma relaxation step keeps Waterfall's.
          images.steps.waterfall.aromatherapy,
          images.steps.cuticle.acupressure,
          images.steps.cuticle.cleanse,
          images.steps.cuticle.moisturising,
          images.steps.cuticle.steam,
          images.steps.cuticle.blowDry,
          images.steps.cuticle.massage,
          images.steps.cuticle.finishing,
        ],
      ),
      lead: "Once your hair is dry, lean back for a slow head massage. Let us know how much pressure you prefer.",
      concerns: concernsOf(CUTICLE),
    },
    // How much time should I allow? as the closer look's second row, as
    // Signature and Advanced (the owner, 23 December 2026).
    timeWithConsultation: true,
    sections: [
      answers(
        [
          {
            heading: "At the basin",
            paragraphs: [
              "After two washes, your specialist works the treatment through your hair, paying particular attention to the ends you showed us. Then comes the warmth of the steam.",
            ],
          },
        ],
        { photo: { image: images.sessions.moisturisingCuticle, focus: "50% 45%" } },
      ),
      // The dry ends she notices, beside the two questions about them.
      answers(
        [
          {
            heading: "Why focus on the ends?",
            paragraphs: [
              "Your roots can feel oily by evening while your ends still feel dry. Show us where the texture changes. That helps us decide whether to focus on your scalp or your lengths.",
            ],
          },
          {
            heading: "What is the hair cuticle?",
            paragraphs: [
              "The cuticle is the outer layer of each strand. It’s the surface you feel when you run a strand between your fingers. This treatment focuses on how smooth and manageable those lengths feel.",
            ],
          },
        ],
        // The photograph on the right (the owner, 18 December 2026).
        { photo: { image: images.concerns.problemDryEnds, focus: "50% 40%" }, reverse: true },
      ),
      "steps",
      // Home care where the other pages have their comparison.
      "personalisation",
      questions([
        {
          heading: "Which hair treatment should I choose?",
          paragraphs: [
            "Choose Moisturising Cuticle for dry, frizzy ends. If strands are snapping, ask about Nourishing Cortex. If the change followed colouring, perming or frequent heat styling, compare Revitalising Chemical Damage Hair Care.",
          ],
          // The Hair Care page (not yet published: shown greyed until then).
          link: { label: "Compare hair treatments", href: "/treatments/hair-care/" },
        },
        {
          heading: "Can I visit after a colour or perm?",
          paragraphs: [
            "Follow your stylist’s advice on when to wash your hair. This treatment includes two washes and steam, so tell us when you had your colour or perm before choosing a date.",
          ],
        },
        {
          heading: "How long will the finish last?",
          paragraphs: [
            "It varies with your texture, wash routine and styling. The best guide is how easily your hair combs through after the next few washes.",
          ],
        },
        {
          heading: "Will the treatment straighten my curls?",
          paragraphs: [
            "There’s no chemical straightening step. We focus on moisture through the lengths. Tell us how you like to wear your curls before the blow-dry.",
          ],
        },
        {
          heading: "Does the S$88 first visit include washing and drying?",
          paragraphs: [
            "Yes. The 65-minute treatment includes two washes, moisturising care, steam, a gentle blow-dry and a head massage.",
          ],
        },
      ]),
      "consultation",
      "visit",
    ],
    closing: readyToVisit(book("hair-care", CUTICLE)),
  },
};

// W11
const englishAdvanced: IndividualTreatment = {
  id: "advanced",
  route: "/treatments/scalp-care/advanced/",
  hero: {
    h1: "Scalp care / 60 minutes",
    title: "Advanced Scalp Care in Singapore",
    heading: "title",
    intro:
      "Tell us what you’ve noticed between washes. We’ll choose a scalp essence with you and follow your head massage with gua sha and an ampoule. First visit S$88.",
    cta: { label: "Request Advanced Scalp Care", href: book("scalp-care", ADVANCED) },
    terms: FIRST_VISIT_TERMS,
    // Lowered on wide screens (the owner, 18 December 2026).
    photo: {
      image: images.sessions.advancedHero,
      focus: "62% 30%",
      mobileFocus: "60% 30%",
      drop: "11vh",
    },
  },
  concerns: concernsOf(ADVANCED),
  quote: "Let us know where you’d like a softer touch, especially around the temples or behind the ears.",
  consultation: {
    heading: "A closer look at your scalp",
    paragraphs: [
      "With AI Scalp & Hair Analysis, you and your specialist can see the skin around your roots, even at the back of your head. What you see together helps guide your choice of care. The image cannot provide a medical diagnosis.",
    ],
    photos: {
      // The long-haired guest at the scalp camera (Moisturising Cuticle's
      // before; swapped, the owner, 23 December 2026).
      main: { image: images.mirror.scanningCuticle, focus: "45% 45%" },
      first: { image: images.mirror.imaging, focus: "50% 45%" },
      second: { image: images.mirror.discussion, focus: "60% 55%" },
    },
  },
  // "What would you like us to focus on?": one focus per visit, so the
  // menu's four option names are not set as boxes here.
  personalisation: {
    heading: "What would you like us to focus on?",
    paragraphs: [
      "Oiliness. How long do your roots feel fresh after a wash?",
      "Sensitivity. Are there products or scents you prefer to avoid?",
      "Flakes and itch. When do you notice flakes, and does the same area itch?",
      "Changes in fullness. Where did you first notice a difference?",
      "We’ll choose one area of care together. If you’re worried about hair loss, a doctor can help you understand the cause.",
    ],
    numbered: 4,
    layout: "split",
    // The owner, 22 December 2026: the Advanced conversation photograph.
    photo: { image: images.advancedConversation, focus: "50% 50%", mobileFocus: "60% 50%" },
  },
  // As Signature's trial (the owner, 22 December 2026: "do the same for
  // advance page"): the Targeted Concerns a column before step 01, the
  // sentence under the heading, the statement in quotation marks under the
  // photographs, the time beside the closer look, the comparison and the
  // questions in one green band.
  steps: {
    ...sessionSteps(
    [
      "Scalp acupressure",
      "Double cleanse",
      "Conditioning",
      "Gentle blow-dry",
      "Scalp essence",
      "Head massage",
      "Scalp gua sha",
      "Ampoule application",
      "Finishing touch",
    ],
    "",
    [
      images.steps.advanced.acupressure,
      images.steps.advanced.cleanse,
      images.steps.advanced.conditioning,
      images.steps.advanced.blowDry,
      images.steps.advanced.essence,
      images.steps.advanced.massage,
      images.steps.advanced.guaSha,
      images.steps.advanced.ampoule,
      images.steps.advanced.finishing,
    ],
    ),
    lead: "Your specialist applies the essence before the head massage and the ampoule after gua sha.",
    concerns: concernsOf(ADVANCED),
    quote: "Let us know where you’d like a softer touch, especially around the temples or behind the ears.",
  },
  timeWithConsultation: true,
  // The long-haired guest with the tablet (swapped with Moisturising
  // Cuticle, the owner, 23 December 2026).
  timePhoto: images.mirror.tabletCuticle,
  comparison: {
    heading: "Would you prefer a shorter visit?",
    paragraphs: [
      "Signature takes 45 minutes. Stay for the full hour with Advanced if you’d also like scalp gua sha and an ampoule.",
    ],
    items: [
      trialItem("advanced", minutesOf(ADVANCED), {
        toggle: "Advanced",
        description: "Choose Advanced for a scalp essence, head massage, gua sha and an ampoule.",
        cta: { label: "Request Advanced Scalp Care", href: book("scalp-care", ADVANCED) },
      }),
      trialItem("signature", minutesOf(SIGNATURE), {
        toggle: "Signature",
        description: "Choose Signature for a double cleanse, a head massage and one of six scalp essences.",
        cta: { label: "Ask about Signature pricing", href: SIGNATURE_ENQUIRY },
      }),
    ],
    // The Scalp Care page (not yet published: shown greyed until then).
    cta: { label: "Compare scalp care sessions", href: "/treatments/scalp-care/" },
  },
  sections: [
    // Beside the gua sha answer, first after the hero (the guide's order;
    // the owner, 18 December 2026): the guide's "actual ampoule and tool",
    // the six KOMO ampoules beside the KOMO gua sha (the owner, 21 December
    // 2026, cropped in a little).
    answers(
      [
        {
          heading: "What is scalp gua sha?",
          paragraphs: [
            "After the warmth of your specialist’s hands, you’ll feel the smooth edge of a tool glide over your scalp. You can ask for lighter pressure at any time.",
          ],
        },
      ],
      { photo: { image: images.sessions.ampoulesGuaSha, focus: "50% 55%" } },
    ),
    "personalisation",
    "steps",
    "comparison",
    questions([
      {
        heading: "Can we focus on more than one concern?",
        paragraphs: [
          "We choose one focus for the session. If your roots feel oily and you also see flakes, tell us which bothers you most and when it happens.",
        ],
      },
      {
        heading: "What is an ampoule?",
        paragraphs: [
          "An ampoule holds a measured amount of scalp formula. Your specialist applies it along your partings after gua sha.",
        ],
      },
      {
        heading: "Is gua sha included in the S$88 first visit?",
        paragraphs: [
          "Yes. The trial covers the 60-minute Advanced session, including the essence, head massage, gua sha and ampoule.",
        ],
      },
      {
        heading: "I’ve tried Waterfall. Can I use the Advanced offer too?",
        paragraphs: [
          "The first visit offer is for one trial per new KOMO Singapore guest. You can request Advanced at its regular price on a later visit.",
        ],
      },
      {
        heading: "Does my visit request sign me up for a package?",
        paragraphs: [
          "No. You’re requesting one appointment. We can explain future visits and their prices if you’d like to explore them.",
        ],
      },
    ]),
    "consultation",
    "visit",
  ],
  closing: readyToVisit(book("scalp-care", ADVANCED)),
};

/** The pages, in the page's language: the field guide's copy in English,
    the earlier copy on the Chinese site until it is translated. */
// Both languages follow the guide since 20 December 2026 (the owner); the
// earlier Chinese pages (chinesePages, chineseAdvanced) are kept unused.
export const individualTreatments = englishPages;
export const advancedScalpCare = englishAdvanced;
void [chinesePages, chineseAdvanced, isZh];

// The Chinese site (src/content/i18n.ts).
localise({ TREATMENTS_BACK, individualTreatments, advancedScalpCare, VISIT_TIME, VISIT_RATING, TREATMENT_PRESS });
