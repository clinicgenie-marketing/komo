/**
 * /locations/ (P1-06, Phase 1): the outlet directory.
 *
 * COPY: KOMO_Phase_1_Website_Copy.pdf (Website copybook, 7 December 2026),
 * website page 06, sections 06.01 to 06.04, word for word. Status and
 * address lead each outlet; the MRT and bus directions sit under "Getting
 * here" (the copybook's own audit note for this page).
 *
 * Photographs and the Google Maps links are the homepage's
 * (src/content/images.ts, src/content/outlets.ts). Each outlet's own page:
 * src/content/outletPages.ts.
 *
 * No opening hours or telephone numbers are in the project: they stay under
 * `awaiting`, shown as review notes in development and private builds only
 * (never on the public site), not as invented details.
 */
import { localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { HOLLAND_VILLAGE_MAP_URL, ORCHARD_MAP_URL } from "@/content/outlets";

/** The outlet pages (P1-07, P1-08: src/content/launch.ts). */
export const ORCHARD_PAGE = "/locations/landmark-orchard/";
export const HOLLAND_VILLAGE_PAGE = "/locations/one-holland-village/";

/** /first-visit/'s trial selector (SELECTOR_ID, src/content/firstVisitPage.ts). */
export const FIRST_VISIT_TRIALS = "/first-visit/#trials";

/** The first visit prices, on every outlet's card (the owner, 8 December
    2026: Orchard's, added to Holland Village and Great World). */
const FIRST_VISIT_PRICES = [
  { price: "S$58", label: "Waterfall trial" },
  { price: "S$88", label: "Advanced or Moisturising Cuticle trial" },
];

export type LocationOutlet = {
  /** Also the card heading's id: /locations/#loc-<id> opens that card. */
  id: string;
  name: string;
  /** Shown beside the name ("Accepting visit requests", "Coming soon"). */
  status: string;
  /** Not open yet: its status is shown quieter. */
  comingSoon?: boolean;
  /** The outlet's first paragraph (P1), set out in short labelled lines so
      it reads at a glance: the address (one line each), where to find the
      outlet, and any first visit prices as small outlined tags. */
  address: string[];
  findUs: string;
  prices?: { price: string; label: string }[];
  /** The outlet's "Getting here" directions (P2), by mode of travel. */
  routes: readonly { by: string; text: string }[];
  /** A photograph of this outlet; `null` shows a neutral placeholder. */
  photo: ImageSlot | null;
  /** Crop of the photograph in the card's frame (CSS object-position). */
  focus?: string;
  /** The supplied Google Maps link. */
  directions: string | null;
  /** The card's action (CTA). */
  action: { label: string; href: string };
  /** Details still to be confirmed (review builds only). */
  awaiting: string[];
};

export const locationOutlets: LocationOutlet[] = [
  {
    id: "landmark-orchard",
    name: "LANDMARK Orchard",
    status: "Accepting visit requests",
    address: ["501 Orchard Road, #03-03A", "Singapore 238880"],
    findUs: "Level 3",
    prices: FIRST_VISIT_PRICES,
    routes: [
      {
        by: "By MRT",
        text: "Alight at Orchard (NS22/TE14) and follow signs towards Exit 11 for LANDMARK Orchard.",
      },
      {
        by: "By bus",
        text: "Services 7, 36, 77, 105, 106 and 111 stop at Royal Thai Embassy, stop 09179, on Orchard Road. Walk towards Paterson Road for the mall entrance.",
      },
    ],
    photo: images.outlets.orchardGallery[0],
    focus: "50% 48%",
    directions: ORCHARD_MAP_URL,
    action: { label: "Visit the Orchard page", href: ORCHARD_PAGE },
    awaiting: ["Opening hours", "Telephone"],
  },
  {
    id: "one-holland-village",
    name: "One Holland Village",
    status: "Accepting visit requests",
    address: ["7 Holland Village Way, #03-11", "Singapore 275748"],
    findUs: "Level 3, in the heart of Holland Village",
    prices: FIRST_VISIT_PRICES,
    routes: [
      {
        by: "By MRT",
        text: "Alight at Holland Village (CC21) and use Exit B towards Lorong Liput and Holland Village Way.",
      },
      {
        by: "By bus",
        text: "Services 7, 61, 75, 77, 165 and 970 serve Holland Village, stop 11261, and Opp Holland Village, stop 11269. From Holland Avenue, services 48, 61, 106 and 970 stop at Holland Village Station Exit A, stop 11419.",
      },
    ],
    photo: images.outlets.hollandVillageGallery[0],
    focus: "50% 50%",
    directions: HOLLAND_VILLAGE_MAP_URL,
    action: { label: "Visit the Holland Village page", href: HOLLAND_VILLAGE_PAGE },
    awaiting: ["Opening hours", "Telephone"],
  },
  {
    id: "great-world",
    name: "Great World City",
    status: "Coming soon",
    comingSoon: true,
    address: ["Great World, 1 Kim Seng Promenade", "Singapore 237994"],
    findUs: "Directions below lead to the mall",
    prices: FIRST_VISIT_PRICES,
    routes: [
      {
        by: "By MRT",
        text: "Alight at Great World (TE15). Exit 6 leads directly into Basement 2. Exit 3 connects to Level 2 by overhead link.",
      },
      {
        by: "By bus",
        text: "Services 5, 16, 75, 175, 195 and 970 serve Kim Seng Road, stop 13119, and Zion Road, stop 13121.",
      },
    ],
    // The building: the outlet itself is not yet open.
    photo: images.outlets.greatWorld,
    directions: null,
    // No outlet named: Great World is not yet open (the owner, 9 December 2026).
    action: { label: "Choose a first visit trial", href: FIRST_VISIT_TRIALS },
    awaiting: ["Opening date", "Unit number"],
  },
];

export const locationsPage = {
  h1: "Find a KOMO Wellness outlet in Singapore",
  intro: {
    body: "Visit KOMO at LANDMARK Orchard or One Holland Village. KOMO at Great World City is coming soon.",
    /** The opening photograph: the Holland Village styling floor (the
        owner's choice, 8 December 2026). */
    image: images.outlets.hollandVillageGallery[3],
    focus: "50% 60%",
  },
  outletsLabel: "KOMO outlets",
  card: {
    gettingHere: "Getting here",
    directions: "Get directions",
    /** Read after "Get directions" where the outlet has no map link yet
        (shown, not clickable). */
    directionsSoon: "(available when the outlet opens)",
    /** Placeholder frame, where no photograph of the outlet exists yet. */
    photoMissing: "Outlet photograph to be supplied",
    /** Internal review label: never public copy. */
    awaiting: "Awaiting confirmation",
  },
};

// The Chinese site (src/content/i18n.ts).
localise({ ORCHARD_PAGE, HOLLAND_VILLAGE_PAGE, FIRST_VISIT_TRIALS, locationOutlets, locationsPage });
