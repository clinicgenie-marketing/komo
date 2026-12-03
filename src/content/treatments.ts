/**
 * 02 Five treatments → 03 their individual sessions.
 *
 * Each treatment box (Section 02) opens its sessions (Section 03). The
 * sessions below follow the treatment menu: each shows its name, its
 * duration and its focus or options, and nothing else (no prices).
 *
 * Hair Care and Featured Treatment have no dedicated photographs; the KOMO
 * head massage and the basin lather stand in until they are supplied.
 */
import { images, type ImageSlot } from "@/content/images";

export type TreatmentId =
  | "scalp-care"
  | "deep-scalp-care"
  | "hair-care"
  | "scalp-spa"
  | "featured-treatment";

export type Treatment = {
  id: TreatmentId;
  name: string;
  /** Box photograph, also the full-screen scene in Section 03. */
  image: ImageSlot;
  /** Focal point (CSS object-position), kept from box to full screen. */
  focus: string;
  sessions: MenuSession[];
};

/** One session on the treatment menu. */
export type MenuSession = {
  name: string;
  /** Duration in minutes; `null` where the menu gives none (nothing shown). */
  minutes: number | null;
  /** What the session is for or includes, as the menu words it. */
  focus?: string;
  /** A session with a choice: the instruction, then its options. */
  choice?: { label: string; options: string[] };
};

export const TREATMENTS_HEADING = "What brings you in?";
/** DRAFT sub-description beneath the heading (no approved copy yet in
    docs/content/KOMO_Homepage_Content.md); confirm or replace. */
export const TREATMENTS_LEAD = "Choose the area you’d like to focus on, and see the care that suits it.";
export const BACK_TO_TREATMENTS = "Back to treatments";
/** Shown in Section 03 for a treatment with no approved sessions yet. */
export const SESSIONS_MISSING = "Sessions for this treatment will be listed here soon.";

export const treatments: Treatment[] = [
  {
    id: "scalp-care",
    name: "Scalp Care",
    image: images.sessions.signature,
    focus: "55% 38%",
    sessions: [
      {
        name: "Signature Scalp Care",
        minutes: 45,
        choice: {
          label: "Choose one of six options",
          options: [
            "Hydrating",
            "Oil Balancing",
            "Soothing",
            "Refreshing",
            "Purifying",
            "Strengthening",
          ],
        },
      },
      {
        name: "Advanced Scalp Care",
        minutes: 60,
        choice: {
          label: "Choose one of four options",
          options: [
            "Oil Rebalancing",
            "Sensitivity Relief",
            "Dandruff Control & Itch Relief",
            "Hair Thinning Control",
          ],
        },
      },
    ],
  },
  {
    id: "deep-scalp-care",
    name: "Deep Scalp Care",
    image: images.sessions.advanced,
    // Portrait photograph: the applicator at the parting and the guest's
    // face stay in frame in the wide crops.
    focus: "52% 30%",
    sessions: [
      {
        name: "Hair Fortifying Treatment",
        minutes: 70,
        focus: "Hair loss, scalp tightness and stress.",
      },
      {
        name: "Polypeptide Colour Shield Treatment",
        minutes: 70,
        focus: "Greying, pigment loss and stress.",
      },
      {
        name: "Dual Collagen Regenerating Treatment",
        minutes: 65,
        focus: "Scalp ageing, loss of hair density and stress.",
      },
    ],
  },
  {
    id: "hair-care",
    name: "Hair Care",
    image: images.basin.massage,
    focus: "48% 40%",
    sessions: [
      { name: "Moisturising Cuticle Hair Care", minutes: 65, focus: "Frizz and dryness." },
      {
        name: "Nourishing Cortex Hair Care",
        minutes: 70,
        focus: "Cortex damage, dullness, breakage and split ends.",
      },
      {
        name: "Revitalising Chemical Damage Hair Care",
        minutes: 70,
        focus: "Dry, porous or fragile hair following perming, colouring or heat styling.",
      },
    ],
  },
  {
    id: "scalp-spa",
    name: "Scalp SPA",
    image: images.sessions.waterfall,
    focus: "68% 40%",
    sessions: [
      {
        name: "Aromatic Waterfall Relaxing Scalp SPA",
        minutes: 50,
        focus: "Aromatherapy, waterfall hydro-massage and warm scalp and hair steaming.",
      },
      {
        name: "Meridian Hydro Restoring Scalp SPA",
        minutes: 60,
        focus: "Meridian head massage, hydrating micro-mist and scalp gua sha.",
      },
    ],
  },
  {
    id: "featured-treatment",
    name: "Featured Treatment",
    // No dedicated photograph yet: the basin lather stands in.
    image: images.basin.basin,
    focus: "50% 40%",
    sessions: [
      {
        name: "Scalp & Hair Pre-cleanse",
        minutes: 50,
        focus: "Excess sebum, styling residue and build-up.",
      },
      {
        name: "Scalp Exfoliation Cleanse",
        minutes: null,
        focus:
          "Keratin build-up and oiliness. Includes a deep scalp cleanse and full-head lathering wash.",
      },
      {
        name: "Tension Relief Therapy",
        minutes: 30,
        focus: "Neck and shoulder tension. Includes massage, thermal infusion and a hot compress.",
      },
    ],
  },
];

/** Section 03 opens this one for a visitor who scrolls on without choosing. */
export const DEFAULT_TREATMENT: TreatmentId = "scalp-care";

export const treatmentById = (id: TreatmentId) => treatments.find((item) => item.id === id)!;
