/**
 * The outlet pages: /locations/landmark-orchard/ (P1-07) and
 * /locations/one-holland-village/ (P1-08).
 *
 * COPY: KOMO_Phase_1_Website_Copy.pdf (Website copybook, 7 December 2026),
 * website pages 07 and 08. One Holland Village has since opened (the owner,
 * 8 December 2026): its page now reads as open, with the homepage's
 * approved introduction (src/content/outlets.ts) in place of the
 * copybook's "coming soon" words.
 *
 * Getting here is four cards, one per mode of travel: the key point large
 * (the station and exit, the stop, the address to enter), a few short
 * facts as tags (line codes, walking time, bus services), then one short
 * sentence. Their facts are the copybook's and the homepage's directions.
 *
 * Photographs, labels and maps are the homepage's "Find your KOMO" gallery
 * (src/content/outlets.ts, src/content/images.ts). The SEO title and meta
 * description of each page are in its HTML file
 * (locations/<slug>/index.html).
 */
import { localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import {
  HOLLAND_VILLAGE_MAP_URL,
  ORCHARD_MAP_URL,
  outletById,
  outletGallery,
} from "@/content/outlets";
import { orchardTrials } from "@/content/orchardTrials";
import { FIRST_VISIT_TRIALS } from "@/content/locationsPage";

export type Cta = { label: string; href: string };

/** A paragraph section: an H2, its paragraphs, optional actions. */
export type OutletSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  /** Prices to pick out, each an outlined button: the price large, the
      session beneath. */
  offers?: { price: string; label: string; href: string }[];
  actions?: Cta[];
};

export type OutletPageCopy = {
  /** For the photographs' alt texts and the gallery's label. */
  name: string;
  /** The homepage outlet whose photographs the page's viewer shows
      (src/content/outlets.ts). */
  outletId: "orchard" | "hollandVillage";
  hero: {
    /** The status, set small above the H1. */
    eyebrow: string;
    h1: string;
    lead: string;
    /** A second paragraph (the address). */
    note?: string;
    image: ImageSlot;
    focus?: string;
    primary: Cta;
  };
  /** The outlet's photographs (the homepage gallery), with their labels. */
  gallery: { label: string; photos: { image: ImageSlot; caption: string }[] };
  map: ImageSlot;
  /** The building in a circle, before Getting here's heading. */
  building: { image: ImageSlot; focus: string };
  directions: { label: string; href: string };
  /** Getting here: H2, the address paragraph, one card per mode of travel. */
  gettingHere: { id: string; heading: string; lead: string; routes: TravelRoute[] };
  /** The remaining sections, in order, after Getting here. */
  /** `photos`: smaller photographs in a row beneath the main one. */
  closing: (OutletSection & { photo?: ImageSlot; focus?: string; photos?: ImageSlot[] })[];
};

/** One "Getting here" card. */
export type TravelRoute = {
  /** "By MRT", "By bus", "By car", "By taxi or private hire" (picks the icon). */
  by: string;
  /** The one thing to remember, set large. */
  key: string;
  /** Short facts, as small tags (bus services, line codes, walking time). */
  tags?: string[];
  /** One short sentence with the rest. */
  text: string;
};

const galleryOf = (id: "orchard" | "hollandVillage") => {
  const outlet = outletById(id);
  return outletGallery(outlet).map((image, i) => ({
    image,
    caption: outlet.labels?.[i] ?? "",
  }));
};

const DIRECTIONS = "Get directions";

/** The visit form, with Holland Village chosen (as on the homepage). */
const HOLLAND_VILLAGE_VISIT = "/contact/?outlet=holland#visit-form";

/* ---- 07 LANDMARK Orchard ---------------------------------------------- */

/** 07.02's three sessions, as the trial collection shows them: the
    homepage's photographs, names, durations, prices and visit requests
    (src/content/orchardTrials.ts), with the copybook's sentence for each. */
