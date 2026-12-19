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
 * COPY: each concern's heading, paragraph, action label and image
 * description, and both Relaxation paragraphs, from "KOMO Homepage Concern
 * Blocks Copy" (8 December 2026), word for word. The section heading,
 * supporting line and the Relaxation actions from
 * docs/content/KOMO_What_Brings_You_to_KOMO.md. The eyebrow, the five navigation labels, "Care to explore"
 * and the two ritual names are from the Problems & Concerns brief.
 */
import { localise, tr } from "@/content/i18n";
import { home, phase1 } from "@/content/home";
import { images, type ImageSlot } from "@/content/images";
import {
  OFFICIAL_NAMES,
  TREATMENT_PAGES,
  menuSession,
  type TreatmentId,
} from "@/content/treatments";

export const CONCERN_DISCOVERY = {
  eyebrow: "Understanding your needs",
  // The Phase 1 field guide's heading (src/content/home.ts); the Chinese
  // site keeps the one before it.
  heading: phase1(home.noticed.heading, "What brings you to KOMO?"),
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
  /** Its side of the toggle. */
  toggle: string;
  /** The ritual's name, set small above the service's own name. */
  ritual: string;
  /** Service name, as the section's copy spells it. */
  name: string;
  /** Shown above the name. No price is shown on this tab. */
  minutes: number;
  /** The service's paragraph, complete. */
  body: string;
  cta: { label: string; href: string };
  /** Its photograph, in the tab's frame while it is chosen. */
  image: ImageSlot;
  focus: string;
};

export type Relaxation = {
  kind: "relaxation";
  id: "relaxation";
  label: string;
  heading: string;
  /** PROPOSED, NOT SHOWN: the experiential heading and line for the future
      "Two Expressions of Relaxation" showcase. Awaiting visual approval. */
  proposed: { heading: string; line: string };
  /** The toggle's two sides, in order; the first is chosen to begin. */
  services: [RelaxationService, RelaxationService];
  /** The guide's link under the services (English only). */
  compare?: { label: string; href: string };
};

/** The AI illustration note, shown with every scalp close-up (none is
    shown at present: no concern has a `closeUp`). */
export const CLOSE_UP_NOTE = tr(
  "This close up is an AI illustration. During a scalp consultation, the image on screen is of your own scalp.",
);

/** A visit request for one named service (the form's own parameters:
    src/pages/FirstVisit.tsx). */
const requestHref = (service: string) =>
  `/contact/?service=scalp-spa&message=${encodeURIComponent(service)}#visit-form`;

export const concerns: [Concern, Concern, Concern, Concern, Relaxation] = [
  {
    kind: "concern",
    id: "oil-balance",
    label: "Oil balance",
    heading: phase1(home.noticed.oilBalance.heading, "My scalp feels oily by lunchtime"),
    body: [
      "Washed this morning, heavy again by lunch. We know how tiring that feels. Tell us how soon the oil returns, and Oil Balancing, our gentle oily scalp treatment, can meet you there.",
    ],
    image: {
      ...images.concerns.problemOilyGreen,
      alt: "Woman at a café table running her fingers through her hair roots, looking away",
    },
    focus: "50% 30%",
    care: {
      label: phase1(home.noticed.oilBalance.care, "See Signature Scalp Care"),
      treatment: "scalp-care",
      href: TREATMENT_PAGES["scalp-care"]!,
    },
    answer: { options: ["Oil Balancing", "Oil Rebalancing"] },
  },
  {
    kind: "concern",
    id: "scalp-comfort",
    label: "Scalp comfort",
    heading: "My scalp feels itchy, dry and flaky",
    body: [
      "Some days it’s flakes on a dark collar. Other days, it’s an itch or a tightness after washing that no one else notices. Tell us which bothers you most, and we’ll take it gently from there.",
    ],
    image: {
      ...images.concerns.problemFlaky,
      alt: "Man noticing dandruff flakes on a dark shirt collar at work",
    },
    focus: "55% 40%",
    care: {
      label: "Explore the Six Signature Options",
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
    heading: "I’m worried about hair loss at my parting",
    body: [
      "That moment in the mirror can stay with you. Show us where you first noticed the change, and we’ll look closely together and talk through cosmetic scalp care. Grey hairs are welcome too.",
    ],
    image: {
      ...images.concerns.problemParting,
      alt: "Woman checking her hair parting in the bathroom mirror",
    },
    focus: "50% 30%",
    care: {
      label: "See What the Signature Visit Includes",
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
    heading: phase1(home.noticed.dryLengths.heading, "My hair feels dry and frizzy at the ends"),
    body: [
      "Your roots feel fine, but the ends feel rough. That’s alright, we’ll begin right where you feel it, with Moisturising Cuticle Hair Care, our gentle frizzy hair treatment for dry lengths.",
    ],
    image: {
      ...images.concerns.problemDryEnds,
      alt: "Woman checking dry, frizzy ends of her long hair",
    },
    focus: "55% 40%",
    // The copy gives this concern no close-up: no hotspot, inset or note.
    care: {
      label: phase1(home.noticed.dryLengths.care, "Explore Moisturising Cuticle Hair Care"),
      treatment: "hair-care",
      href: TREATMENT_PAGES["hair-care"]!,
    },
    answer: { sessions: ["Moisturising Cuticle Hair Care"] },
  },
  {
    kind: "relaxation",
    id: "relaxation",
    label: "Relaxation",
    heading: phase1(
      home.noticed.relaxation.heading,
      "I’m here for the massage. Waterfall or gua sha?",
    ),
    proposed: {
      heading: "Two ways to unwind.",
      line: "The rhythm of water. The precision of touch.",
    },
    services: [
      {
        id: "meridian",
        toggle: "Gua sha",
        ritual: "The Touch Ritual",
        // Name and duration: the treatment menu (src/content/treatments.ts).
        name: menuSession("meridian-hydro-restoring-scalp-spa").name,
        minutes: menuSession("meridian-hydro-restoring-scalp-spa").minutes!,
        body: "An hour that is fully yours. A meridian head massage, hydrating micro mist and gentle gua sha, from your temples to your crown.",
        cta: {
          label: "Request Meridian Scalp Gua Sha",
          href: requestHref(OFFICIAL_NAMES["meridian-hydro-restoring-scalp-spa"]),
        },
        image: images.sessions.meridian,
        focus: "50% 45%",
      },
      {
        id: "waterfall",
        toggle: "Waterfall",
        ritual: "The Water Ritual",
        name: menuSession("aromatic-waterfall-relaxing-scalp-spa").name,
        minutes: menuSession("aromatic-waterfall-relaxing-scalp-spa").minutes!,
        body: "Warm water flowing through your hair, an aromatic scalp massage and soft steam. A head spa moment that asks only that you rest.",
        cta: {
          label: "Request Waterfall Scalp Spa",
          href: requestHref(OFFICIAL_NAMES["aromatic-waterfall-relaxing-scalp-spa"]),
        },
        // The close-up: her face and the falling water (the owner,
        // 10 December 2026).
        image: images.sessions.waterfallCloseup,
        focus: "58% 45%",
      },
    ],
    // The field guide's "Compare head spas" (review of 19 December 2026).
    compare: phase1<Relaxation["compare"]>(
      { label: home.noticed.relaxation.care, href: TREATMENT_PAGES["scalp-spa"]! },
      undefined,
    ),
  },
];

export const DEFAULT_CONCERN = 0;

// The Chinese site (src/content/i18n.ts).
localise({ CONCERN_DISCOVERY, concerns, DEFAULT_CONCERN });
