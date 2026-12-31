/**
 * The homepage's words from the Phase 1 field guide (18 December 2026,
 * W01, copy pages 13 and 14; trust pages 84 to 90), word for word, for the
 * English site. Sections that had words of their own read them from here;
 * the new sections are built from them.
 *
 * The Chinese homepage has no translation of these yet, so it keeps the
 * words it had (`phase1`): a Chinese page never shows English text.
 */
import { isZh, localise } from "@/content/i18n";
import { HEADER_CTA_HREF } from "@/content/header";
import { ORCHARD_MAP_URL } from "@/content/outlets";
import { ORCHARD_GOOGLE_REVIEWS_URL } from "@/content/reviews";

/** The guide's words, in both languages since 20 December 2026 (the
    owner: "consistency for both language pages"); `before`, the words the
    Chinese site showed until then, is kept for reference only. */
export const phase1 = <T>(english: T, _before: T): T => english;

/** The guide's new sections: shown in both languages (20 December 2026). */
export const PHASE1_HOME = true;

/** The visit request form: where the site's booking buttons go until KOMO
    has a booking system (the header's Book Now opens the same page). */
const BOOK_HREF = `${HEADER_CTA_HREF}#visit-form`;

/** The Orchard listing on Google: the verified listing once supplied
    (reviews.ts), else the outlet's Google Maps search (outlets.ts). */
const ORCHARD_REVIEWS_HREF = ORCHARD_GOOGLE_REVIEWS_URL ?? ORCHARD_MAP_URL;

/**
 * "KOMO in six markets" leads to the map of KOMO around the world on the
 * About page (trust page 85). The About page has no map section yet, so
 * the link opens the page; point it at the map's anchor once it exists.
 */
const ABOUT_MAP_HREF = "/about/";

