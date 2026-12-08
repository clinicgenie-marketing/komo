/**
 * KOMO Individual Treatment Master Template V1.0: the data of each
 * individual treatment page (presentation: src/pages/IndividualTreatment.tsx
 * and src/sections/treatment/).
 *
 *   03 Signature Scalp Care  /treatments/scalp-care/signature/
 *                            docs/content/KOMO_Signature_Scalp_Care.md
 *   04 Aromatic Waterfall    /treatments/head-spa/waterfall/
 *                            docs/content/KOMO_Aromatic_Waterfall_Relaxing_Scalp_Spa.md
 *   05 Moisturising Cuticle  /treatments/hair-care/moisturising-cuticle/
 *                            docs/content/KOMO_Moisturising_Cuticle_Hair_Care.md
 *
 * Each page's sections in its copy's order (`order`); a section's words
 * are the copy's, its role in the template is only its layout.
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
import { images, type ImageSlot } from "@/content/images";
import { orchardTrialRequest, orchardTrials } from "@/content/orchardTrials";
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
    /** Names set in botanical green where they occur in the paragraphs. */
    options?: string[];
    photo: TreatmentPhoto;
    /** Optional: an action in the card, where the copy gives one. */
    cta?: TreatmentCta;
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

export type MiddleSection = "consultation" | "personalisation" | "comparison";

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

const trial = (id: string) => orchardTrials.find((item) => item.id === id)!;

/** A comparison item from the homepage's Orchard trial of the same id. */
const trialItem = (id: string, minutes: string, extra: Partial<TreatmentComparisonItem> = {}) => {
  const item = trial(id);
  return {
    id,
    name: item.name,
    nameLines: item.nameLines,
    description: item.description,
    duration: minutes,
    price: item.trialPrice.replace(/\s*trial$/, ""),
    priceNote: "first visit",
    usualPrice: item.usualPrice,
    photo: { image: item.image, focus: item.focus },
    cta: item.cta,
    ...extra,
  } satisfies TreatmentComparisonItem;
};

