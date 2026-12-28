/**
 * The Scalp & Hair Concerns pages (Phase 2 build pack,
 * docs/KOMO_Phase_2_Build_Pack): the hub at /scalp-hair-concerns/ (P2-07)
 * and its two articles (P2-08 oily scalp, P2-09 dry, flaky or itchy
 * scalp).
 *
 * PRIVATE REVIEW. These pages open in launch phase 3 (src/content/launch.ts):
 * the dev server and the private build (`pnpm build:all`) have them; the
 * public build does not.
 *
 * COPY: the build pack's brief for each page (01_P2-07_concerns.md,
 * 02_P2-08_oily_scalp.md, 03_P2-09_flaky_itchy_scalp.md), word for word. It is WORKING EDITORIAL COPY, not approved for publication.
 * The homepage's own concern section (src/content/concernDiscovery.ts) is
 * approved and words the same two concerns differently ("My scalp feels
 * oily by lunchtime", "Does your scalp feel dry, itchy or flaky?"); it is not
 * changed, and these pages do not borrow its words.
 *
 * PHOTOGRAPHS: approved KOMO photography the homepage already uses
 * (src/content/images.ts); each crop is set for this page here and the
 * files are not changed. One gap:
 *   - The hub's opening: no approved everyday portrait was made for it.
 *     The homepage's dry-ends photograph stands there until one is.
 *   - P2-09's opening: its brief asks for "a quiet portrait, natural
 *     parting and relaxed hands". None is approved. The homepage's
 *     flaky-scalp photograph (the one the hub leads to this article with)
 *     stands there until one is.
 *
 * ADDED WORKING LABELS (not in a brief, for review): the two small labels
 * over an article's closing links, "At a KOMO outlet" and "At home"
 * (`next.links[].label`), which tell outlet care from home products.
 */
import { images, type ImageSlot } from "@/content/images";

export const CONCERNS_HUB = "/scalp-hair-concerns/";
export const OILY_SCALP_PAGE = "/scalp-hair-concerns/oily-scalp/";
export const FLAKY_ITCHY_SCALP_PAGE = "/scalp-hair-concerns/flaky-itchy-scalp/";

/** A photograph and its crop on these pages. */
export type ConcernPhoto = {
  image: ImageSlot;
  /** Where the crop is centred (CSS object-position). */
  focus?: string;
  /** The crop's centre on phones and upright tablets. */
  mobileFocus?: string;
};

/** One reading path of the hub: the visitor's own words, a line more of
    them, and the link to that concern's article. */
export type ConcernPath = {
  id: string;
  /** The visitor's words, quotation marks included, as the brief sets them. */
  quote: string;
  body: string;
  link: { label: string; href: string };
  photo: ConcernPhoto;
};

export const concernsHub = {
  hero: {
    eyebrow: "Scalp & Hair Concerns",
    h1: "What have you noticed about your scalp or hair?",
    lead: "Perhaps your roots feel oily by lunchtime, or you’ve noticed flakes when you brush your hair. Start with what feels familiar.",
    // STAND-IN (see above): a woman at home, her hair still wet, looking at
    // the ends between her fingers. Her head is near the top of the
    // picture, so the crop is held high.
    photo: {
      image: images.concerns.problemDryEnds,
      focus: "50% 16%",
      mobileFocus: "50% 18%",
    } as ConcernPhoto,
  },

  paths: {
    heading: "Choose a concern",
    items: [
      {
        id: "oily-scalp",
        quote: "“My roots feel oily by lunchtime.”",
        body: "My hair feels freshly washed in the morning, but by midday the roots begin to sit flat.",
        link: { label: "Explore oily scalp & buildup", href: OILY_SCALP_PAGE },
        // The café photograph: her face and the hand in her hair.
        photo: { image: images.concerns.problemOily, focus: "56% 30%" },
      },
      {
        id: "flaky-itchy-scalp",
        quote: "“I notice flakes, itching or tightness.”",
        body: "Sometimes it’s a feeling of tightness after washing. Other times, it’s the flakes I notice first.",
        link: { label: "Explore scalp dryness, flakes & itching", href: FLAKY_ITCHY_SCALP_PAGE },
        // His face and the flakes on his shoulder.
        photo: { image: images.concerns.problemFlaky, focus: "58% 36%" },
      },
    ] as ConcernPath[],
  },

  /** The page's close, in the homepage's closing invitation
      (src/sections/FinalRitual.tsx). */
  closing: {
    heading: ["Something else on your mind?"],
    body: [
      "Perhaps your parting looks different, your lengths feel dry, or you’d simply like someone to talk it through with. There’s room for that conversation at your first visit.",
    ],
    cta: { label: "What to expect at KOMO", href: "/first-visit/" },
  },
};

/** A link of an article, by the route registry (src/content/routes.ts). */
export type ConcernLink = { label: string; href: string };

/**
 * A concern article (P2-08, P2-09), section by section
 * (src/pages/ConcernArticle.tsx).
 */
