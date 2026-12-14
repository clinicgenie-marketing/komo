/**
 * /about/ (P002): About KOMO Wellness.
 *
 * COPY: the About page brief of 11 December 2026 (KOMO-About-Page.md),
 * word for word: eyebrows, headings, paragraphs and link labels. It
 * replaces the provisional P002 r1.1 copy ("Care in Harmony, at KOMO").
 * Change it here only with an approved change to that brief.
 *
 * Kept out of this page (the brief): patent counts, awards and hair-loss
 * prevention claims. A research heritage note needs confirmed attribution
 * to KOMO Singapore before it is written.
 *
 * PHOTOGRAPHS: approved KOMO photography the site already uses
 * (src/content/images.ts). Each crop is set for this page here; the files
 * are not changed. Two gaps, simplified around what exists:
 *   - At the basin: no approved photograph shows a therapist's hands in
 *     the flowing water. The Waterfall photograph (water and hair) stands
 *     there. `images.sessions.moisturisingCuticle` shows hands and hair
 *     at the basin, without the water falling.
 *   - Scalp imaging: no close photograph of the scalp camera or of a
 *     screen made for this page. The two details are crops of the
 *     analysis workstation and of the Orchard consultation room.
 */
import { images, type ImageSlot } from "@/content/images";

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

/** One of the circular details of the scalp imaging section. */
export type AboutDetail = { id: string; image: ImageSlot };

/** One of the four pillars of the philosophy section. */
export type AboutPillar = {
  id: string;
  name: string;
  /** Its portrait, drawn as a circle. `null` until the approved portrait
      is in the project: a plain tonal circle stands in its place. */
  photo: AboutPhoto | null;
};

export const aboutPage = {
  hero: {
    eyebrow: "About KOMO Wellness",
    h1: "Scalp and hair care with a personal touch",
    paragraphs: [
      "At KOMO Wellness in Singapore, we bring scalp care, hair care and head spa rituals together. Each visit begins with a conversation about what you’ve noticed, how you care for your hair at home and what would feel good today.",
      "Sometimes, that’s a closer look at your scalp. Sometimes, it’s a quiet hour at the basin.",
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

  philosophy: {
    eyebrow: "Our philosophy",
    heading: "You know your hair in ways we can’t see",
    paragraphs: [
      "You know how long your roots feel fresh after a wash. You know which ends catch on your comb and whether you look forward to wash day or put it off. Those small details tell us where to begin.",
      "Your KOMO consultant listens, looks at your scalp and hair with you, and explains the care options in plain language. There’s time to ask what a treatment involves and decide whether it feels right for you.",
    ],
    /**
     * The four pillars (The Circle of Wellbeing V2.0, 11 December 2026),
     * in this order, left to right: Health (a woman of East Asian and
     * European heritage, freckles, loosely tied auburn hair), Joy (a
     * blonde woman, laughing, cream knitwear), Beauty (a brunette woman,
     * long loose waves, champagne blouse) and Vitality (a Korean man, dark
     * textured hair, cream knitwear).
     *
     * The portraits are the owner's (11 December 2026): one frame of each
     * person's studio sheet (src/content/images.ts, `images.about`). With
     * `photo: null` a pillar shows a plain tonal circle instead.
     */
    pillars: [
      { id: "health", name: "Health", photo: { image: images.about.pillarHealth } },
      { id: "joy", name: "Joy", photo: { image: images.about.pillarJoy } },
      { id: "beauty", name: "Beauty", photo: { image: images.about.pillarBeauty } },
      { id: "vitality", name: "Vitality", photo: { image: images.about.pillarVitality } },
    ] as AboutPillar[],
    /** The original KOMO philosophy line, word for word. */
    tagline: "A balanced rhythm of life begins from the scalp.",
    // The still life at the section's upper right, in place of the leaf
    // branch (the owner, 11 December 2026).
    botanical: images.about.botanicalBeaker,
  },

  basin: {
    eyebrow: "At the basin",
    heading: "The details you feel",
    paragraphs: [
      "There’s a moment at the basin when the conversation eases and the water begins to flow. In our Waterfall head spa, warm water moves gently over your scalp while your therapist settles into a slow massage. You can close your eyes for this part.",
      "Other visits have a different focus. You might come in for a scalp cleanse or for conditioning through dry lengths. We draw on botanical ingredients across the KOMO collection and choose the products according to the care you’ve come in for.",
    ],
    link: { label: "Explore our treatments", href: "/treatments/" } as AboutLink,
    // The Art of Touch (V1.0, 11 December 2026): the therapist's hands in
    // a guest's wet hair at the basin. The photograph is a wide one
    // (2.19:1); this section shows a 4:3 crop of it that keeps the guest's
    // face and hair, the basin, and the therapist with both hands. The
    // trolley of bottles at its right edge is outside the frame.
    photo: { image: images.journey.cleansing, focus: "60% 50%" } as AboutPhoto,
    // The still life above the words, in place of the leaf branch (the
    // owner, 11 December 2026).
    botanical: images.about.botanicalBowls,
  },

  /**
   * Scalp imaging, The Connected Observation (V1.0, 11 December 2026):
   * the approved About page words (eyebrow, heading and both paragraphs,
   * in full) with one main photograph and two circular details. Exactly
   * two paragraphs: wide screens set the details between them
   * (about-page.css).
   */
  imaging: {
    eyebrow: "Thoughtful care",
    heading: "Understanding scalp images",
    paragraphs: [
      "It’s hard to describe the part of your scalp you can’t see. A scalp camera brings a small area into view on screen, so you and your consultant can look at the same detail together.",
      "You might point out where your roots start to feel oily or ask about flakes you’ve noticed along your parting. Your consultant can talk you through what’s visible and explain how it relates to the care you’re considering.",
    ],
    // The Connected Observation (V1.0, 11 December 2026).
    photos: {
      // The consultant shows the guest a magnified scalp image on a tablet.
      // The photograph is 1.83:1; the crops keep both of them.
      main: { image: images.journey.imaging, focus: "58% 50%" } as AboutPhoto,
      // The two circles, in this order: the magnified image on the screen
      // at the consultation desk, then the scalp camera in the
      // consultant's hand. Square crops of the scanning photograph
      // (src/content/images.ts, about.lensMonitor and about.lensCamera).
      details: [
        { id: "monitor", image: images.about.lensMonitor },
        { id: "camera", image: images.about.lensCamera },
      ] as AboutDetail[],
    },
  },

  meet: {
    eyebrow: "Visit us in Singapore",
    heading: "Meet KOMO in person",
    // The brief's one paragraph, word for word, set in two parts at its
    // sentence break (A Place for Yourself V1.0, 11 December 2026): the
    // first sentence above the photograph, the second beneath it as the
    // invitation, before the two links.
    intro: "Find us at LANDMARK Orchard or One Holland Village.",
    welcome:
      "If you’re visiting for the first time, you’re welcome to come with a particular concern, a question about your hair, or simply a wish to try the head spa.",
    primary: { label: "Find your KOMO", href: "/locations/" } as AboutLink,
    secondary: { label: "Your first visit", href: "/first-visit/" } as AboutLink,
    // The storefront at LANDMARK Orchard, an open outlet: the lit KOMO sign
    // over the entrance, the reception desk and the product shelves. The
    // photograph is 2.5:1, so the panorama (2.4:1) shows almost all of it;
    // phones show a 4:3 crop that keeps the sign and the reception desk.
    photo: {
      image: images.outlets.orchard,
      focus: "50% 50%",
      mobileFocus: "96% 50%",
    } as AboutPhoto,
  },
};
