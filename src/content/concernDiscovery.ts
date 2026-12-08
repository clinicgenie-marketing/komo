/**
 * 02 Problems & Concerns (KOMO Concern Discovery): the homepage section
 * headed "What brings you to KOMO?" (src/sections/Concerns.tsx).
 *
 * Five concerns on one straight line. The first four are scalp and hair
 * concerns, shown in the standard layout (photograph, words and a care
 * recommendation). The fifth, Relaxation, is not a concern but a
 * showcase of two Scalp SPA services, with its own layout
 * (src/sections/concerns/RelaxationShowcase.tsx).
 *
 * COPY: docs/content/KOMO_What_Brings_You_to_KOMO.md, word for word (the
 * heading, supporting line, each concern's heading, question, paragraphs,
 * AI illustration note and action label, and both Relaxation paragraphs
 * and actions). The eyebrow, the five navigation labels, "Care to explore"
 * and the two ritual names are from the Problems & Concerns brief.
 */
import { images, type ImageSlot } from "@/content/images";
import { TREATMENT_PAGES, type TreatmentId } from "@/content/treatments";

export const CONCERN_DISCOVERY = {
  eyebrow: "Understanding your needs",
  heading: "What brings you to KOMO?",
  lead: "Choose what sounds familiar. We’ll show you what you can explore during a visit.",
  /** The small label above each care recommendation. */
  careEyebrow: "Care to explore",
  /** The link from a concern to its treatment page. */
  pageLink: "Learn more",
};

export type ConcernId = "oil-balance" | "scalp-comfort" | "hair-changes" | "dry-lengths";

/** A point on a concern's photograph and the close-up it leads to. */
export type ConcernCloseUp = {
  /** The point ON THE PHOTOGRAPH, as fractions of its width and height
      (the section works out where that falls in the cropped frame). */
  spot: { x: number; y: number };
  image: { src: string; alt: string };
};

export type Concern = {
  kind: "concern";
  id: ConcernId;
  /** Navigation label, also the eyebrow above the heading. */
  label: string;
  /** The customer's own words. */
  heading: string;
  /** Absent where the copy gives none. */
  question?: string;
  body: string[];
  image: ImageSlot;
  /** Where the photograph's crop is centred (CSS object-position). */
  focus: string;
  /** A point on the photograph, a line and an inset close-up. Not in use:
      every concern shows its photograph alone. */
  closeUp?: ConcernCloseUp;
  /** The care to explore: the action as the copy words it, the treatment
      category it opens (Section 03) and that category's page. */
  care: { label: string; treatment: TreatmentId; href: string };
  /** The answer in Section 03 (Solutions): the sessions and options of that
      treatment that speak to this concern, by their menu names
      (src/content/treatments.ts). They are marked there. */
  answer: { sessions?: string[]; options?: string[] };
};

export type RelaxationService = {
  id: "waterfall" | "meridian";
  /** The ritual's name, set small above the service's own name. */
  ritual: string;
  /** Service name, as the section's copy spells it. */
  name: string;
  /** Duration and price as data, for the future showcase layout (not
      shown separately now: the paragraph states both). The two prices are
      different kinds, a first-visit price and an à la carte price: never
      present them as equivalent offers. */
  minutes: number;
  price: string;
  /** The service's paragraph, complete. */
  body: string;
  image: ImageSlot;
  focus: string;
  cta: { label: string; href: string };
};

export type Relaxation = {
  kind: "relaxation";
  id: "relaxation";
  label: string;
  heading: string;
  /** PROPOSED, NOT SHOWN: the experiential heading and line for the future
      "Two Expressions of Relaxation" showcase. Awaiting visual approval. */
  proposed: { heading: string; line: string };
  services: [RelaxationService, RelaxationService];
};

/** The AI illustration note, shown with every scalp close-up (none is
    shown at present: no concern has a `closeUp`). */
export const CLOSE_UP_NOTE =
  "This close up is an AI illustration. During a scalp consultation, the image on screen is of your own scalp.";

/** A visit request for one named service (the form's own parameters:
    src/pages/FirstVisit.tsx). */
const requestHref = (service: string) =>
  `/contact/?service=scalp-spa&message=${encodeURIComponent(service)}#visit-form`;