export type ConcernArticle = {
  route: string;
  /** The way back to the hub, above the opening. */
  parent: ConcernLink;
  hero: { eyebrow: string; h1: string; lead: string; photo: ConcernPhoto };
  /** Things to notice, each a short label and a question, set along one
      fine line. `layout: "pair"` (P2-09): two of them as columns, each
      under its own half of the heading at the heading's size; the heading
      itself is then kept for screen readers and the outline only, since
      its words are the two labels. */
  observations: {
    heading: string;
    layout?: "line" | "pair";
    items: { id: string; label: string; text: string }[];
  };
  /** At KOMO: a photograph of the consultation beside a paragraph. */
  consultation: {
    heading: string;
    paragraphs: string[];
    photo: ConcernPhoto;
    link?: ConcernLink;
  };
  /** The close: where to go next. `body` is a paragraph between the
      heading and the links; `label` is the small line over a link. */
  next: {
    heading: string;
    body?: string;
    links: { label?: string; link: ConcernLink }[];
  };
};

export const oilyScalpArticle: ConcernArticle = {
  route: OILY_SCALP_PAGE,
  parent: { label: "Scalp & Hair Concerns", href: CONCERNS_HUB },
  hero: {
    eyebrow: "Oily Scalp & Buildup",
    h1: "When your roots feel oily by lunchtime",
    lead: "You wash your hair in the morning. By lunch, your fringe has separated and the roots around your parting are sitting flat. If that sounds familiar, those everyday details are a useful place to begin.",
    // The café photograph ("the approved lunchtime portrait"): her face and
    // the hand in her hair. Its source is 1152px wide.
    photo: {
      image: images.concerns.problemOily,
      focus: "50% 22%",
      mobileFocus: "56% 24%",
    },
  },
  observations: {
    heading: "What do you notice between washes?",
    items: [
      {
        id: "roots",
        label: "At the roots",
        text: "Where does the oily feeling show up first?",
      },
      {
        id: "lengths",
        label: "Through the lengths",
        text: "Do your ends still feel dry when your roots feel heavy?",
      },
      {
        id: "routine",
        label: "In your routine",
        text: "What have you used since your last wash?",
      },
    ],
  },
  consultation: {
    heading: "A closer look at KOMO",
    paragraphs: [
      "Tell us when you last washed your hair and how it usually feels by the end of the day. A close-up scalp image can give you and your specialist a shared point of reference.",
    ],
    // The Care Journey's Scanning photograph, a 2.2:1 panorama: the crop
    // keeps the consultant, the guest and the close-up on the screen.
    photo: { image: images.journey.scanning, focus: "69% 50%" },
    link: { label: "How scalp imaging works", href: "/about/scalp-imaging/" },
  },
  next: {
    heading: "Explore your next step",
    links: [
      {
        label: "At a KOMO outlet",
        link: { label: "Explore Scalp Care", href: "/treatments/scalp-care/" },
      },
      {
        label: "At home",
        link: { label: "Browse KOMO shampoos", href: "/products-and-ingredients/shampoos/" },
      },
    ],
  },
};

/**
 * P2-09 (03_P2-09_flaky_itchy_scalp.md). The copy describes what a visitor
 * may feel and see; it does not infer a cause or promise relief.
 */
export const flakyItchyScalpArticle: ConcernArticle = {
  route: FLAKY_ITCHY_SCALP_PAGE,
  parent: { label: "Scalp & Hair Concerns", href: CONCERNS_HUB },
  hero: {
    eyebrow: "Dry, Flaky or Itchy Scalp",
    h1: "When your scalp feels dry, flaky or itchy",
    lead: "You might notice a tight feeling after washing, an itch in one particular spot, or flakes against a dark top. You can describe it in those same words when you visit KOMO.",
    // STAND-IN (see above): the hub's photograph for this concern, a man
    // looking down at flakes on the shoulder of his dark shirt. Its source
    // is 1184px wide.
    photo: {
      image: images.concerns.problemFlaky,
      focus: "56% 28%",
      mobileFocus: "56% 30%",
    },
  },
  observations: {
    // The brief's section title; its two halves are the columns' labels.
    heading: "What you feel. What you see.",
    layout: "pair",
    items: [
      {
        id: "feel",
        label: "What you feel",
        text: "Is there a particular area you’re aware of? Does it feel different just after washing or later in the day?",
      },
      {
        id: "see",
        label: "What you see",
        text: "You might notice flakes at your parting, on your brush or against your clothes. Mention whichever detail first caught your attention.",
      },
    ],
  },
  consultation: {
    heading: "What to share at your visit",
    paragraphs: [
      "A useful starting point is when you first noticed the change and whether you’ve recently tried a different shampoo, colour service or styling product.",
    ],
    // The Care Journey's Discussion photograph, a 2.2:1 panorama: the crop
    // keeps the consultant and the guest with her notes.
    photo: { image: images.journey.discussion, focus: "56% 50%" },
  },
  next: {
    heading: "Before you choose care",
    body: "If you’d like to understand what a KOMO consultation involves, take a look at how we view scalp images together.",
    links: [
      { link: { label: "How scalp imaging works", href: "/about/scalp-imaging/" } },
      { link: { label: "Plan your first visit", href: "/first-visit/" } },
    ],
  },
};