export const individualTreatments = {
  signature: {
    id: "signature",
    route: "/treatments/scalp-care/signature/",
    hero: {
      h1: "Scalp Care in Orchard",
      title: "KOMO Signature Scalp Care",
      intro:
        "You know how your scalp feels on the way home. We want to know how it felt when you left the house, too. That difference helps your consultant understand what brings you in.",
      cta: { label: "Get my Signature Voucher", href: VOUCHER_DESTINATION },
      // The male guest at rest as the essence is misted at his parting (the
      // owner, 8 December 2026: the Signature page shows the male guest).
      photo: { image: images.sessions.signatureHero, focus: "30% 40%", mobileFocus: "45% 40%" },
    },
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
        "Signature offers six options: Hydrating, Oil Balancing, Soothing, Refreshing, Purifying and Strengthening. Greasy roots by lunchtime? Ask about Oil Balancing. Dryness or discomfort after a wash? Ask your consultant to explain Hydrating and Soothing. You can decide together at the visit.",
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
    closing: {
      heading: ["Request Signature at Orchard"],
      body: [
        "Find us on Level 3 at LANDMARK Orchard, formerly Wheelock Place. Your voucher carries the Signature price; the team confirms your appointment separately.",
      ],
      cta: { label: "Choose Signature · S$58", href: VOUCHER_DESTINATION },
    },
  },

  waterfall: {
    id: "waterfall",
    route: "/treatments/head-spa/waterfall/",
    hero: {
      h1: "Head Spa in Orchard",
      title: "Aromatic Waterfall Head Spa",
      intro:
        "Close your eyes at the basin. The session brings together aromatherapy, the movement of warm water over your scalp and steam through the lengths of your hair.",
      cta: { label: "Get my S$58 Waterfall voucher", href: VOUCHER_DESTINATION },
      // Warm water falling onto the guest's hair at the basin.
      photo: { image: images.sessions.waterfall, focus: "55% 40%", mobileFocus: "55% 45%" },
    },
    // 04.02
    consultation: {
      heading: "What is included in the Waterfall head spa?",
      paragraphs: [
        "The Aromatic Waterfall Relaxing Scalp Spa centres on waterfall massage and warm scalp and hair steaming. Choose it when the feeling of the session itself is the reason you're coming.",
      ],
      // The treatment's own photograph (images.sessions).
      photos: { main: { image: images.sessions.waterfall, focus: "45% 45%" } },
    },
    // 04.03: the gua sha, in the full-width photograph.
    personalisation: {
      heading: "Which head spa includes scalp gua sha?",
      paragraphs: [
        "Meridian Hydro Restoring Scalp Spa combines meridian head massage, hydrating micro mist and scalp gua sha. It is S$368 à la carte for 60 minutes. Waterfall is the 50 minute session with warm water massage and steam.",
      ],
      photo: { image: images.journey.massage, focus: "50% 40%", mobileFocus: "58% 40%" },
      cta: {
        label: "Ask Orchard about Meridian",
        href: `/contact/?service=scalp-spa&outlet=wheelock&message=${encodeURIComponent("Meridian Hydro Restoring Scalp Spa")}#visit-form`,
      },
    },
    // 04.04
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Why choose Waterfall over Signature?",
      paragraphs: [
        "Choose Waterfall for an aromatic waterfall massage at the basin, or Signature to talk through your scalp and its six care options.",
      ],
      items: [
        trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
        trialItem("signature", "45 minutes", { toggle: "Signature" }),
      ],
      cta: { label: "Compare Waterfall and Signature", href: COMPARE_FIRST_VISITS },
    },
    // 04.05
    closing: {
      heading: ["Your Waterfall visit"],
      body: [
        "Your voucher will show Waterfall, 50 minutes and the S$58 trial price at Orchard. Save it or continue to a visit request. We’ll confirm your date and time before you travel.",
      ],
      cta: {
        label: "Choose Waterfall · S$58",
        href: orchardTrialRequest("scalp-spa", "Aromatic Waterfall Relaxing Scalp Spa"),
      },
    },
  },

  moisturisingCuticle: {
    id: "moisturising-cuticle",
    route: "/treatments/hair-care/moisturising-cuticle/",
    hero: {
      h1: "Hair Care in Orchard",
      title: "Moisturising Cuticle Hair Care",
      intro:
        "Perhaps your roots feel comfortable but the hair below your ears feels rough. Show us where the texture changes. This visit focuses on the dryness and frizz you notice through your lengths.",
      cta: { label: "Get my S$88 hair care voucher", href: VOUCHER_DESTINATION },
      // The treatment's own photograph: hands working through damp curls.
      photo: {
        image: images.sessions.moisturisingCuticle,
        focus: "45% 45%",
        mobileFocus: "45% 45%",
      },
    },
    // 05.02: the dry ends she notices.
    consultation: {
      heading: "Is this the right first visit for my hair?",
      paragraphs: [
        "Choose Moisturising Cuticle Hair Care when dry, rough lengths are your priority. At the start of the visit, tell us what you notice after washing, colouring or styling. Your consultant can explain the care planned for your hair and show you the products involved.",
      ],
      photos: { main: { image: images.concerns.problemDryEnds, focus: "50% 40%" } },
    },
    // 05.04: the range, in the full-width photograph.
    personalisation: {
      heading: "What can I use on my ends at home?",
      paragraphs: [
        "If you would like an option for your wash routine, ask about KOMO Silky Smooth Conditioner. It goes through damp lengths and ends after shampooing and is rinsed out. The 280 ml bottle is S$65 and is a separate retail purchase.",
      ],
      photo: {
        image: { src: productRange.image.src, alt: productRange.image.alt, placeholder: false },
        focus: "50% 55%",
        mobileFocus: "52% 55%",
      },
    },
    // 05.03
    comparison: {
      eyebrow: "Finding your ritual",
      heading: "Hair care, scalp care or head spa?",
      paragraphs: [
        "Choose Hair Care for rough, dry ends, Signature for an oily parting, or Waterfall for a warm waterfall massage.",
      ],
      items: [
        trialItem("moisturising-cuticle", "65 minutes", { toggle: "Hair Care" }),
        trialItem("signature", "45 minutes", { toggle: "Signature" }),
        trialItem("waterfall", "50 minutes", { toggle: "Waterfall" }),
      ],
      cta: { label: "Compare first visit trials", href: COMPARE_FIRST_VISITS },
    },
    // 05.05
    closing: {
      heading: ["Plan your Orchard session"],
      body: [
        "The listed service time is 65 minutes. If you have another appointment afterwards, ask the team how much time to allow for the whole visit when they confirm your booking.",
      ],
      cta: {
        label: "Choose Moisturising Hair Care · S$88",
        href: orchardTrialRequest("hair-care", "Moisturising Cuticle Hair Care"),
      },
    },
    // The copy's order: the comparison (05.03) before the conditioner (05.04).
    order: ["consultation", "comparison", "personalisation"],
  },
} satisfies Record<string, IndividualTreatment>;