export const concerns: [Concern, Concern, Concern, Concern, Relaxation] = [
  {
    kind: "concern",
    id: "oil-balance",
    label: "Oil balance",
    heading: "My roots feel oily by lunchtime",
    question: "How soon after washing does the oil return?",
    body: [
      "Your answer tells us something a scalp image alone cannot. KOMO’s AI assisted scalp analysis assesses features including oil balance, hydration and buildup. Your consultant looks at the findings with you and asks how they compare with what you notice between washes.",
      "If oily roots are your priority, Oil Balancing is one of six Signature Scalp Care options. Ask to see the formula and hear why your consultant suggests it.",
    ],
    image: images.concerns.problemOily,
    focus: "55% 30%",
    care: {
      label: "See Signature Scalp Care · 45 min · S$58",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
    answer: { options: ["Oil Balancing", "Oil Rebalancing"] },
  },
  {
    kind: "concern",
    id: "scalp-comfort",
    label: "Scalp comfort",
    heading: "I notice flakes, itching or tightness",
    body: [
      "Flakes on a dark collar are easy to point out. Tightness after washing is something only you can describe. Tell your consultant which bothers you most, then ask them to walk you through the Purifying, Soothing and Hydrating options.",
    ],
    image: images.concerns.problemFlaky,
    focus: "55% 40%",
    care: {
      label: "Explore the six Signature options",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
    answer: {
      options: [
        "Purifying",
        "Soothing",
        "Hydrating",
        "Sensitivity Relief",
        "Dandruff Control & Itch Relief",
      ],
    },
  },
  {
    kind: "concern",
    id: "hair-changes",
    label: "Hair changes",
    heading: "My parting looks different",
    body: [
      "If you’re concerned about hair loss or a change in fullness, show us where you first noticed it. You can look at a close image of that area together and discuss what cosmetic scalp care can offer. You’re also welcome to ask about greying.",
    ],
    image: images.concerns.problemParting,
    focus: "50% 30%",
    care: {
      label: "See what the Signature visit includes",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
    // PROPOSED, to confirm: Strengthening and Hair Thinning Control, by
    // their names; the copy names no option for this concern.
    answer: { options: ["Strengthening", "Hair Thinning Control"] },
  },
  {
    kind: "concern",
    id: "dry-lengths",
    label: "Dry lengths",
    heading: "My lengths feel dry through the ends",
    body: [
      "If your roots feel comfortable but your ends feel rough, start where you feel the difference. Moisturising Cuticle Hair Care focuses on dryness and frizz through the lengths.",
    ],
    // No dedicated Hair Care photograph yet (as in src/content/treatments.ts).
    image: images.concerns.problemDryEnds,
    focus: "55% 40%",
    // The copy gives this concern no close-up: no hotspot, inset or note.
    care: {
      label: "Explore Moisturising Cuticle Hair Care",
      treatment: "hair-care",
      href: TREATMENT_PAGES["hair-care"]!,
    },
    answer: { sessions: ["Moisturising Cuticle Hair Care"] },
  },
  {
    kind: "relaxation",
    id: "relaxation",
    label: "Relaxation",
    heading: "I’m here for the massage. Waterfall or gua sha?",
    proposed: {
      heading: "Two ways to unwind.",
      line: "The rhythm of water. The precision of touch.",
    },
    services: [
      {
        id: "meridian",
        ritual: "The Touch Ritual",
        name: "Meridian Hydro Restoring Scalp Spa",
        minutes: 60,
        price: "S$368 à la carte",
        body: "Choose Meridian Hydro Restoring Scalp Spa if you’re coming for the therapist’s hands and the gua sha technique. It combines meridian head massage, hydrating micro mist and scalp gua sha.",
        image: images.sessions.meridian,
        focus: "45% 45%",
        cta: {
          label: "Request Meridian Scalp Gua Sha",
          href: requestHref("Meridian Hydro Restoring Scalp Spa"),
        },
      },
      {
        id: "waterfall",
        ritual: "The Water Ritual",
        name: "Aromatic Waterfall Relaxing Scalp Spa",
        minutes: 50,
        price: "S$58 first visit",
        body: "Choose Aromatic Waterfall Relaxing Scalp Spa if you want warm water moving through your hair, aromatic scalp massage and steam.",
        image: images.concerns.relaxationWaterfall,
        // Her face and the falling water, in the landscape frame.
        focus: "30% 50%",
        cta: {
          label: "Request Waterfall Scalp Spa",
          href: requestHref("Aromatic Waterfall Relaxing Scalp Spa"),
        },
      },
    ],
  },
];

export const DEFAULT_CONCERN = 0;
