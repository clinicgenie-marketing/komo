/**
 * /about/ (P002): About KOMO Wellness.
 *
 * COPY: About Page Content V2.0 (KOMO_ABOUT_PAGE_CONTENT_V2.md, 15 December
 * 2026), a revision of the About page brief of 11 December 2026
 * (KOMO-About-Page.md). Sentences kept from that brief are word for word
 * and marked below. Change the copy here only with an approved change to
 * the V2.0 document.
 *
 * FACTS and where each comes from:
 *   - The two open outlets and their names: src/content/outlets.ts.
 *   - The philosophy of scalp wellness and the approach (AI analysis,
 *     herbal science, a standardised experience): the KOMO Brand
 *     Introduction, April 2026, pp. 2, 3 and 6.
 *   - The four pillars' names: the same document, p. 3. It names them and
 *     does not define them: their one-line descriptions are V2.0's
 *     proposed wording, awaiting KOMO's approval.
 *   - The first visit trials: src/content/orchardTrials.ts.
 *
 * KEPT OUT of this page until KOMO confirms them: the founding year and
 * origin, the international outlet network, patent and clinical
 * certificate counts, awards and hair-loss prevention claims, consultant
 * names and credentials. A research heritage note needs confirmed
 * attribution to KOMO Singapore before it is written.
 *
 * PHOTOGRAPHS: approved KOMO photography the site already uses
 * (src/content/images.ts). Each crop is set for this page here; the files
 * are not changed. Two gaps, simplified around what exists:
 *   - At the basin: no approved photograph shows a therapist's hands in
 *     the flowing water. The Waterfall photograph (water and hair) stands
 *     there. `images.sessions.moisturisingCuticle` shows hands and hair
 *     at the basin, without the water falling.
 *   - Scalp imaging: no magnified scalp image of its own. The view on
 *     the screen at the consultation desk stands there, a closer crop
 *     of the scanning photograph.
 */
import { FOOTER_TAGLINE } from "@/content/footer";
import { images, type ImageSlot } from "@/content/images";
import { orchardTrials } from "@/content/orchardTrials";
import { ui } from "@/content/ui";
import { localise, isZh } from "@/content/i18n";
import type { FinalRitualInvitation } from "@/sections/FinalRitual";

/** A photograph and its crop on this page. */
export type AboutPhoto = {
  image: ImageSlot;
  /** Where the crop is centred (CSS object-position). */
  focus?: string;
  /** The crop's centre on phones and upright tablets. */
  mobileFocus?: string;
  /** Drawn this many times larger about `focus`, to crop closer. */
  zoom?: number;
};

export type AboutLink = { label: string; href: string };

/** A numbered step: its title and one or more paragraphs. */
export type AboutStep = { title: string; paragraphs: string[] };

/** A paragraph: plain words, or words with links set in them. */
export type AboutText = string | (string | AboutLink)[];

/** One of the four pillars of the philosophy section. */
export type AboutPillar = {
  id: string;
  name: string;
  /** One sentence on what the pillar means at KOMO (V2.0's proposed
      wording: not an official KOMO definition, and not a claim of
      benefit). */
  description: string;
  /** Its portrait, drawn as a circle. `null` until the approved portrait
      is in the project: a plain tonal circle stands in its place. */
  photo: AboutPhoto | null;
};

