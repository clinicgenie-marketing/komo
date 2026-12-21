/**
 * /first-visit/ (P002, Phase 1): Your First Visit. Compare the three Orchard
 * trials, see the voucher for the one chosen, and carry it into a visit
 * request on /contact/ (src/content/contactPage.ts).
 *
 * COPY: KOMO_P002_Your_First_Visit.md, word for word (sections 02.01 to
 * 02.05; 02.06 is the existing Final Ritual and footer). Do not alter it
 * here without an approved change to that document.
 *
 * The English page now follows the Phase 1 field guide (`firstVisitGuide`,
 * at the foot of this file); the P002 copy here is the Chinese page's.
 *
 * NOT IN P002 (working copy for review): everything under `voucher.card`
 * and `pick`, the labels of the voucher preview this page shows until a
 * real voucher system exists. The card issues no reference: it says so.
 */
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { isZh, localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { orchardTrials } from "@/content/orchardTrials";
import { ORCHARD_MAP_URL } from "@/content/outlets";
import { ORCHARD_GOOGLE_REVIEWS_URL } from "@/content/reviews";
import type { FinalRitualInvitation } from "@/sections/FinalRitual";
import type { TreatmentId } from "@/content/treatments";

export type FirstVisitTrial = {
  /** The Orchard trial (src/content/orchardTrials.ts) it is. */
  id: string;
  name: string;
  /** The compact name, for 02.05's selection dock only (V1.0 brief); the
      full name is used everywhere else, the request included. */
  short: string;
  /** The compact duration ("45 min"), from the shared Orchard trial. */
  minutes: string;
  /** Its treatment category: the KOMO treatment icon it is drawn with
      (src/components/TreatmentIcon.tsx) and the request's service. */
  category: TreatmentId;
  /** P002's question for it, the selector's heading … */
  heading: string;
  /** … set on these two lines (the words of `heading`, broken). */
  headingLines: [string, string];
  body: string;
  duration: string;
  price: string;
  usual: string;
  /** "Choose …": selects it and shows its voucher. */
  choose: string;
  image: ImageSlot;
  focus: string;
  /** The visit form with Orchard, the category and the trial filled in. */
  request: string;
};

/** The facts shared with the homepage's Orchard trials: name, photograph. */
const trial = (
  id: string,
  category: TreatmentId,
  copy: Omit<
    FirstVisitTrial,
    "id" | "name" | "minutes" | "category" | "image" | "focus" | "request"
  >,
): FirstVisitTrial => {
  const source = orchardTrials.find((item) => item.id === id)!;
  return {
    id,
    name: source.name,
    minutes: source.duration,
    category,
    image: source.image,
    focus: source.focus,
    // The visitor chooses the outlet on the form (every outlet, not
    // Orchard alone: the owner, 9 December 2026).
    request: `/contact/?service=${category}&message=${encodeURIComponent(`${source.name} (first visit trial)`)}#visit-form`,
    ...copy,
  };
};

export const trials: FirstVisitTrial[] = [
  trial("advanced", "scalp-care", {
    short: "Advanced",
    heading: "My scalp concern keeps coming back",
    headingLines: ["My scalp concern", "keeps coming back"],
    body: "Choose Advanced Scalp Care. Based on your scalp’s condition, one of four targeted directions is selected: Oil Rebalancing, Sensitivity Relief, Dandruff Control & Itch Relief or Hair Thinning Control.",
    duration: "60 minutes",
    price: "S$88 first visit",
    usual: "Usual S$368",
    choose: "Choose Advanced",
  }),
  trial("waterfall", "scalp-spa", {
    short: "Waterfall",
    heading: "I’d like a warm waterfall head massage",
    headingLines: ["I’d like a warm waterfall", "head massage"],
    body: "Choose Aromatic Waterfall Relaxing Scalp SPA for aromatherapy, waterfall massage and warm steam at the basin.",
    duration: "50 minutes",
    price: "S$58 first visit",
    usual: "Usual S$198",
    choose: "Choose Waterfall",
  }),
  trial("moisturising-cuticle", "hair-care", {
    short: "Moisturising Cuticle",
    heading: "My hair feels rough through the ends",
    headingLines: ["My hair feels rough", "through the ends"],
    body: "Choose Moisturising Cuticle Hair Care for dryness and frizz along the lengths. Show us where your hair starts to catch.",
    duration: "65 minutes",
    price: "S$88 first visit",
    usual: "Usual S$288",
    choose: "Choose Moisturising Hair Care",
  }),
];

/** The selector's order (02.02): Advanced in the middle, between
    Waterfall and hair care. Elsewhere the trials keep the order above. */
export const selectorTrials: FirstVisitTrial[] = [
  "waterfall",
  "advanced",
  "moisturising-cuticle",
].map((id) => trials.find((item) => item.id === id)!);

/** In-page anchors. */
export const SELECTOR_ID = "trials";
export const VOUCHER_ID = "voucher";

export const firstVisitPage = {
  /* 02.01 The First Invitation V2.0 (src/sections/first-visit/FirstInvitation.tsx) */
  /** The H1, set small as the eyebrow (in capitals), as on the treatment
      pages. */
  h1: "Your first visit with KOMO",
  intro: {
    /** The display line beneath the H1 (a paragraph), in its two-line
        desktop composition; one line on phones. */
    title: ["Step into KOMO,", "feel the difference"],
    lead: "Your first visit to KOMO begins with understanding your scalp. Discover the right scalp treatment for your needs and when to complement your ritual with hair care.",
    action: { label: "Find my first visit trial", href: `#${SELECTOR_ID}` },
    /**
     * TEMPORARY PHOTOGRAPH. The approved one ("The Human Touch": a KOMO
     * therapist attending to a guest's scalp at the basin, the subject in
     * the right 55–60% of a 16:9 frame, warm ivory on the left) is not in
     * the project yet. Until it is, the closest supplied photograph: hands
     * in a guest's hair at the basin. To replace it: add the file under
     * public/images/, list it in scripts/media.config.mjs (profile
     * "scene"), run `pnpm media`, then set `image` and the two crops here.
     */
    image: images.basin.basin,
    /** Where the crop is centred (CSS object-position): beside the copy on
        wide screens, above it on phones and upright tablets. */
    focus: { wide: "0% 50%", tall: "37% 50%" },
  },

  /* 02.02 The Ritual Selector V2.0 */
  selector: {
    heading: "Which first visit trial fits what I want?",
  },

  /* 02.03 The Voucher Ritual V1.0 */
  voucher: {
    // From the section's brief (The Voucher Ritual V1.0), not in P002.md:
    // the eyebrow, the three journey labels and the words on the
    // illustrative voucher artwork.
    eyebrow: "From choice to experience",
    journey: ["Choose your trial", "Save your reference", "Request a visit"],
    art: {
      eyebrow: "Your first visit",
      title: "The KOMO Ritual",
      place: "KOMO Outlets",
      tag: "Voucher preview",
      note: "Illustrative only",
    },
    heading: "How does the first visit voucher work?",
    body: "Choose your preferred treatment, save your trial voucher reference and request a visit to a KOMO outlet. Our team will confirm your treatment, date and time.",
    action: "Find my voucher",
    // NOT IN P002: the preview card's labels (see the note at the top).
    card: {
      tag: "Preview only",
      eyebrow: "KOMO · First visit voucher",
      // Every outlet, not one (the owner, 9 December 2026).
      at: "KOMO Outlets",
      // Which they are, on the same line (the owner, 10 December 2026).
      // Open outlets only: the coming-soon notice is the Locations page's
      // alone (field guide; review of 19 December 2026).
      outlets: ["LANDMARK Orchard", "One Holland Village"],
      request: "Tell us when you would like to come",
    },
  },

  /* 02.04 Considered Care V2.0 */
  before: {
    // From the 02.04 V2.1 brief (not in P002.md): the section's eyebrow.
    eyebrow: "Considered Care",
    heading: "Before you choose",
    items: [
      {
        question: "What does the price on my voucher cover?",
        answer:
          "The voucher shows the first visit price of the named session. Review the offer terms before you claim it. If you have visited KOMO before, ask the team to check whether the offer applies to you.",
        link: { label: "Read the trial and booking terms", href: "/booking-terms/" },
      },
      {
        question: "Do I have to choose a home care product or package?",
        answer:
          "Come for the session you selected. If you’d like to discuss home care or future visits, we’ll explain the options and their prices. You decide what happens next.",
      },
      {
        question: "How much time should I set aside?",
        answer:
          "Allow 60 minutes for the Advanced session, 50 for Waterfall or 65 for Moisturising Cuticle Hair Care. Ask your outlet about the full appointment time when arranging your visit.",
      },
      // "Where can I use my voucher?" is gone: it named Great World City,
      // which is not open (Phase 1 field guide, 18 December 2026).
    ] as { question: string; answer: string; link?: { label: string; href: string } }[],
  },

  /* 02.05 Your Ritual Awaits: the closing, in the Final Ritual's own
     layout as on every other page (the owner, 9 December 2026: one
     request, no third trial choice). The eyebrow and heading from the
     02.05 V1.0 brief; the body is PROVISIONAL, pending approved copy. */
  closing: {
    eyebrow: "Your Ritual Awaits",
    heading: ["Already know your choice?"],
    body: [
      "Request a visit and tell us which trial you’d like. Your outlet will confirm your treatment, date and time.",
    ],
    cta: { label: "Request a visit", href: "/contact/#visit-form" },
    link: { label: "Compare the trials", href: `#${SELECTOR_ID}` },
  } satisfies FinalRitualInvitation,

  // NOT IN P002: the message when "Find my voucher" (02.03) is pressed
  // with no trial chosen.
  pick: {
    missing: "Choose a trial first.",
  },
};

/* ---------------------------------------------------------------------------
 * PHASE 1 FIELD GUIDE (KOMO_Phase_1_Implementation_Guide, 18 December 2026,
 * W03, pages 19 to 22): the English page's copy, word for word, in the
 * guide's phone order. Where the guide says "KOMO's booking system" there is
 * no booking system yet, so those lines speak of the visit request instead
 * (marked below). English only: the Chinese page keeps the P002 page above
 * until these words are translated (`firstVisitGuide` is undefined there).
 * ------------------------------------------------------------------------- */
export type GuideLink = { label: string; href: string; external?: boolean };

export type GuideCard = {
  /** The Orchard trial (src/content/orchardTrials.ts) it is: photograph. */
  id: string;
  name: string;
  /** The guest's own words, first. */
  need: string;
  body: string;
  /** "First visit", the price, and the rest of the sentence. */
  price: [string, string, string];
  link: GuideLink;
};

export type GuideNote = {
  heading: string;
  body: string[];
  link?: GuideLink;
  /** Each outlet with its photograph, name and address, in place of the
      body (the owner, 18 December 2026). */
  places?: { outlet: "orchard" | "hollandVillage"; address: string }[];
  /** A Google rating, shown as on the homepage: score, stars, count. */
  rating?: { score: number; count: string };
  /** A photograph still to come, beside the words. */
  placeholder?: string;
  /** The photograph beside the words. */
  photo?: ImageSlot;
  /** The note's button. */
  action?: GuideLink;
};

/** Orchard's WhatsApp, the one the header already opens (src/content/contact.ts). */
const WHATSAPP = ORCHARD_WHATSAPP ? `https://wa.me/${ORCHARD_WHATSAPP}` : null;
const chat = (label: string): GuideLink | undefined =>
  WHATSAPP ? { label, href: WHATSAPP, external: true } : undefined;

/** A trial's own page, from the shared Orchard trial. */
const trialPage = (id: string) => orchardTrials.find((item) => item.id === id)!.page;

const guideCopy = {
  h1: ["Your first visit to", "KOMO Singapore"],
  lead: "A head massage, a closer look at your scalp or care for dry ends? Compare three first visits from S$58.",
  action: { label: "Choose a treatment", href: `#${SELECTOR_ID}` },
  /** The guide's "Three matching treatment photos" under the opening (the
      owner, 21 December 2026: About's opening layout, the three photos
      below): each the hero of that treatment's own page. */
  photos: [
    { name: "Waterfall Head Spa", image: images.sessions.waterfall, focus: "66% 50%" },
    { name: "Advanced Scalp Care", image: images.sessions.advancedHero, focus: "56% 40%" },
    { name: "Moisturising Cuticle Hair Care", image: images.sessions.moisturisingCuticleHero, focus: "58% 45%" },
  ],

  cards: {
    heading: "Choose a treatment",
    items: [
      {
        id: "waterfall",
        name: "Waterfall Head Spa",
        need: "I’d like to unwind.",
        body: "Enjoy warm running water, steam and a head massage.",
        price: ["First visit", "S$58", "for 50 minutes."],
        link: {
          label: "View Waterfall Head Spa",
          href: trialPage("waterfall"),
        },
      },
      {
        id: "advanced",
        name: "Advanced Scalp Care",
        need: "My roots feel oily again by lunchtime.",
        body: "Choose a scalp focus with your consultant. Includes gua sha and an ampoule.",
        price: ["First visit", "S$88", "for 60 minutes."],
        link: {
          label: "View Advanced Scalp Care",
          href: trialPage("advanced"),
        },
      },
      {
        id: "moisturising-cuticle",
        name: "Moisturising Cuticle Hair Care",
        need: "My ends catch when I brush.",
        body: "Treat the lengths and ends to conditioning and warm steam.",
        price: ["First visit", "S$88", "for 65 minutes."],
        link: {
          label: "View Moisturising Cuticle Hair Care",
          href: trialPage("moisturising-cuticle"),
        },
      },
    ] as GuideCard[],
  },

  terms: {
    heading: "First visit terms",
    body: "Check who qualifies, which outlets take part and what the price covers.",
    // The booking terms page (src/content/routes.ts: in private review, so
    // the link is inert on the live site until it opens).
    link: {
      label: "Read first visit terms",
      href: "/booking-terms/",
    } as GuideLink,
  },

  /** The guide's five questions (W03, "Making your first visit a little
      easier."), in the page's existing accordion; no eyebrow (the owner,
      21 December 2026: "check with the guide"). */
  questions: {
    eyebrow: "",
    heading: "Making your first visit a little easier.",
    items: [
      {
        question: "What can I expect during my first visit to KOMO?",
        answer:
          "We begin with a conversation about your scalp, hair and everyday routine. Your consultant will explain the care suggested for you, and your therapist will guide you through your chosen treatment.",
      },
      {
        question: "What is included in my first-visit treatment?",
        answer:
          "Each first-visit option follows a different ritual. Waterfall focuses on relaxation, Advanced on scalp care, and Moisturising on the lengths and ends of your hair. You can review the treatment steps and offer terms before booking.",
      },
      {
        question: "What if my roots are oily and my ends feel dry?",
        answer:
          "Both can happen at the same time. Choose Advanced Scalp Care if your scalp is your main concern, or Moisturising Cuticle Hair Care if your ends need more attention.",
      },
      {
        question: "How much time should I allow for my first visit?",
        answer:
          "Waterfall takes 50 minutes, Advanced takes 60 minutes and Moisturising takes 65 minutes. Allow additional time for your consultation and check the full appointment duration with your outlet.",
      },
      {
        question: "How do I book my first visit?",
        answer:
          "Choose your preferred treatment, outlet and available time through KOMO’s booking system. Check your appointment confirmation before making your way to the studio.",
      },
    ] as { question: string; answer: string; link?: GuideLink }[],
  },

  /** Where, what guests say, and how to book: short notes side by side. */
  notes: [
    {
      heading: "Find KOMO in Singapore",
      body: [],
      places: [
        { outlet: "orchard", address: "501 Orchard Road, Level 3, #03-03A" },
        { outlet: "hollandVillage", address: "7 Holland Village Way, Level 3, #03-11" },
      ],
      link: { label: "See directions and opening hours", href: "/locations/" },
    },
    {
      // "KOMO Orchard" (the owner, 18 December 2026); One Holland Village
      // shows no score. The rating as on the homepage: 4.9, the stars,
      // (543 Google reviews), itself the link to the reviews.
      heading: "What guests say about KOMO Orchard",
      body: [],
      rating: { score: 4.9, count: "543 Google reviews" },
      link: {
        label: "Read LANDMARK Orchard reviews on Google",
        // The Orchard listing on Google Maps until its own reviews link is
        // supplied (src/content/reviews.ts).
        href: ORCHARD_GOOGLE_REVIEWS_URL ?? ORCHARD_MAP_URL,
        external: true,
      },
    },
    {
      heading: "How do I book?",
      // NOT THE GUIDE'S FIRST SENTENCE ("Open KOMO’s booking system."):
      // there is no booking system yet; the visit request takes its place.
      body: [
        "Send KOMO a visit request. Check the outlet and treatment before you send it. Look for confirmation of the date, time and location before travelling.",
      ],
      photo: images.firstVisitBooking,
      action: { label: "Book now", href: "/contact/#visit-form" },
    },
  ] as GuideNote[],

  closing: {
    heading: "Ready to visit KOMO?",
    // NOT THE GUIDE'S WORDS ("Choose your outlet, treatment and time in
    // KOMO’s booking system."): the visit request, until a booking system
    // exists.
    body: "Choose your outlet and treatment in a visit request, and your outlet will confirm a time with you.",
    cta: { label: "Book now", href: "/contact/#visit-form" } as GuideLink,
    still: {
      heading: "Still deciding?",
      body: "Tell us what you’d like from your visit.",
      link: chat("Chat on WhatsApp"),
    },
  },
};

/** The field guide's page, on the English site only (see above). */
export const firstVisitGuide: typeof guideCopy | undefined = guideCopy; // both languages, 20 December 2026

// The Chinese site (src/content/i18n.ts).
localise({ trials, selectorTrials, SELECTOR_ID, VOUCHER_ID, firstVisitPage, guideCopy });