export const home = {
  /** The opening, in the hero's places: the H1, the display line, the lead
      and the one action, to the first visit cards on this page. The
      guide's opening sentence is split between the display line and the
      lead (the price first, the line the hero was drawn for). */
  hero: {
    h1: "Professional Scalp & Hair Wellness in Singapore",
    title: "Integrative Care for Your Scalp & Hair",
    // Head office's paragraph, whole (second round, 31 December 2026).
    lead: "At KOMO, we believe beauty and confidence start at the roots. Through integration of AI Scalp & Hair Analysis, herbal science, and standardised experience, we nurture the scalp to restore balance and bring out your personal glow. More than a treatment, it’s a moment of wellness that stays with you beyond the SPA.",
    primary: { label: "Explore first visit treatments", href: "#orchard-trials" },
    /** Beside the button (the owner's content check, 24 December 2026). */
    price: "First visits from S$58",
  },

  /** Beside the first visit cards, before their heading: the Orchard
      listing (snapshot 18 December 2026; refresh before publishing) and
      the short link to KOMO around the world. */
  proof: [
    {
      heading: "LANDMARK Orchard",
      /* Its address after the title, then the rating (the owner,
         18 December 2026). */
      text: "501 Orchard Road, #03-03A, Singapore 238880",
      /* The rating is the link (owner, 18 Dec 2026): the score, the Google
         stars the review cards use, then the count. */
      rating: { score: 4.9, count: "544 Google reviews" },
      link: { label: "Read Orchard reviews", href: ORCHARD_REVIEWS_HREF, external: true },
    },
    {
      heading: "KOMO around the world",
      text: null,
      link: { label: "Discover our story", href: ABOUT_MAP_HREF, external: false },
    },
  ],

  /** "Choose your first visit": the three offer cards (orchardTrials.ts
      keeps the records; these are the homepage's words for them). */
  firstVisits: {
    heading: "What would you like from your first visit?",
    intro: "A little time to unwind, a closer look at your scalp or some attention to dry ends. Choose where you’d like to begin.",
    cards: {
      waterfall: {
        nameLines: isZh ? ["香薰瀑布", "放松"] : ["Aromatic Waterfall", "Relaxing Scalp SPA"],
        description: "Close your eyes as warm water flows over your scalp. Gentle steam follows, then a slow head massage once your hair is dry.",
        action: "View Aromatic Waterfall Relaxing Scalp SPA",
      },
      advanced: {
        nameLines: [isZh ? "进阶" : "Advanced", "Scalp Care"],
        description:
          "Tell us how your scalp feels between washes. We’ll choose an essence with you, then follow your head massage with gua sha and an ampoule.",
        action: "View Advanced Scalp Care",
      },
      "moisturising-cuticle": {
        nameLines: ["Moisturising Cuticle", isZh ? "养发" : "Hair Care"],
        description:
          "If your brush catches at the ends, we’ll work a moisturising treatment through your lengths and follow with warm steam.",
        action: "View Moisturising Cuticle Hair Care",
      },
    } as Record<string, { nameLines: [string, string]; description: string; action: string }>,
    /** Under the cards. The terms page is a private draft: the link helpers
        grey it out in builds until it is published. */
    terms: {
      heading: "First visit terms",
      text: "New to KOMO Singapore? Choose one first-visit offer. Your consultation and AI Scalp & Hair Analysis are included. Appointments are subject to availability.",
      link: { label: "View first visit terms", href: "/booking-terms/" },
    },
  },

  /** "What have you noticed lately?": the concern section's heading, and
      the guide's three questions on the tabs they match (concernDiscovery.ts). */
  noticed: {
    heading: "What have you noticed lately?",
    oilBalance: {
      heading: "Roots feel heavy soon after washing?",
      care: "Explore oily scalp care",
    },
    dryLengths: { heading: "Hair feeling rough after colouring?", care: "Explore hair care" },
    relaxation: { heading: "Prefer a quiet hour at the basin?", care: "Compare head spas" },
  },

  closerLook: {
    heading: "A closer look at your scalp",
    body: "With AI Scalp & Hair Analysis, you and your specialist can see the skin around your roots, even at the back of your head. What you see together helps guide your choice of care. This image is for reference only.",
  },

  appointment: {
    heading: "Make yourself comfortable.",
    body: "A little warmer, a little lighter, or perhaps a quiet moment to yourself. Tell your specialist how you like the water, the massage and the pace of your visit.",
  },

  /** The Google reviews. Amanda Yong's review is the first card; her line
      is not a link until the exact review's own link is matched (trust
      page 89). */
  reviews: {
    heading: "What guests say",
    intro: "Curious about Advanced Scalp Care? Read Amanda Yong’s review on Google.",
    /** The family testimonial waits for its separate privacy review
        (trust page 89). */
    held: ["google-tara-xu"],
  },

  products: {
    heading: "What’s in the bottle?",
    intro:
      "From the shampoo at the basin to the essence applied along your parting, get to know the products we use at KOMO and the ingredients behind them.",
    link: { label: "Explore products and ingredients", href: "/products-and-ingredients/" },
  },

  /** The two homepage features (trust page 86); the full list is About's. */
  press: {
    heading: "KOMO in the press",
    /** The guide's sentence in its two parts (the owner, 18 December
        2026): each publication, what to read there, and its article
        (press.ts). */
    /** "Read about" on its own line, the treatment's name beneath (the
        owner, 21 December 2026); each a link to the article (press.ts). */
    readAbout: "",
    features: [
      { publication: "Harper’s BAZAAR Singapore", title: "Aromatic Waterfall Relaxing Scalp SPA" },
      { publication: "Vogue Singapore", title: "Advanced Scalp Care" },
      { publication: "GRAZIA Singapore", title: "Hair Fortifying Treatment" },
      { publication: "The Singapore Women’s Weekly", title: "Meridian Hydro Restoring Scalp SPA" },
    ],
  },

  outlets: {
    heading: "Find your KOMO.",
    /** One sentence under the heading (the owner's content check, 24 December 2026). */
    intro: "Visit us at LANDMARK Orchard or One Holland Village for scalp care, hair treatments and head spa rituals in Singapore.",
    /** Under each outlet's name, so the names are not said twice (the
        owner, 18 December 2026). */
    addresses: {
      orchard: "501 Orchard Road, Level 3, #03-03A",
      hollandVillage: "7 Holland Village Way, Level 3, #03-11",
    },
    link: { label: "View locations and opening hours", href: "/locations/" },
  },

  /** Short questions, after the outlets. */
  questions: [
    {
      question: "How much time should I allow?",
      answer:
        "The time shown is for your treatment. Allow extra time for your consultation. If you have plans afterwards, tell us when you need to leave.",
    },
    {
      question: "Which visit includes flowing water?",
      answer: "Choose Waterfall for warm running water, steam and a head massage.",
    },
    {
      question: "Can I check a product first?",
      answer: "Yes. Tell us the name or ingredient you want to check before your visit.",
    },
  ],

  /** The close. KOMO has no booking system yet: the guide's "in KOMO’s
      booking system" is said as the visit request the form makes. */
  ready: {
    heading: ["Let everything else wait a little."],
    body: ["Whether it’s a question about your scalp or a little time to yourself, we’d love to welcome you to KOMO."],
    cta: { label: "Request a visit", href: BOOK_HREF },
    link: { label: "View locations", href: "/locations/" },
  },

  /** After the close, on its ground (trust page 88). */
  follow: {
    heading: "Follow KOMO Singapore",
  },
};

// The Chinese site (src/content/i18n.ts): the guide's words, in both
// languages since 20 December 2026.
localise({ home });
void isZh;