export const aboutPage = {
  hero: {
    // The page's one H1, set as the eyebrow (shown in capitals by the
    // eyebrow style). Hero copy from the owner, 16 December 2026.
    h1: "About KOMO Wellness Singapore",
    // The large line beneath it: a paragraph, not a second H1. Its two
    // lines, as the owner set them (17 December 2026: "For" dropped, two
    // lines).
    headline: [
      "Refinement in every detail",
      "Personalization for every scalp",
      "Confidence in every moment",
    ],
    // One paragraph (the owner, 17 December 2026: the second sentence
    // moved up to follow the first), in the owner's three lines: "head spa"
    // begins the second, "the gentle rhythm of massage." is the third.
    // Wide screens keep these lines; narrower ones let it flow.
    lead: [
      "At KOMO, we believe beauty and confidence start at the roots. Through integration of AI Scalp & Hair Analysis, herbal science, and standardized experience, we nurture the scalp to restore balance and bring out your personal glow. More than a treatment, it’s a moment of wellness that stays with you beyond the SPA.",
    ],
    // The consultant beside a guest as she writes. Wide screens show the
    // whole width as a panorama (2.4:1; a little is cropped above and
    // below, the faces kept); phones a 4:3 crop that holds both faces and
    // the tablet between them.
    photo: {
      // The owner's photograph of 21 December 2026: a therapist drying a
      // guest's hair before the round mirror.
      image: images.aboutHero,
      focus: "50% 34%",
      mobileFocus: "55% 40%",
    } as AboutPhoto,
  },

  /**
   * Our story (V2.0, 02.02), between the hero and the philosophy: the
   * words beside a photograph of an open outlet. The owner's copy of
   * 16 December 2026 replaces the earlier four paragraphs (and with them
   * the links to the two outlets' pages).
   */
  story: {
    // Copy from the owner, 16 December 2026.
    eyebrow: "About KOMO",
    heading: "Integrative Care for Your Scalp & Hair",
    /** Head office's unified wording (24 December 2026). */
    points: [
      {
        title: "Mission",
        text: "KOMO redefines scalp care beyond traditional wash or massage. We bring together science, herbal expertise, and AI technology to create a new standard of scalp wellness.",
      },
      {
        title: "Proposition",
        text: "More than visible results, KOMO delivers professional trust, empowering customers to feel both healthy and confident.",
      },
      {
        title: "Vision",
        text: "To become a global leading scalp and hair wellness brand, setting the benchmark through standardized SOPs and building an entrusted national brand in scalp care.",
      },
    ],
    paragraphs: [
    ] as AboutText[],
    // The Organic Narrative (About Us V3.0, 02.02): one photograph.
    // The waiting lounge at One Holland Village, an open outlet: the KOMO
    // name on the wall, the armchairs and the lit oak shelves. The
    // photograph is 1.41:1; the page shows a 4:5 crop in a tall arch that
    // keeps the name clear of the arch's shoulder and the armchairs
    // beneath it.
    photo: {
      image: images.outlets.hollandVillageGallery[2],
      focus: "74% 50%",
    } as AboutPhoto,
  },

  philosophy: {
    eyebrow: "KOMO Philosophy",
    heading: "A balanced rhythm of life begins from the scalp",
    // Head office's unified wording (24 December 2026): no paragraph.
    paragraphs: [] as string[],
    /**
     * The four pillars, in this order (The Living Circle V1.0: Health
     * upper left, Joy upper right, Beauty lower left, Vitality lower
     * right): Health (a woman of East Asian and European heritage,
     * freckles, loosely tied auburn hair), Joy (a blonde woman, laughing,
     * cream knitwear), Beauty (a brunette woman, long loose waves,
     * champagne blouse) and Vitality (a Korean man, dark textured hair,
     * cream knitwear).
     *
     * The portraits are the owner's (11 December 2026): one frame of each
     * person's studio sheet (src/content/images.ts, `images.about`). With
     * `photo: null` a pillar shows a plain tonal circle instead.
     */
    pillars: [
      {
        id: "health",
        name: "Health",
        description:
          "",
        photo: { image: images.about.pillarHealth },
      },
      {
        id: "joy",
        name: "Joy",
        description:
          "",
        photo: { image: images.about.pillarJoy },
      },
      {
        id: "beauty",
        name: "Beauty",
        description:
          "",
        photo: { image: images.about.pillarBeauty },
      },
      {
        id: "vitality",
        name: "Vitality",
        description:
          "",
        photo: { image: images.about.pillarVitality },
      },
    ] as AboutPillar[],
    // The closing line "Where Science Meets Refinement" was removed here
    // (the owner, 17 December 2026); the footer keeps it.
  },

  /**
   * The KOMO approach (copy from the owner, 16 December 2026), in the
   * place of At the basin: the eyebrow and heading, three numbered steps
   * (each a title and one or two paragraphs), the note that scalp imaging
   * is not a medical diagnosis, then the link, beside the basin
   * photograph (About.tsx, Basin).
   */
  basin: {
    eyebrow: "",
    heading: "Why KOMO",
    steps: [
      {
        title: "20 Years of Expertise",
        paragraphs: [
          "After 20 years, our R&D holds 50 invention patents, 42 licensed and 10 software copyrights for hair-loss prevention.",
        ],
      },
      {
        title: "Climate-Friendly Care",
        paragraphs: [
          "Formulated to hydrate, control oil, and soothe hair and scalp, ideal for Singapore’s humid weather.",
        ],
      },
      {
        title: "Stress Relief & Relaxation",
        paragraphs: [
          "Our SPA-inspired treatments help relax the mind and relieve tension from busy lifestyles.",
        ],
      },
      {
        title: "Natural & Safe Ingredients",
        paragraphs: [
          "Using 50+ herbal extracts sourced globally, our products provide gentle, health-conscious care.",
        ],
      },
    ] as AboutStep[],
    note: "AI Scalp & Hair Analysis guides cosmetic care. It cannot diagnose a medical condition.",
    link: { label: "Explore our treatments", href: "/treatments/" } as AboutLink,
    // The Intimate Ritual (V1.0, About Us V3.0, 02.04): the therapist's
    // hands in a guest's lathered hair at the basin. The photograph is a
    // wide one (2.19:1); the shape shows a 7:8 crop of its middle that
    // keeps the guest's face and hair, the basin, and the therapist with
    // both hands. The guest's shoulders and the trolley of bottles are
    // outside it.
    photo: { image: images.journey.cleansing, focus: "61.4% 50%" } as AboutPhoto,
  },

  /**
   * At the basin (copy from the owner, 16 December 2026), in the place of
   * Understanding scalp images: the eyebrow and heading centred, the
   * three-photograph composition of The Science of Care, now of the
   * Waterfall head spa and the basin, then the words and a link to the
   * Waterfall page (About.tsx, ScalpImaging).
   */
  imaging: {
    eyebrow: "At the basin",
    heading: "Care in every small detail.",
    paragraphs: [
      "The water a little warmer. A lighter touch at your temples. Small details can make all the difference when you settle back at the basin.",
      "During Aromatic Waterfall Relaxing Scalp SPA, a gentle stream flows over your scalp, followed by warm steam.",
      "Once your hair is dry, there’s still a slow head massage to enjoy.",
    ],
    link: {
      label: "Explore Aromatic Waterfall Relaxing Scalp SPA",
      href: "/treatments/head-spa/waterfall/",
    } as AboutLink,
    // Approved photographs the site already uses, each with this page's
    // crop. The files are not changed.
    photos: {
      // The large photograph: warm water falling from the waterfall head
      // onto a guest's curls at the basin (the Waterfall page's hero),
      // cropped to a tall arch about her face and the falling water.
      main: { image: images.sessions.waterfall, focus: "64% 50%" } as AboutPhoto,
      // Upper right (the owner, 24 December 2026): the waterfall massage,
      // the water head over her curls and the therapist's white device.
      observation: {
        image: images.steps.waterfall.waterfall,
        focus: "58% 40%",
      } as AboutPhoto,
      // The massage that follows: a therapist at the guest's hairline.
      process: { image: images.basin.massage, focus: "50% 50%" } as AboutPhoto,
    },
  },

  /**
   * Visit us (copy from the owner, 16 December 2026): the eyebrow and
   * heading above the homepage's "Find your KOMO" showcase (with one
   * photograph for each outlet: src/sections/Outlets.tsx,
   * src/content/outlets.ts); beneath it a short line, one sentence and
   * two actions: the visit request form and WhatsApp (Orchard's number,
   * src/content/contact.ts).
   */
  meet: {
    eyebrow: "Visit us",
    heading: "Find your KOMO in Singapore.",
    lead: "A little time for yourself.",
    welcome: "Unsure which treatment to choose? We’re happy to help.",
    primary: { label: "Request a visit", href: "/contact/" } as AboutLink,
    whatsapp: {
      label: "Chat with us on WhatsApp",
      message: "Hello KOMO, I’d like some help choosing a treatment.",
    },
  },

  /** Our team, in "What brings you to KOMO?"'s place (the owner, 21
      December 2026): the team photograph from edge to edge, its words
      laid over its lower left. */
  team: {
    eyebrow: "Our team",
    heading: "The people behind your care.",
    line: "Your specialist looks at your scalp with you and helps you choose a treatment. At the basin, your specialist checks the warmth of the water and adjusts the pressure of the massage to your liking.",
    photo: {
      image: images.aboutTeam,
      focus: "50% 30%",
      mobileFocus: "50% 38%",
    } as AboutPhoto,
  },

  /**
   * Your first visit: the Shared Ritual Selector (About Us V3.0, 02.08).
   * This page's own eyebrow, heading and paragraph, then the three first
   * visit trials as the site's trial collection shows them
   * (src/components/TrialCollection.tsx).
   *
   * The trials are the trial set itself (src/content/orchardTrials.ts):
   * names, descriptions, prices, lengths, photographs and each trial's
   * own action. Nothing about a trial is written here.
   */
  firstVisit: {
    // Copy from the owner, 16 December 2026.
    eyebrow: "Your first visit",
    heading: "What brings you to KOMO?",
    paragraphs: [
      "Start with how you feel today. Your specialist can explain the treatment and price before you decide.",
    ],
    link: { label: "Explore your first visit", href: "/first-visit/" } as AboutLink,
    trials: orchardTrials,
    /** This page's own words on each trial card, by the trial's id: the
        feeling it answers (above the name), its line and its action. The
        name, prices, length and photograph stay the trial set's
        (src/content/orchardTrials.ts), as on every other page. */
    cards: {
      waterfall: {
        feeling: "I would like to unwind.",
        description: "Warm water, aromatic oils and a gentle scalp massage.",
        action: "Choose Waterfall",
      },
      advanced: {
        feeling: "My scalp needs attention.",
        description: "For concerns such as oily roots and scalp buildup.",
        action: "Choose Scalp Care",
      },
      "moisturising-cuticle": {
        feeling: "My hair feels dry and frizzy.",
        description: "Conditioning for dry lengths and rough ends.",
        action: "Choose Hair Care",
      },
    } as Record<string, { feeling: string; description: string; action: string }>,
  },

  /**
   * The Final Ritual on this page (About Us V3.0, 02.09, About Page
   * Edition V1.1): the shared closing invitation
   * (src/sections/FinalRitual.tsx) with this page's own headline, approved
   * 15 December 2026. Only the headline is this page's: the eyebrow,
   * supporting lines, action and microcopy are read from the shared
   * invitation (src/content/ui.ts, `ritual`), so they stay as every other
   * page shows them. A supporting description of this page's own awaits
   * approval and is not set here.
   */
  closing: {
    eyebrow: ui.ritual.eyebrow,
    heading: ["Care that begins with you."],
    body: [
      "Perhaps there’s a change you’d like us to look at together.",
      "Or you’d simply like to close your eyes and listen to the water.",
    ],
    cta: { label: ui.ritual.cta, href: "/contact/#visit-form" },
    micro: "First time here? We’ll help you choose where to begin.",
  } satisfies FinalRitualInvitation,
};

// The Chinese site (src/content/i18n.ts).
localise({ aboutPage });
