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
  lead: "",
  /** The small label above each care recommendation. */
  careEyebrow: "Care to explore",
  /** The link from a concern to its treatment page. */
  pageLink: "Learn more",
};

export type ConcernId =
  | "oil-balance"
  | "scalp-comfort"
  | "hair-changes"
  | "dry-lengths"
  | "oiliness"
  | "sensitivity"
  | "dandruff"
  | "hair-loss"
  | "greying"
  | "damaged-hair";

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
  /** The client's own drawing for the concern, beside its name (the same six
      as the hero's "Understand your scalp", src/content/hero.ts). */
  icon?: string;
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
  care?: { label: string; treatment: TreatmentId; href: string };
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

/**
 * HEAD OFFICE'S SIX CONCERNS (review "新加坡新建官网优化意见", applied 24
 * December 2026), in their wording: a name and one line each, no care
 * recommendation and no Relaxation showcase (the Treatment pages are
 * retired, src/content/launch.ts). Sensitivity and Greying show the owner's
 * photographs (30 December 2026); the others are the section's earlier
 * ones, STAND-INS until the official library's pictures are supplied.
 */
export const concerns: (Concern | Relaxation)[] = [
  {
    kind: "concern",
    id: "oiliness",
    icon: "/images/icons/concern-oiliness.svg",
    label: "Oiliness",
    heading: "Oiliness",
    body: ["Oily, greasy hair with unpleasant odour."],
    image: images.concerns.problemOilyGreen,
    focus: "50% 30%",
    answer: {},
  },
  {
    kind: "concern",
    id: "sensitivity",
    icon: "/images/icons/concern-sensitivity.svg",
    label: "Sensitivity",
    heading: "Sensitivity",
    body: ["Itchy, red, and tight scalp."],
    image: images.concerns.sensitivity,
    focus: "40% 50%",
    answer: {},
  },
  {
    kind: "concern",
    id: "dandruff",
    icon: "/images/icons/concern-dandruff.svg",
    label: "Dandruff",
    heading: "Dandruff",
    body: ["Visible flakes shedding from scalp."],
    image: images.concerns.problemFlaky,
    focus: "55% 40%",
    answer: {},
  },
  {
    kind: "concern",
    id: "hair-loss",
    icon: "/images/icons/concern-hair-loss.svg",
    label: "Hair Loss",
    heading: "Hair Loss",
    body: ["Excessive shedding and thinning hair."],
    image: images.concerns.problemParting,
    focus: "50% 30%",
    answer: {},
  },
  {
    kind: "concern",
    id: "greying",
    icon: "/images/icons/concern-greying.svg",
    label: "Greying",
    heading: "Greying",
    body: ["Loss of hair colour, premature greying."],
    image: images.concerns.greying,
    focus: "50% 14%",
    answer: {},
  },
  {
    kind: "concern",
    id: "damaged-hair",
    icon: "/images/icons/concern-damaged-hair.svg",
    label: "Damaged Hair",
    heading: "Damaged Hair",
    body: ["Split ends, dryness, frizz, and breakage."],
    image: images.concerns.problemDryEnds,
    focus: "55% 40%",
    answer: {},
  },
];

export const DEFAULT_CONCERN = 0;

// The Chinese site (src/content/i18n.ts).
localise({ CONCERN_DISCOVERY, concerns, DEFAULT_CONCERN });
