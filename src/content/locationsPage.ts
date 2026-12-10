/**
 * /locations/ (P1-06, Phase 1): the outlet directory.
 *
 * LAYOUT: The Destination Gallery V1.0 (the owner's brief, 10 December
 * 2026; src/sections/DestinationGallery.tsx), then the closing invitation,
 * which here is the first visit: its prices once, for the outlets that
 * offer them. Its wording (the introduction, each destination's eyebrow,
 * "Explore this outlet", Great World's description and note, the first
 * visit heading) is that brief's.
 *
 * FACTS: KOMO_Phase_1_Website_Copy.pdf (Website copybook, 7 December 2026),
 * website page 06, sections 06.01 to 06.04: names, status, addresses, level
 * and the MRT and bus directions. The directions are no longer shown on
 * this page: each open outlet's own page carries them in full
 * (src/content/outletPages.ts). They stay here under `routes`, as the
 * source; Great World's are shown nowhere yet (it has no page of its own).
 *
 * Photographs and the Google Maps links are the homepage's
 * (src/content/images.ts, src/content/outlets.ts).
 *
 * No opening hours, telephone numbers, opening date or unit number for
 * Great World are in the project: they stay under `awaiting`, an internal
 * note, shown nowhere.
 */
import { localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { HOLLAND_VILLAGE_MAP_URL, ORCHARD_MAP_URL } from "@/content/outlets";

/** The outlet pages (P1-07, P1-08: src/content/launch.ts). */
export const ORCHARD_PAGE = "/locations/landmark-orchard/";
export const HOLLAND_VILLAGE_PAGE = "/locations/one-holland-village/";

/** Your First Visit, and its trial selector (SELECTOR_ID,
    src/content/firstVisitPage.ts). */
export const FIRST_VISIT = "/first-visit/";
export const FIRST_VISIT_TRIALS = "/first-visit/#trials";

/** The first visit prices (the owner, 8 December 2026). Shown once, in the
    page's closing invitation, for the outlets marked `trials`. */
const FIRST_VISIT_PRICES = [
  { price: "S$58", label: "Waterfall trial" },
  { price: "S$88", label: "Advanced or Moisturising Cuticle trial" },
];

/** A photograph of an outlet in the gallery. */
export type LocationPhoto = {
  image: ImageSlot;
  /** What it shows, in two or three words (the photograph's control). */
  label: string;
  /** Where its crop is centred in the gallery's 3:2 frame and the
      navigator's 16:9 thumbnail (CSS object-position). Centred if absent. */
  focus?: string;
};

export type LocationOutlet = {
  /** Also its heading's id: /locations/#loc-<id> opens on that outlet. */
  id: string;
  name: string;
  /** The navigator's name on phones, where the full name has no room. */
  short: string;
  /** The navigator's small label: the area, or the status of an outlet
      that is not open. */
  area: string;
  /** Set small above the name. */
  eyebrow: string;
  /** "Accepting visit requests", "Coming soon". */
  status: string;
  /** Not open yet: no outlet page, no directions, no trials. */
  comingSoon?: boolean;
  /** One line under the status (the outlet that is not open). */
  description?: string;
  /** The address, a line each. */
  address: string[];
  /** "Level 3". Absent where the unit is not confirmed. */
  level?: string;
  /** A closing line where there is nothing to act on yet. */
  note?: string;
  /** This outlet's own photographs, the building first. The first is also
      its picture in the navigator. Never another outlet's. */
  photos: readonly LocationPhoto[];
  /** The outlet's own page. `null`: no action is shown at all. */
  page: { label: string; href: string } | null;
  /** The supplied Google Maps link. `null`: no link is shown at all. */
  directions: { label: string; href: string } | null;
  /** First visit trials can be requested at this outlet (its own page
      lists them: src/content/outletPages.ts, sessionsFor). */
  trials: boolean;
  /* ---- Source content, not shown on this page ---- */
  /** "Getting here", by mode of travel (the copybook's wording). The open
      outlets' own pages carry their directions in full. */
  routes: readonly { by: string; text: string }[];
  /** Details still to be confirmed. Internal: never shown. */
  awaiting: string[];
};

const EXPLORE = "Explore this outlet";
const DIRECTIONS = "Get directions";

export const locationOutlets: LocationOutlet[] = [
  {
    id: "landmark-orchard",
    name: "LANDMARK Orchard",
    short: "Orchard",
    area: "Orchard",
    eyebrow: "In the heart of Orchard",
    status: "Accepting visit requests",
    address: ["501 Orchard Road, #03-03A", "Singapore 238880"],
    level: "Level 3",
    photos: [
      // The building's name on the facade.
      { image: images.outlets.orchardGallery[0], label: "The building", focus: "50% 48%" },
      // A very wide photograph: the lit sign and the reception desk.
      { image: images.outlets.orchard, label: "Storefront", focus: "58% 50%" },
      { image: images.outlets.orchardGallery[1], label: "Waiting lounge" },
      { image: images.outlets.orchardGallery[3], label: "Consultation room" },
    ],
    page: { label: EXPLORE, href: ORCHARD_PAGE },
    directions: { label: DIRECTIONS, href: ORCHARD_MAP_URL },
    trials: true,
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
    awaiting: ["Opening hours", "Telephone"],
  },
  {
    id: "one-holland-village",
    name: "One Holland Village",
    short: "Holland Village",
    area: "Holland Village",
    eyebrow: "In the heart of Holland Village",
    status: "Accepting visit requests",
    address: ["7 Holland Village Way, #03-11", "Singapore 275748"],
    level: "Level 3",
    photos: [
      { image: images.outlets.hollandVillageGallery[0], label: "The building" },
      { image: images.outlets.hollandVillage, label: "Storefront" },
      { image: images.outlets.hollandVillageGallery[2], label: "Waiting lounge" },
      { image: images.outlets.hollandVillageGallery[4], label: "Basin room" },
    ],
    page: { label: EXPLORE, href: HOLLAND_VILLAGE_PAGE },
    directions: { label: DIRECTIONS, href: HOLLAND_VILLAGE_MAP_URL },
    trials: true,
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
    awaiting: ["Opening hours", "Telephone"],
  },
  {
    id: "great-world",
    name: "Great World City",
    short: "Great World",
    area: "Coming soon",
    eyebrow: "Our upcoming destination",
    status: "Coming soon",
    comingSoon: true,
    description: "Another space for moments of calm.",
    address: ["Great World, 1 Kim Seng Promenade", "Singapore 237994"],
    note: "Opening details to be announced.",
    // The building: the outlet itself is not yet open.
    photos: [{ image: images.outlets.greatWorld, label: "The building", focus: "50% 48%" }],
    // Not open: nothing to visit, request or navigate to yet.
    page: null,
    directions: null,
    trials: false,
    // To the mall. Shown nowhere yet: for the outlet's own page, when it
    // opens.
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
    awaiting: ["Opening date", "Unit number", "Opening hours", "Telephone"],
  },
];

/** "A, B and C". */
const listed = (names: string[]) =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;

export const locationsPage = {
  // The hero's words: the owner's, 10 December 2026. The page's H1 is the
  // eyebrow line, as on the treatment pages (SplitHero's headingOn); the
  // display line is the brand's.
  h1: "KOMO Wellness hair spas in Singapore",
  title: "Find your KOMO",
  intro: {
    body: "Visit us at LANDMARK Orchard or One Holland Village for personalised scalp care and a little time to unwind. Our Great World City location is coming soon.",
    /** The opening photograph: the Holland Village styling floor (the
        owner's choice, 8 December 2026). */
    image: images.outlets.hollandVillageGallery[3],
    focus: "50% 60%",
  },
  /** The Destination Gallery (src/sections/DestinationGallery.tsx). */
  gallery: {
    id: "destinations",
    eyebrow: "Our destinations",
    // The owner's words, 10 December 2026.
    heading: "A closer look at our spaces",
    lead: "Take a look inside our hair spas at LANDMARK Orchard and One Holland Village, and find directions for your visit.",
    /** The outlet shown first (its place in `locationOutlets`). */
    initial: 0,
    /** Spoken labels. "{name}", "{n}", "{total}" and "{label}" are filled
        in. */
    labels: {
      navigator: "KOMO destinations",
      photos: "Photographs of {name}",
      photo: "Photograph {n} of {total}: {label}",
    },
  },
  /** The page's closing invitation (src/sections/FinalRitual.tsx), in the
      homepage's place: the first visit (the owner, 10 December 2026). Its
      prices once, and the outlets they are for (those marked `trials`). */
  closing: {
    eyebrow: "Your first visit",
    heading: ["Begin with a moment", "for yourself."],
    body: [
      `${FIRST_VISIT_PRICES.map((item) => `${item.label} ${item.price}`).join(". ")}.`,
      `Available at ${listed(locationOutlets.filter((outlet) => outlet.trials).map((outlet) => outlet.name))}.`,
    ],
    cta: { label: "Explore your first visit", href: FIRST_VISIT },
  },
};

// The Chinese site (src/content/i18n.ts).
localise({
  ORCHARD_PAGE,
  HOLLAND_VILLAGE_PAGE,
  FIRST_VISIT,
  FIRST_VISIT_TRIALS,
  locationOutlets,
  locationsPage,
});
