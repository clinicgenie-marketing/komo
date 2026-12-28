/**
 * THE TREATMENT MENU: the site's one record of KOMO's official treatments.
 *
 * SOURCE: docs/content/KOMO_Treatment_Content.csv (supplied as
 * "KOMO_Treatment_Content(1).csv", 11 December 2026), the latest official
 * treatment content: five categories, thirteen treatments. Each treatment
 * here is one row of that sheet, each field one of its columns:
 *
 *   category              Treatment.name
 *   category description  Treatment.description
 *   category purpose      Treatment.purpose
 *   treatment             MenuSession.name
 *   Product Matrix        MenuSession.choice (Signature and Advanced only)
 *   duration              MenuSession.minutes (null: the sheet gives none)
 *   Quote                 MenuSession.statement (the menu's own line, not
 *                         a customer's words)
 *   treatment description MenuSession.description (a paragraph each)
 *   Steps                 MenuSession.steps (in order, without numbers)
 *   targeted concerns     MenuSession.concerns
 *
 * The sheet's words are kept as supplied, except that an em dash is set as
 * a comma (the site's copy uses none). Names, durations, options, steps
 * and concerns are read from here by the Treatments catalogue, the category
 * pages (src/content/treatmentSubpages.ts), the treatment pages
 * (src/content/individualTreatments.ts) and the trial cards
 * (src/content/orchardTrials.ts): change a fact here, not there.
 *
 * CLAIMS AWAITING REVIEW (`claimsReview`): wording in the sheet about
 * hair growth, follicles, pigment, collagen, circulation and lasting
 * results is kept here but not shown until it has been reviewed; the
 * site's existing, more measured line is shown meanwhile (`focus` for a
 * treatment, `interim` for a category). To publish the sheet's wording,
 * delete that item's `claimsReview`. The list and what each says:
 * docs/reports/treatment-content/CONTENT_REVIEW.md.
 *
 * THE OWNER'S CONTENT CHECK (24 December 2026, "KOMO website content
 * check, EN + 中文") replaced the sheet's wording here for: the names
 * Waterfall Head Spa (the sheet: Aromatic Waterfall Relaxing Scalp SPA) and
 * Meridian Hydro Restoring Scalp Spa, the categories Head Spa (Scalp SPA)
 * and Featured treatments, each category's description or interim line,
 * each treatment's statement or `focus`, the two choice labels, Advanced's
 * four options, and the concerns of the four treatments with pages. The
 * sheet itself (docs/content/) is unchanged. Ids are the sheet's.
 *
 * No prices: the sheet has none.
 *
 * WHERE IT IS SHOWN. Homepage, 02 the five treatments → 03 their sessions:
 * each session's name, duration and `focus` or options. /treatments/ (The
 * Unfolding Collection): each category's description, and each treatment's
 * name, duration, statement and options. Hair Care and Featured Treatment
 * have no dedicated photographs; the Moisturising Cuticle photograph and
 * the basin lather stand in until they are supplied.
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
  /** The sheet's description of the category. */
  description: string;
  /** What the category is for: the sheet's list, in its order. Not shown
      on any page yet (no page has a place for it). */
  purpose: string[];
  /** Set while the description's claims await review: why. `interim` is
      shown in its place. */
  claimsReview?: string;
  interim?: string;
  sessions: MenuSession[];
};

/** The thirteen treatments, by the anchors the category pages use. */
export type SessionId =
  | "signature-scalp-care"
  | "advanced-scalp-care"
  | "aromatic-waterfall-relaxing-scalp-spa"
  | "meridian-hydro-restoring-scalp-spa"
  | "moisturising-cuticle-hair-care"
  | "nourishing-cortex-hair-care"
  | "revitalising-chemical-damage-hair-care"
  | "hair-fortifying-treatment"
  | "polypeptide-colour-shield-treatment"
  | "dual-collagen-regenerating-treatment"
  | "scalp-hair-pre-cleanse"
  | "scalp-exfoliation-cleanse"
  | "tension-relief-therapy";