const ORCHARD_SESSION_WORDS: Record<string, string> = {
  advanced: "Choose one of four targeted scalp care options with your consultant.",
  waterfall: "Come for aromatherapy, waterfall massage and warm steam.",
  "moisturising-cuticle": "Choose this for dry or frizzy hair lengths.",
};

export const orchardSessions = {
  id: "sessions",
  heading: "Which sessions can I request here?",
  /** 07.02's "45 min · S$58 first visit · usually S$198" is set as the
      homepage sets each trial's offer (OutletPage.tsx): the price large with
      "first visit" beside it, the usual price and the length beneath. */
  items: orchardTrials.map((trial) => ({
    ...trial,
    description: ORCHARD_SESSION_WORDS[trial.id],
  })),
};

export const orchardPage: OutletPageCopy = {
  name: "LANDMARK Orchard",
  outletId: "orchard",
  hero: {
    eyebrow: "LANDMARK Orchard · Accepting visit requests",
    h1: "KOMO Wellness at LANDMARK Orchard",
    lead: "Come up to Level 3 at LANDMARK Orchard on Orchard Road. Inside, you can take a closer look at your scalp with a consultant or settle into the basin for a waterfall head spa.",
    note: "501 Orchard Road, #03-03A, LANDMARK Orchard, Singapore 238880.",
    // The storefront: the reception and corridor, cropped beneath the lit
    // sign (which would sit behind the header's wordmark). In the split
    // hero, held to its right so the wall's corner by the lit shelves falls
    // where the photograph has eased into the ivory, not as a seam.
    image: images.outlets.orchard,
    focus: "100% 72%",
    primary: { label: "Find my Orchard trial", href: "#sessions" },
  },
  gallery: { label: "Inside KOMO Orchard", photos: galleryOf("orchard") },
  map: images.outlets.maps.orchard,
  // The building's name on its facade, at the photograph's right.
  building: { image: images.outlets.orchardGallery[0], focus: "92% 50%" },
  directions: { label: DIRECTIONS, href: ORCHARD_MAP_URL },
  gettingHere: {
    id: "getting-here",
    heading: "Getting to KOMO Orchard",
    lead: "501 Orchard Road, #03-03A, LANDMARK Orchard, Singapore 238880. KOMO is on Level 3.",
    routes: [
      {
        by: "By MRT",
        key: "Orchard MRT, Exit 11",
        tags: ["NS22 / TE14", "2–3 min walk"],
        text: "Follow the signs for LANDMARK Orchard, then go up to Level 3.",
      },
      {
        by: "By bus",
        key: "Royal Thai Embassy stop, 09179",
        tags: ["7", "36", "77", "105", "106", "111"],
        text: "On Orchard Road. Walk towards Paterson Road for the mall entrance.",
      },
      {
        by: "By car",
        key: "Car park via Angullia Park",
        tags: ["Mall parking rates"],
        text: "Take the mall lift to Level 3, unit #03-03A.",
      },
      {
        by: "By taxi or private hire",
        key: "501 Orchard Road",
        tags: ["LANDMARK Orchard"],
        text: "Inside the mall, take the lift or escalator to #03-03A.",
      },
    ],
  },
  closing: [
    {
      id: "before-you-travel",
      heading: "Before you travel",
      paragraphs: [
        "Claim the voucher for the session you want, then send us your preferred timing. Look for the Orchard team’s confirmation before coming down. If you already have a voucher, use the reference on it when requesting your visit.",
      ],
      actions: [
        { label: "Request my Orchard visit", href: "/contact/?outlet=wheelock#visit-form" },
        { label: "Compare all first visit offers", href: "/first-visit/" },
      ],
      // The waiting lounge.
      photo: images.outlets.orchardGallery[1],
      focus: "50% 55%",
    },
  ],
};

/* ---- 08 One Holland Village ------------------------------------------- */

