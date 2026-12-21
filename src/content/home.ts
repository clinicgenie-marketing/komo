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
    h1: "Scalp treatments and head spa in Singapore",
    title: "First visits from S$58",
    lead: "Your scalp deserves as much attention as your hair. At KOMO Wellness, you can start with a scalp cleanse, a slow head massage or care for dry ends.",
    primary: { label: "Compare first visits", href: "#orchard-trials" },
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
      heading: "KOMO in six markets",
      text: null,
      link: { label: "Explore KOMO around the world", href: ABOUT_MAP_HREF, external: false },
    },
  ],

  /** "Choose your first visit": the three offer cards (orchardTrials.ts
      keeps the records; these are the homepage's words for them). */
  firstVisits: {
    heading: "Choose your first visit",
    intro: "Start with the part of the visit you’re looking forward to most.",
    cards: {
      waterfall: {
        nameLines: ["Waterfall", "Head Spa"],
        description: "I’d like to unwind. Enjoy warm running water, steam and a head massage.",
        action: "View Waterfall Head Spa",
      },
      advanced: {
        nameLines: ["Advanced", "Scalp Care"],
        description:
          "My roots feel oily again by lunchtime. Choose a scalp focus with your consultant. Includes gua sha and an ampoule.",
        action: "View Advanced Scalp Care",
      },
      "moisturising-cuticle": {
        nameLines: ["Moisturising Cuticle", "Hair Care"],
        description:
          "My ends catch when I brush. Treat the lengths and ends to conditioning and warm steam.",
        action: "View Moisturising Cuticle Hair Care",
      },
    } as Record<string, { nameLines: [string, string]; description: string; action: string }>,
    /** Under the cards. The terms page is a private draft: the link helpers
        grey it out in builds until it is published. */
    terms: {
      heading: "First visit terms",
      text: "Check who qualifies, which outlets take part and what the price covers.",
      link: { label: "Read first visit terms", href: "/booking-terms/" },
    },
  },

  /** "What have you noticed lately?": the concern section's heading, and
      the guide's three questions on the tabs they match (concernDiscovery.ts). */
  noticed: {
    heading: "What have you noticed lately?",
    oilBalance: {
      heading: "Roots feel heavy soon after washing?",
      care: "Compare scalp treatments",
    },
    dryLengths: { heading: "Ends feel rough after colouring?", care: "Explore hair care" },
    relaxation: { heading: "Prefer a quiet hour at the basin?", care: "Compare head spas" },
  },

  closerLook: {
    heading: "A closer look at your scalp",
    body: "With AI assisted imaging, you can see a magnified view of your scalp alongside your consultant. Tell us how your roots feel between washes. Imaging supports that conversation and does not provide a medical diagnosis.",
  },

  appointment: {
    heading: "At your appointment",
    body: "Start with what you’ve noticed and how much time you have. Your consultant can explain the options and products. At the basin, tell your therapist how warm you like the water and how much pressure feels comfortable.",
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
      "See which botanical ingredients appear on our Scalp Oil Balancing Essence label and where the essence is applied.",
    link: { label: "Explore products", href: "/products-and-ingredients/" },
  },

  /** The two homepage features (trust page 86); the full list is About's. */
  press: {
    heading: "KOMO in the press",
    /** The guide's sentence in its two parts (the owner, 18 December
        2026): each publication, what to read there, and its article
        (press.ts). */
    features: [
      { publication: "Harper’s BAZAAR Singapore", text: "Read about Waterfall Head Spa" },
      { publication: "Vogue Singapore", text: "Read about Advanced Scalp Care" },
      // All four treatments' features (the owner, 21 December 2026), as
      // on the treatment pages: these two are placeholders until KOMO
      // supplies the articles.
      { publication: "Publication to come", text: "Press feature about Signature Scalp Care to come", placeholder: true },
      { publication: "Publication to come", text: "Press feature about Moisturising Cuticle Hair Care to come", placeholder: true },
    ] as { publication: string; text: string; placeholder?: true }[],
  },

  outlets: {
    heading: "Find KOMO in Singapore",
    /** Under each outlet's name, so the names are not said twice (the
        owner, 18 December 2026). */
    addresses: {
      orchard: "501 Orchard Road, Level 3, #03-03A",
      hollandVillage: "7 Holland Village Way, Level 3, #03-11",
    },
    link: { label: "See directions and opening hours", href: "/locations/" },
  },

  /** Short questions, after the outlets. */
  questions: [
    {
      question: "How much time should I allow?",
      answer:
        "The minutes shown cover the treatment. If you have somewhere to be afterwards, check the full appointment length with your outlet before booking.",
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
    heading: ["Ready to visit KOMO?"],
    body: ["Choose your outlet and treatment, and request a visit."],
    cta: { label: "Book now", href: BOOK_HREF },
  },

  /** After the close, on its ground (trust page 88). */
  follow: {
    heading: "Follow KOMO Singapore",
    lead: "See the Waterfall Head Spa in motion.",
    /** The profiles as the guide names them; the icons beneath are the
        links (SocialLinks, social.ts). */
    accounts:
      "Instagram @komowellnesssg, Facebook komowellness.sg, TikTok @komowellness.sg and Xiaohongshu.",
  },
};

// The Chinese site (src/content/i18n.ts): the guide's words, in both
// languages since 20 December 2026.
localise({ home });
void isZh;
