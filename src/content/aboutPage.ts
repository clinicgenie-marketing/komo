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
    // The large line beneath it: a paragraph, not a second H1.
    headline: "For your scalp, your hair and a little time to yourself.",
    paragraphs: [
      "Founded in Singapore, KOMO Wellness specialises in scalp treatments, hair care and head spa experiences.",
      "We bring together AI scalp imaging, botanical ingredients and the gentle rhythm of massage.",
    ],
    // The consultant beside a guest as she writes. Wide screens show the
    // whole width as a panorama (2.4:1; a little is cropped above and
    // below, the faces kept); phones a 4:3 crop that holds both faces and
    // the tablet between them.
    photo: {
      image: images.journey.discussion,
      focus: "50% 38%",
      mobileFocus: "66% 50%",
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
    eyebrow: "Our story",
    heading: "It starts with understanding you.",
    paragraphs: [
      "You might know exactly when your roots start to feel oily. Or you might simply love the feeling of a good head massage.",
      "Both are good reasons to visit KOMO.",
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
    eyebrow: "Our philosophy",
    heading: "Care in Harmony",
    paragraphs: [
      // Copy from the owner, 16 December 2026 (with the pillars' lines).
      "Our philosophy brings together four things we believe belong in everyday life.",
    ],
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
          "Understanding your scalp and what it needs.",
        photo: { image: images.about.pillarHealth },
      },
      {
        id: "joy",
        name: "Joy",
        description:
          "Finding a little time for yourself.",
        photo: { image: images.about.pillarJoy },
      },
      {
        id: "beauty",
        name: "Beauty",
        description:
          "Feeling comfortable and confident in your own hair.",
        photo: { image: images.about.pillarBeauty },
      },
      {
        id: "vitality",
        name: "Vitality",
        description:
          "Making scalp wellness part of your everyday routine.",
        photo: { image: images.about.pillarVitality },
      },
    ] as AboutPillar[],
    /** The original KOMO philosophy line, word for word. */
    tagline: "Where Science Meets Refinement",
  },

  /**
   * The KOMO approach (copy from the owner, 16 December 2026), in the
   * place of At the basin: the eyebrow and heading, three numbered steps
   * (each a title and one or two paragraphs), the note that scalp imaging
   * is not a medical diagnosis, then the link, beside the basin
   * photograph (About.tsx, Basin).
   */
  basin: {
    eyebrow: "The KOMO approach",
    heading: "A closer look. A more personal experience.",
    steps: [
      {
        title: "See your scalp",
        paragraphs: [
          "AI assisted scalp imaging gives you a magnified view of your scalp.",
          "Together with your consultant, you can explore visible signs of oiliness and buildup alongside your daily hair care routine.",
        ],
      },
      {
        title: "Discover our botanicals",
        paragraphs: [
          "KOMO develops its own botanical formulations, from cleansing shampoos to scalp essences, with different scalp and hair needs in mind.",
        ],
      },
      {
        title: "Make it personal",
        paragraphs: [
          "Oily roots and dry ends can need different things. Your consultant helps you choose the products and treatments that make sense for you.",
        ],
      },
    ] as AboutStep[],
    note: "Scalp imaging supports your consultation and does not provide a medical diagnosis.",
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
   * Scalp imaging, The Science of Care (V1.0, About Us V3.0, 02.05): the
   * approved About page words (eyebrow, heading and both paragraphs, in
   * full) with three photographs. The second paragraph holds the
   * statement that the observations are not a medical diagnosis.
   */
  imaging: {
    eyebrow: "A considered look",
    heading: "Understanding scalp images",
    paragraphs: [
      "Some details of the scalp are difficult to see on your own. Scalp imaging offers a closer visual look, helping you and your consultant discuss visible characteristics of your scalp alongside your concerns and everyday hair care habits.",
      "These observations form part of the consultation and help guide a conversation about suitable care options. They are not a medical diagnosis, but a way to make your scalp and hair care experience more informed and personal.",
    ],
    // V2.0's "Learn about scalp imaging" link is left out: there is no
    // Scalp Imaging page yet (src/content/launch.ts). Add it here, and to
    // About.tsx, when that page is public.
    // The Science of Care: approved photographs the site already uses,
    // each with this page's crop. The files are not changed.
    photos: {
      // The large photograph: the consultant holds the scalp camera to a
      // guest's hair at the consultation desk, the close view on the
      // screen beside them. The photograph is 2.19:1; the 4:3 crop keeps
      // the consultant, the guest and the screen.
      main: { image: images.journey.scanning, focus: "70% 50%" } as AboutPhoto,
      // What is seen: the screen at the consultation desk, with its
      // magnified view of hair and scalp. The same photograph, drawn
      // 2.3 times as close around the screen (some 770px of its 2400px),
      // below the lit chart on the wall. There is no separate approved
      // magnified scalp image.
      observation: {
        image: { ...images.journey.scanning, alt: images.about.lensMonitor.alt },
        focus: "87.5% 71.4%",
        zoom: 2.3,
      } as AboutPhoto,
      // Looking together: the consultant shows the guest a magnified
      // scalp image on a tablet (this section's former main photograph).
      process: { image: images.journey.imaging, focus: "60% 50%" } as AboutPhoto,
    },
  },

  /**
   * Our people, The Human Connection (V1.0, About Us V3.0, 02.06). HELD:
   * not on the public site. `held: true` keeps the section out of every
   * public build; the development server and the reviewer export show it,
   * labelled, for review (About.tsx, People).
   *
   * It waits on one thing KOMO has not supplied: an approved photograph
   * of its actual team (a small group, in a KOMO outlet, wide enough for
   * a frame of about 2.4:1, with a 4:3 crop for phones). No photograph in
   * the project shows the team, and none is to be generated or borrowed.
   * When it is in: add it to src/content/images.ts, set `photo` here with
   * its crops and an alt text that describes what it shows (no names or
   * credentials unless KOMO approves them), and set `held` to false.
   *
   * The Google reviews that stood here in V2.0 are removed from this page
   * (approved with V3.0); the homepage's are untouched
   * (src/content/reviews.ts). A "Meet our team" link waits on an Our Team
   * page (none is built).
   */
  people: {
    // Public (the owner, 16 December 2026), with the team photograph.
    held: false,
    eyebrow: "Our people",
    heading: "The people behind your care.",
    paragraphs: [
      "A visit to KOMO begins with a conversation. Our consultants take time to hear your concerns, discuss what they observe and explain the care options available to you.",
      "From your initial consultation to the experience at the basin, the focus is on making the process clear and giving you space to ask questions and share what matters to you.",
    ],
    // The team photograph (supplied 16 December 2026). The wide frame
    // (about 2.4:1) keeps the upper part of the 3:2 photograph, so every
    // face and the hands' heart shapes stay in; phones (4:3) see nearly
    // all of it.
    photo: {
      image: images.about.team,
      focus: "50% 22%",
      mobileFocus: "50% 30%",
    } as AboutPhoto | null,
  },

  meet: {
    eyebrow: "Meet KOMO in person",
    heading: "Experience KOMO in Singapore.",
    // Above the outlets (the homepage's "Find your KOMO" showcase, with
    // one photograph for each outlet: src/sections/Outlets.tsx,
    // src/content/outlets.ts). Its
    // second sentence is the 11 December brief's, word for word: the two
    // open outlets by name.
    intro:
      "Discover KOMO’s scalp and hair care spaces in Singapore. Find us at LANDMARK Orchard or One Holland Village.",
    // Beneath the showcase, before the two links. The last line carries
    // the page's contact link, to the visit request form.
    welcome: [
      "Whether you are exploring care for a specific concern or simply making time for yourself, your first visit is an opportunity to become familiar with our approach. Our team can talk you through the available treatments and help you understand what to expect before your visit.",
      [
        "If you would like to speak with us before visiting, ",
        { label: "contact KOMO", href: "/contact/" },
        ".",
      ],
    ] as AboutText[],
    primary: { label: "Find your KOMO", href: "/locations/" } as AboutLink,
    secondary: { label: "Your first visit", href: "/first-visit/" } as AboutLink,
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
    eyebrow: "Your first visit",
    heading: "A considered beginning to scalp and hair care.",
    paragraphs: [
      "Your first visit is a chance to explore KOMO’s approach, discuss your concerns and discover the care options available to you. Find out what to expect and explore the introductory treatments before choosing your next step.",
    ],
    link: { label: "Discover your first visit", href: "/first-visit/" } as AboutLink,
    trials: orchardTrials,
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
    body: ui.ritual.body,
    cta: { label: ui.ritual.cta, href: "/contact/#visit-form" },
    micro: ui.ritual.micro,
  } satisfies FinalRitualInvitation,
};