/** One treatment on the menu. */
export type MenuSession = {
  id: SessionId;
  name: string;
  /** Duration in minutes; `null` where the sheet gives none (nothing shown). */
  minutes: number | null;
  /** The sheet's introductory line for it ("Quote"). */
  statement: string;
  /** The sheet's full description, a paragraph each. */
  description: string[];
  /** Its steps, in the sheet's order and words. */
  steps: string[];
  /** The concerns it is for, as the sheet lists them. */
  concerns: string[];
  /** The homepage's line for it (Section 03), and the catalogue's while
      its statement awaits review. */
  focus?: string;
  /** A treatment with a choice: the instruction, then its options (the
      sheet's Product Matrix). Options are not treatments of their own. */
  choice?: { label: string; options: string[] };
  /** Set while the statement's claims await review: why. */
  claimsReview?: string;
};

export const TREATMENTS_HEADING = tr("What brings you in?");
/** DRAFT sub-description beneath the heading (no approved copy yet in
    docs/content/KOMO_Homepage_Content.md); confirm or replace. */
export const TREATMENTS_LEAD = tr(
  "Choose the area you’d like to focus on, and see the care that suits it.",
);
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
/** Each category's page (src/content/treatmentSubpages.ts), at the site
    plan's addresses: Scalp SPA's is "Head Spa", Featured Treatment's is
    "Featured Treatments". */
export const TREATMENT_PAGES: Partial<Record<TreatmentId, string>> = {
  "scalp-care": "/treatments/scalp-care/",
  "deep-scalp-care": "/treatments/deep-scalp-care/",
  "hair-care": "/treatments/hair-care/",
  "scalp-spa": "/treatments/head-spa/",
  // No page of its own (field guide W09): its section of the menu.
  "featured-treatment": "/treatments/#featured-treatment",
};
/** Shown in Section 03 for a treatment with no approved sessions yet. */
export const SESSIONS_MISSING = tr("Sessions for this treatment will be listed here soon.");

