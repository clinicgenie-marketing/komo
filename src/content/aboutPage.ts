/**
 * /about/ (P002, Phase 02): About KOMO.
 *
 * PROVISIONAL COPY from docs/content/phase 02/P002_About_KOMO_r1.1.md, for
 * layout approval; replace here after review. Link labels and destinations
 * follow docs/content/CTA_Destination_Map.csv exactly.
 *
 * F08 (REQUIRED, STILL MISSING): one verified detail about the local KOMO
 * experience (actual process, people or premises), supplied by the content
 * owner. Its place is `time.localExperience`, straight after the
 * introduction. While it is `null` nothing is shown there; no brand history,
 * founder story or staff detail may be written to fill it. The public page
 * stays on hold until it is supplied and approved.
 */
import { images, type ImageSlot } from "@/content/images";

/** The F08 module: a verified fact, with an optional documented photograph. */
export type LocalExperience = {
  heading?: string;
  body: string;
  photo?: ImageSlot;
  /** Factual caption for the photograph (what, where). */
  caption?: string;
};

export const aboutPage = {
  h1: "Care in Harmony, at KOMO",

  opening: {
    // From P002's page description (no separate introduction is supplied).
    intro: "Get to know KOMO’s approach to scalp care, hair care and head spa experiences.",
    // The Orchard storefront at Wheelock Place: the project's one photograph
    // of an identifiable KOMO outlet.
    photo: images.outlets.orchard,
    caption: "KOMO at LANDMARK Orchard, Orchard Road.",
  },

  time: {
    heading: "Time for your scalp, your hair and yourself",
    body: "KOMO brings together scalp care, hair care and head spa experiences. Care in Harmony expresses the connection between looking after your scalp and hair and making room for a pause in your day.",
    // F08 INSERTION POINT (see the note at the top of this file).
    localExperience: null as LocalExperience | null,
  },

  purposes: {
    // Set in the Harmony Composition (src/components/HarmonyComposition.tsx).
    eyebrow: "Care in Harmony",
    heading: "Three purposes within one menu",
    // Reasons for visiting, not the menu: category names and individual
    // sessions belong to /treatments/ (src/content/treatments.ts).
    items: [
      // Each photograph is the one the site already uses for that service's
      // category (src/content/treatments.ts), with a crop for a 4 : 5 frame.
      {
        reason: "Care for your scalp",
        body: "Signature Scalp Care focuses on cosmetic scalp care.",
        image: images.sessions.signature,
        focus: "60% 40%",
      },
      {
        reason: "A relaxing visit",
        body: "Aromatic Waterfall Relaxing Scalp Spa centres on the experience of a relaxing visit.",
        image: images.sessions.waterfall,
        focus: "50% 40%",
      },
      {
        reason: "Care for your hair",
        body: "Moisturising Cuticle Hair Care focuses on the lengths and surface of the hair.",
        // The Hair Care category's photograph. It shows a head massage at
        // the basin, not work on the lengths of the hair: replace when a
        // hair care photograph is supplied.
        image: images.sessions.moisturisingCuticle,
        focus: "45% 45%",
      },
    ],
    closing:
      "The difference is your reason for visiting. Our treatment guide lets you compare the three services.",
    link: { label: "Compare treatments", href: "/treatments/" },
  },

  imaging: {
    heading: "Understanding scalp images",
    // P002's cosmetic-care wording: keep as written.
    body: [
      "A scalp image can show what is visible on the surface. It cannot establish the cause of a scalp problem or guarantee the result of a service.",
      "The care described on this website is cosmetic care and spa experience. If you are concerned about a medical scalp or hair condition, seek advice from a qualified healthcare professional.",
    ],
    // The homepage's scanning photograph (Care Journey).
    photo: images.mirror.parting,
  },

  meet: {
    heading: "Meet KOMO in person",
    body: "Explore the service that interests you, then choose an outlet and request a visit. If you are unsure where to start, choose “Help me choose” on the enquiry form.",
    // Primary action (CSV: P002, primary).
    primary: { label: "Request a visit", href: "/contact/#visit-form" },
    // Contextual actions (CSV: P002, context). The contextual "Request a
    // visit" (/first-visit/) is not repeated beside the primary one.
    links: [
      { label: "Find an outlet", href: "/locations/" },
      { label: "Explore treatments", href: "/treatments/" },
    ],
  },
};
