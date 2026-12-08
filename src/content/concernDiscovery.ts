/**
 * 02 Problems & Concerns (KOMO Concern Discovery): the homepage section
 * headed "What brings you to KOMO?" (src/sections/Concerns.tsx).
 *
 * Five concerns on one straight line. The first four are scalp and hair
 * concerns, shown in the standard layout (photograph, close-up, words and a
 * care recommendation). The fifth, Relaxation, is not a concern but a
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
import { heroConcerns } from "@/content/hero";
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
  /** Absent where no approved close-up exists: no hotspot, line, inset or
      AI illustration note. */
  closeUp?: ConcernCloseUp;
  /** The care to explore: the action as the copy words it, the treatment
      category it opens (Section 03) and that category's page. */
  care: { label: string; treatment: TreatmentId; href: string };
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

/** The AI illustration note, shown with every scalp close-up. */
export const CLOSE_UP_NOTE =
  "This close up is an AI illustration. During a scalp consultation, the image on screen is of your own scalp.";

/** Hero 3's scalp close-ups, reused here. */
const closeUp = (title: string) => heroConcerns.cards.find((item) => item.title === title)!.image;

/** A visit request for one named service (the form's own parameters:
    src/pages/FirstVisit.tsx). */
const requestHref = (service: string) =>
  `/first-visit/?service=scalp-spa&message=${encodeURIComponent(service)}#visit-form`;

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
    image: images.sessions.signature,
    focus: "55% 38%",
    // The roots at the parting, where the mist lands.
    closeUp: { spot: { x: 0.55, y: 0.44 }, image: closeUp("Oily or itchy scalp") },
    care: {
      label: "See Signature Scalp Care · 45 min · S$58",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
  },
  {
    kind: "concern",
    id: "scalp-comfort",
    label: "Scalp comfort",
    heading: "I notice flakes, itching or tightness",
    body: [
      "Flakes on a dark collar are easy to point out. Tightness after washing is something only you can describe. Tell your consultant which bothers you most, then ask them to walk you through the Purifying, Soothing and Hydrating options.",
    ],
    image: images.mirror.parting,
    focus: "40% 50%",
    // The scalp camera at the guest's crown.
    closeUp: { spot: { x: 0.375, y: 0.37 }, image: closeUp("Dry, flaking scalp") },
    care: {
      label: "Explore the six Signature options",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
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
    image: images.sessions.advanced,
    focus: "52% 30%",
    // The parting, where the applicator meets it.
    closeUp: { spot: { x: 0.55, y: 0.27 }, image: closeUp("Thinning along the parting") },
    care: {
      label: "See what the Signature visit includes",
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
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
    image: images.basin.massage,
    focus: "48% 40%",
    // The copy gives this concern no close-up: no hotspot, inset or note.
    care: {
      label: "Explore Moisturising Cuticle Hair Care",
      treatment: "hair-care",
      href: TREATMENT_PAGES["hair-care"]!,
    },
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
        id: "waterfall",
        ritual: "The Water Ritual",
        name: "Aromatic Waterfall Relaxing Scalp Spa",
        minutes: 50,
        price: "S$58 first visit",
        body: "Choose Aromatic Waterfall Relaxing Scalp Spa if you want warm water moving through your hair, aromatic scalp massage and steam.",
        image: images.sessions.waterfall,
        focus: "68% 40%",
        cta: {
          label: "Request Waterfall · S$58",
          href: requestHref("Aromatic Waterfall Relaxing Scalp Spa"),
        },
      },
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
          label: "Ask about Meridian scalp gua sha",
          href: requestHref("Meridian Hydro Restoring Scalp Spa"),
        },
      },
    ],
  },
];

export const DEFAULT_CONCERN = 0;