export const hollandVillagePage: OutletPageCopy = {
  name: "One Holland Village",
  outletId: "hollandVillage",
  hero: {
    eyebrow: "One Holland Village · Accepting visit requests",
    h1: "KOMO Wellness at One Holland Village",
    lead: "Nestled within the vibrant Holland Village neighbourhood, our One Holland Village outlet offers a relaxing environment for personalised head spa experiences, professional scalp analysis and scalp and hair wellness.",
    note: "7 Holland Village Way, #03-11, One Holland Village, Singapore 275748.",
    image: images.outlets.hollandVillage,
    // The whole shopfront, its sign clear of the header (the photo has
    // wall added above the sign for this, 9 December 2026).
    focus: "50% 58%",
    primary: { label: "Request my Holland Village visit", href: HOLLAND_VILLAGE_VISIT },
  },
  gallery: { label: "Inside KOMO One Holland Village", photos: galleryOf("hollandVillage") },
  map: images.outlets.maps.hollandVillage,
  // The HOLLAND VILLAGE sign above the courtyard.
  building: { image: images.outlets.hollandVillageGallery[0], focus: "50% 40%" },
  directions: { label: DIRECTIONS, href: HOLLAND_VILLAGE_MAP_URL },
  gettingHere: {
    id: "getting-here",
    heading: "Getting to One Holland Village",
    lead: "7 Holland Village Way, #03-11, One Holland Village, Singapore 275748. Use Holland Village Way for the mall entrance. The outlet is on Level 3.",
    routes: [
      {
        by: "By MRT",
        key: "Holland Village MRT, Exit B",
        tags: ["CC21", "3–5 min walk"],
        text: "Walk towards Lorong Liput and Holland Village Way, then go up to Level 3.",
      },
      {
        by: "By bus",
        key: "Holland Village stop, 11261",
        tags: ["7", "61", "75", "77", "165", "970"],
        text: "Or Opp Holland Village, 11269. On Holland Avenue: 48, 61, 106 and 970 stop at Holland Village Station Exit A, 11419.",
      },
      {
        by: "By taxi or private hire",
        key: "One Holland Village",
        tags: ["Drop-off point"],
        text: "Set it as your destination, then go up to Level 3.",
      },
      {
        by: "By car",
        key: "9A Holland Drive",
        tags: ["Singapore 278942", "Mall parking rates"],
        text: "Navigate here for the car park, then take the lift to Level 3, unit #03-11.",
      },
    ],
  },
  closing: [
    {
      id: "before-you-travel",
      heading: "Before you travel",
      paragraphs: [
        "Send us your preferred timing, then look for the Holland Village team’s confirmation before coming down.",
      ],
      actions: [{ label: "Request my Holland Village visit", href: HOLLAND_VILLAGE_VISIT }],
      // The Holland Village waiting lounge.
      photo: images.outlets.hollandVillageGallery[2],
      focus: "50% 40%",
    },
    {
      id: "visit-today",
      heading: "Which outlet can I visit today?",
      paragraphs: [
        "Both KOMO outlets are open. KOMO One Holland Village is at 7 Holland Village Way, #03-11, on Level 3. KOMO Orchard is at 501 Orchard Road, #03-03A, LANDMARK Orchard, where you can compare first visit trials.",
      ],
      offers: [
        { price: "S$58", label: "Waterfall trial", href: FIRST_VISIT_TRIALS },
        { price: "S$88", label: "Advanced or Moisturising Cuticle trial", href: FIRST_VISIT_TRIALS },
      ],
      actions: [
        { label: "Compare Orchard first visits", href: FIRST_VISIT_TRIALS },
        { label: "View all KOMO locations", href: "/locations/" },
      ],
      // LANDMARK Orchard, then inside: the storefront, the styling floor
      // and a private room.
      photo: images.outlets.orchardGallery[0],
      focus: "60% 50%",
      photos: [
        images.outlets.orchard,
        images.outlets.orchardGallery[2],
        images.outlets.orchardGallery[5],
      ],
    },
  ],
};

// The Chinese site (src/content/i18n.ts).
localise({ orchardSessions, orchardPage, hollandVillagePage });
