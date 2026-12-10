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
import { localise, tr } from "@/content/i18n";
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

export const TREATMENTS_HEADING = tr("What brings you in?");
/** DRAFT sub-description beneath the heading (no approved copy yet in
    docs/content/KOMO_Homepage_Content.md); confirm or replace. */
export const TREATMENTS_LEAD = tr("Choose the area you’d like to focus on, and see the care that suits it.");
/** Section 03 (the solutions) back to Section 02 (the problems). */
export const BACK_TO_TREATMENTS = tr("Back to problems");
/** Section 03's eyebrow: the treatments are the solutions. */
export const SOLUTIONS_EYEBROW = tr("Solutions");
/** Before the concern's own words, when Section 03 was opened from one. */
export const ANSWER_LEAD = tr("For");
/** Beside the session that answers that concern. */
export const ANSWER_TAG = tr("Your answer");
/** Section 03: the link from a treatment's sessions to its own page. */
export const LEARN_MORE = tr("Learn more");
/** Each treatment's page (src/content/treatmentSubpages.ts); Featured
    Treatment has none yet, so it shows no link. */
export const TREATMENT_PAGES: Partial<Record<TreatmentId, string>> = {
  "scalp-care": "/treatments/scalp-care/",
  "deep-scalp-care": "/treatments/deep-scalp-care/",
  "hair-care": "/treatments/hair-care/",
  "scalp-spa": "/treatments/scalp-spa/",
};
/** Shown in Section 03 for a treatment with no approved sessions yet. */
export const SESSIONS_MISSING = tr("Sessions for this treatment will be listed here soon.");

export const treatments: Treatment[] = [
  {
    id: "scalp-care",
    name: "Scalp Care",
    image: images.sessions.signature,
    focus: "60% 40%",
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
    image: images.sessions.moisturisingCuticleThumb,
    focus: "50% 50%",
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
    // Waterfall's thumbnail: the close view (the owner, 10 December 2026).
    image: images.sessions.waterfallCloseup,
    focus: "58% 45%",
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

/**
 * Short introductions for the five categories (Section 02's right-hand
 * column). DRAFT: written from the treatment menu (what each category's
 * treatments are for and include), not yet approved copy; confirm or
 * replace. A category without one shows a plain summary of its menu.
 */
export const categoryIntros: Partial<Record<TreatmentId, string>> = {
  "scalp-care":
    "Care chosen for how your scalp feels today, from hydrating and soothing to oil balancing, dandruff and itch relief, and hair thinning control.",
  "deep-scalp-care":
    "Longer, more intensive treatments for hair loss, greying and scalp ageing, each with time to ease scalp tightness and stress.",
  "hair-care":
    "Care for the hair itself: frizz and dryness, dullness and breakage, and hair left fragile by perming, colouring or heat styling.",
  "scalp-spa":
    "Time to unwind at the basin, with aromatherapy, waterfall hydro-massage and warm steaming, or meridian head massage and scalp gua sha.",
  "featured-treatment":
    "Focused treatments to add to your visit: a pre-cleanse or exfoliating cleanse for build-up and oiliness, and tension relief for the neck and shoulders.",
};

const COUNT_WORDS = ["", "One treatment", "Two treatments", "Three treatments", "Four treatments"];

export function categoryIntro(treatment: Treatment) {
  return categoryIntros[treatment.id] ?? categorySummary(treatment);
}

/** A category's menu in a line: "Two treatments, 45 to 60 minutes." */
export function categorySummary(treatment: Treatment) {
  const count = COUNT_WORDS[treatment.sessions.length] ?? `${treatment.sessions.length} treatments`;
  const minutes = treatment.sessions.map((session) => session.minutes);
  if (!minutes.length || minutes.some((value) => value === null)) return `${count}.`;
  const low = Math.min(...(minutes as number[]));
  const high = Math.max(...(minutes as number[]));
  return low === high ? `${count}, ${low} minutes.` : `${count}, ${low} to ${high} minutes.`;
}

export const treatmentById = (id: TreatmentId) => treatments.find((item) => item.id === id)!;

// The Chinese site (src/content/i18n.ts).
localise({ TREATMENT_PAGES, treatments, categoryIntros, treatmentById });