export const treatments: Treatment[] = [
  {
    id: "scalp-care",
    name: "Scalp Care",
    image: images.sessions.signature,
    focus: "60% 40%",
    description:
      "Tell us how your scalp feels between washes. Both sessions include two washes, conditioner, a head massage and a scalp essence chosen with you.",
    purpose: [
      "Rebalances scalp environment",
      "Strengthens barrier",
      "Relieves scalp problems",
      "Improves daily comfort & clarity",
    ],
    sessions: [
      {
        id: "signature-scalp-care",
        name: "Signature Scalp Care",
        minutes: 45,
        statement: "Choose Signature for a thorough wash and a head massage, finished with one of six scalp essences.",
        // The first paragraph names six functions that are not the six
        // options of the Product Matrix below (flagged, not reconciled:
        // CONTENT_REVIEW.md). Not shown; the Signature page keeps its own
        // approved copy.
        description: [
          "Based on your scalp condition, we will select one targeted function from: anti-itch, anti-hair loss, anti-dandruff, soothing, hydrating, or oil-balancing, and tailor the treatment accordingly.",
          "Through gentle cleansing and focused nourishment, the treatment works on your most immediate concern. Your scalp is guided back to a state of clarity, comfort, and healthy balance.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Targeted Scalp Essence Care",
          "Calming Finishing Ritual",
        ],
        concerns: ["Oily roots", "Dryness", "Scalp comfort", "Visible flakes", "Changes in fullness"],
        choice: {
          label: "Choose one essence",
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
        id: "advanced-scalp-care",
        name: "Advanced Scalp Care",
        minutes: 60,
        statement: "Advanced gives you an extra 15 minutes and includes scalp gua sha and an ampoule.",
        description: [
          "Based on your scalp condition, one focused solution will be selected from four advanced directions and integrated into a unified advanced protocol: oil rebalancing, sensitivity relief, dandruff control & itch relief, and hair thinning control.",
          "Through deeper infusion and gentle activation, supported by refined technology, you’re guided beyond short-term relief. You’ll feel your scalp become calmer, clearer, and more stable over time, with improved comfort, balance, and resilience that lasts beyond the treatment itself.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Targeted Scalp Essence Care",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Ampoule Infusion",
          "Calming Finishing Ritual",
        ],
        concerns: ["Oily roots", "Sensitivity", "Flakes and itch", "Changes in fullness"],
        choice: {
          label: "Choose one area of care",
          options: [
            "Oily roots",
            "Sensitivity",
            "Flakes and itch",
            "Changes in fullness",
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
    description:
      "High-performance scalp programmes that target follicle vitality, pigment stability, and collagen support for long-term scalp health.",
    purpose: [
      "Strengthens follicles",
      "Supports pigment production",
      "Delays scalp ageing",
      "Enhances density & resilience",
    ],
    claimsReview: "Follicle vitality, pigment stability, collagen support, long-term scalp health.",
    interim:
      "If you’ve noticed changes in fullness or your natural colour, explore three longer scalp treatments. Each includes gua sha, a neck and shoulder massage and infrared light.",
    sessions: [
      {
        id: "hair-fortifying-treatment",
        name: "Hair Fortifying Treatment",
        minutes: 70,
        statement:
          "A fortifying scalp treatment designed to activate your follicles, enhance microcirculation, and strengthen root resilience.",
        description: [
          "This treatment boosts follicle vitality, reduces androgen activity, improves dermal papilla function, and reinforces hair fibre strength.",
          "With follicle activation and root-strengthening working together, your hair becomes fuller, stronger, and more resilient.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Scalp Tonic Infusion",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Ampoule Infusion",
          "Neck & Shoulder Relaxation",
          "Infrared Light Activation",
          "Calming Finishing Ritual",
        ],
        concerns: ["Hair Loss", "Stress", "Tightness"],
        focus: "A scalp tonic before your head massage gives the roots extra attention.",
        claimsReview: "Follicle activation, microcirculation.",
      },
      {
        id: "polypeptide-colour-shield-treatment",
        name: "Polypeptide Colour Shield Treatment",
        minutes: 70,
        statement:
          "A pigment-supporting scalp treatment designed to enhance your melanocyte activity, preserve natural colour, and slow early greying.",
        description: [
          "This treatment stimulates pigment production, reduces pigment loss, and nourishes the follicle environment for long-lasting colour stability.",
          "With melanin activation and follicle support working together, your natural colour stays vibrant and youthful.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Scalp Mask Application",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Ampoule Infusion",
          "Neck & Shoulder Relaxation",
          "Infrared Light Activation",
          "Calming Finishing Ritual",
        ],
        concerns: ["Greying", "Pigment Loss", "Stress"],
        focus: "A scalp mask for guests noticing greys. Your natural colour stays your own.",
        claimsReview: "Melanocyte activity, slowing of greying.",
      },
      {
        id: "dual-collagen-regenerating-treatment",
        name: "Dual Collagen Regenerating Treatment",
        minutes: 65,
        statement:
          "A collagen-powered scalp treatment designed to strengthen your scalp support structure and optimise the environment for new growth.",
        description: [
          "This treatment uses type III and XVII collagen to reinforce structural integrity, repair the basement membrane, and promote healthy follicle differentiation.",
          "With collagen renewal and structural support combined, your scalp becomes firmer, healthier, and more growth-supportive.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Ampoule Infusion",
          "Neck & Shoulder Relaxation",
          "Infrared Light Activation",
          "Calming Finishing Ritual",
        ],
        concerns: ["Density Loss", "Stress", "Ageing Scalp"],
        focus: "A formula with two types of collagen for guests who’ve noticed a change in fullness over time.",
        claimsReview: "Collagen and scalp structure, new growth.",
      },
    ],
  },
  {
    id: "hair-care",
    name: "Hair Care",
    image: images.sessions.moisturisingCuticleThumb,
    focus: "50% 50%",
    description:
      "From dry ends to fragile lengths after a colour or perm, choose care for the part of your hair that needs a little more attention.",
    purpose: [
      "Cuticle smoothing",
      "Cortex strengthening",
      "Moisture & shine restoration",
      "Chemical damage repair",
    ],
    sessions: [
      {
        id: "moisturising-cuticle-hair-care",
        name: "Moisturising Cuticle Hair Care",
        minutes: 65,
        statement:
          "Moisture and warm steam for hair that feels rough, frizzes or tangles at the ends.",
        description: [
          "This treatment replenishes moisture-binding polysaccharides, helps seal raised cuticles, and smooths frizz for a softer, more moisturised, silkier finish.",
          "As deep moisturisation and cuticle repair work together, your hair becomes smoother, shinier, and easier to manage, restoring a healthy, moisturised gloss.",
        ],
        steps: [
          "Aroma Relaxation",
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Moisturising Hair Curling",
          "Warm Scalp & Hair Steaming",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Calming Finishing Ritual",
        ],
        concerns: ["Dry lengths", "Frizz", "Ends that tangle"],
        focus: "Frizz and dryness.",
      },
      {
        id: "nourishing-cortex-hair-care",
        name: "Nourishing Cortex Hair Care",
        minutes: 70,
        statement:
          "Amino acids and keratin feature in this treatment for dull or fragile hair that breaks easily.",
        description: [
          "This treatment replenishes amino acids and keratin, reinforces inner fibre structure, and provides antioxidant protection to reduce pigment loss.",
          "With deep nourishment and strengthened inner support, your hair becomes more resilient, shinier, and full of natural elasticity.",
        ],
        steps: [
          "Aroma Relaxation",
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Nourishing Hair Curling",
          "Warm Scalp & Hair Steaming",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Calming Finishing Ritual",
        ],
        concerns: ["Cortex Damage", "Dullness", "Split Ends", "Breakage"],
        focus: "Cortex damage, dullness, breakage and split ends.",
      },
      {
        id: "revitalising-chemical-damage-hair-care",
        name: "Revitalising Chemical Damage Hair Care",
        minutes: 70,
        statement:
          "For sections of hair that feel particularly dry or fragile after colouring, perming or frequent heat styling.",
        description: [
          "This treatment replenishes lost lipids and proteins, improves hair porosity and moisture retention, and reinforces the inner structure to enhance stability and reduce breakage and tangling.",
          "As deep nourishment and structural repair work in tandem, your hair regains smoothness, elasticity and manageability, returning to a more resilient, healthier condition.",
        ],
        steps: [
          "Aroma Relaxation",
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Revitalising Hair Curling",
          "Warm Scalp & Hair Steaming",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Calming Finishing Ritual",
        ],
        concerns: [
          "Chemical Damage",
          "Medulla Degradation",
          "Keratin Loss",
          "Dullness",
          "Breakage",
        ],
        focus: "Dry, porous or fragile hair following perming, colouring or heat styling.",
      },
    ],
  },
  {
    id: "scalp-spa",
    name: "Head Spa",
    // Waterfall's thumbnail: the close view (the owner, 10 December 2026).
    image: images.sessions.waterfallCloseup,
    focus: "58% 45%",
    description:
      "Is it the sound of running water you love, or the moment your specialist begins the head massage?",
    purpose: [
      "Relieves emotional stress",
      "Softens scalp tension",
      "Enhances circulation",
      "Deep relaxation & comfort",
    ],
    sessions: [
      {
        id: "aromatic-waterfall-relaxing-scalp-spa",
        name: "Aromatic Waterfall Relaxing Scalp SPA",
        minutes: 50,
        statement:
          "Warm water flows gently over your scalp. Steam follows, with a slow head massage once your hair is dry.",
        description: [
          "This treatment relaxes your scalp, micro mist eases tightness, and a gentle aroma helps you unwind.",
          "With flowing water and calming fragrance working together, your scalp and mind return to a serene and deeply relaxed state.",
        ],
        steps: [
          "Aroma Relaxation",
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Waterfall Hydro-Massage",
          "Warm Scalp & Hair Steaming",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Calming Finishing Ritual",
        ],
        concerns: ["Warm running water", "Gentle steam", "A slow head massage"],
        focus: "Aroma relaxation, waterfall hydro-massage and warm scalp and hair steaming.",
      },
      {
        id: "meridian-hydro-restoring-scalp-spa",
        name: "Meridian Hydro Restoring Scalp SPA",
        minutes: 60,
        statement:
          "A hydrating and revitalising scalp treatment that improves your circulation, eases tension, and boosts long-lasting moisture.",
        description: [
          "This treatment unblocks head meridians, promotes healthy blood flow, and replenishes natural moisturising factors to improve hydration and comfort.",
          "With enhanced circulation and moisture working together, your scalp becomes smoother, softer, and more resilient.",
        ],
        steps: [
          "Aroma Relaxation",
          "Scalp Acupressure Relaxation",
          "Dual Purifying Cleanse",
          "Meridian Head Massage",
          "Hydrating Micro-Mist",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Soothing Head Massage",
          "Scalp Revitalising Gua Sha",
          "Calming Finishing Ritual",
        ],
        concerns: [
          "Meridian Blockage",
          "Dehydration",
          "Scalp Tightness",
          "Anxiety",
          "Poor Sleep",
          "Stress",
        ],
        focus: "Two head massages, with a fine mist and conditioner in between. Gentle scalp gua sha brings the hour to a close.",
        claimsReview: "Circulation, long-lasting moisture.",
      },
    ],
  },
  {
    id: "featured-treatment",
    name: "Featured treatments",
    // No dedicated photograph yet: the basin lather stands in.
    image: images.basin.basin,
    focus: "50% 40%",
    description:
      "Choose a thorough cleanse for product build-up or give your neck and shoulders a little attention.",
    purpose: [
      "Deep cleanse for scalp & hair",
      "Exfoliation to refine keratin build-up",
      "Prepares your scalp for deeper care",
      "Tension relief to support relaxation",
    ],
    sessions: [
      {
        id: "scalp-hair-pre-cleanse",
        name: "Scalp & Hair Pre-cleanse",
        minutes: 50,
        statement:
          "A pre-cleanse for excess oil and styling residue on the scalp and hair.",
        description: [
          "This treatment uses intelligent oil-dissolving technology to purify follicles, remove styling residue, and allow your scalp to breathe freely.",
          "With impurities lifted and follicles clarified, your scalp becomes clean, fresh, and optimally prepared for the treatments that follow.",
        ],
        steps: [
          "Scalp Acupressure Relaxation",
          "Deep Scalp & Hair Cleanse",
          "Emulsifying Cleanse",
          "Dual Purifying Cleanse",
          "Softening Hair Conditioning",
          "Gentle Blow-Dry",
          "Calming Finishing Ritual",
        ],
        concerns: ["Deep Cleanse", "Sebum Imbalance"],
        focus: "Excess sebum, styling residue and build-up.",
      },
      {
        id: "scalp-exfoliation-cleanse",
        name: "Scalp Exfoliation Cleanse",
        // The sheet gives no duration: none is shown.
        minutes: null,
        statement:
          "A scalp exfoliation step and a thorough wash for build-up at the roots.",
        description: [
          "This treatment unclogs follicle openings, improves breathability, and enhances nutrient absorption for a smoother surface.",
          "With buildup cleared and the scalp refined, your scalp feels lighter, cleaner, and more comfortable.",
        ],
        steps: ["Deep Scalp Cleanse", "Full-Head Lathering Wash"],
        concerns: ["Keratin Buildup", "Oiliness"],
        focus:
          "Keratin build-up and oiliness. Includes a deep scalp cleanse and full-head lathering wash.",
      },
      {
        id: "tension-relief-therapy",
        name: "Tension Relief",
        minutes: 30,
        statement:
          "A relaxing meridian-based treatment designed to ease tension in your neck and shoulders.",
        description: [
          "This treatment releases tightness in the neck and shoulders caused by stress or posture.",
          "With tension eased, you leave feeling more relaxed and at ease.",
        ],
        // As the sheet gives them (the second and third read as cut short:
        // CONTENT_REVIEW.md). Not shown on any page.
        steps: ["Neck & Shoulder Stress-Relief", "Neck & Shoulder Thermal", "Neck & Shoulder Hot"],
        concerns: ["Stress", "Neck Tension"],
        focus: "A neck and shoulder massage, followed by warmth and a hot compress.",
        claimsReview: "Circulation.",
      },
    ],
  },
];

/** A category's introduction: the sheet's description, or the interim
    line while that description awaits review. */
export function categoryIntro(treatment: Treatment) {
  return treatment.claimsReview && treatment.interim ? treatment.interim : treatment.description;
}

/** A treatment's line in the catalogue: the sheet's statement, or the
    site's existing line while that statement awaits review. */
export function sessionLine(session: MenuSession) {
  return session.claimsReview && session.focus ? session.focus : session.statement;
}

/** The thirteen treatments, in the menu's order. */
export const menuSessions: MenuSession[] = treatments.flatMap((treatment) => treatment.sessions);

/** One treatment by its id (ids never change with the page's language). */
export const menuSession = (id: SessionId) => menuSessions.find((item) => item.id === id)!;

/** Each treatment's official name in English, whatever the page's
    language (for a visit request's message). */
export const OFFICIAL_NAMES = Object.fromEntries(
  menuSessions.map((item) => [item.id, item.name]),
) as Record<SessionId, string>;

const NUMBER_WORDS = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
];

/** "Nine steps in 60 minutes": a treatment page's heading for its steps. */
export const stepsHeading = (session: MenuSession) =>
  session.minutes
    ? `${NUMBER_WORDS[session.steps.length]} steps in ${session.minutes} minutes`
    : `${NUMBER_WORDS[session.steps.length]} steps`;

export const treatmentById = (id: TreatmentId) => treatments.find((item) => item.id === id)!;

// The Chinese site (src/content/i18n.ts). OFFICIAL_NAMES is left English.
localise({ TREATMENT_PAGES, treatments, treatmentById });
