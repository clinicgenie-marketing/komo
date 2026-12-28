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
 *
 * PHASE 1 FIELD GUIDE (KOMO_Phase_1_Implementation_Guide, 18 December 2026,
 * W14, pages 59 to 62): its words replace the earlier ones on the English
 * site, and its order is the page's: the opening, "Choose an outlet" (the
 * gallery, the two open outlets only), Orchard's reviews, Great World
 * apart so it can never read as a booking choice (the guide's "River City",
 * named Great World), three short questions, then the closing. The Chinese
 * site keeps the earlier words and layout until they are translated
 * (`guide` below); its new sections are English only, so it omits them.
 */
import { isZh, localise } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { HOLLAND_VILLAGE_MAP_URL, ORCHARD_MAP_URL } from "@/content/outlets";
import { ORCHARD_GOOGLE_REVIEWS_URL } from "@/content/reviews";

/** The field guide's words on the English site; the earlier words (which
    the Chinese phrase book translates) on the Chinese site. */
export const guide = <T,>(words: T, _before: T): T => words; // both languages, 20 December 2026

/** A short section: a heading, its paragraph, and an optional link at its
    end (the guide's "bold teal phrases"). */
export type LocationNote = {
  id: string;
  heading: string;
  /** The full address, under the heading. */
  address?: string;
  text: string;
  link?: { label: string; href: string; external?: boolean };
};

/** The Locations page's short parts (see `notes`). */
export type LocationsNotes = {
  reviews: {
    id: string;
    heading: string;
    score: number;
    count: string;
    link: { label: string; href: string; external?: boolean };
  };
  comingSoon: { id: string; heading: string; text: string; photo: ImageSlot };
  questions: { question: string; answer: string; link?: { label: string; href: string } }[];
};

/** The booking destination: the visit request form (no booking system yet). */
const VISIT_FORM = "/contact/#visit-form";
/** Orchard's WhatsApp, the only verified number (src/content/contact.ts). */
export const WHATSAPP = ORCHARD_WHATSAPP ? `https://wa.me/${ORCHARD_WHATSAPP}` : null;
/** The Orchard Google listing: the reviews link once supplied, its Google
    Maps listing until then. */
export const ORCHARD_REVIEWS_URL = ORCHARD_GOOGLE_REVIEWS_URL ?? ORCHARD_MAP_URL;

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
  /** Opening hours, a line each, as on the outlet's Google listing
      (checked 24 December 2026; the outlet pages carry the same). */
  hours?: string[];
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

const DIRECTIONS = "Get directions";

export const locationOutlets: LocationOutlet[] = [
  {
    id: "landmark-orchard",
    name: "LANDMARK Orchard",
    short: "Orchard",
    area: "Orchard",
    eyebrow: "From Orchard MRT",
    status: "Open for visit requests",
    address: ["501 Orchard Road, #03-03A", "Singapore 238880"],
    level: "Level 3",
    hours: ["Monday to Friday, 10.30am to 9pm.", "Saturday and Sunday, 10am to 7pm."],
    note: guide<string | undefined>("Take Exit 11. Allow two to three minutes to walk to the mall.", undefined),
    photos: [
      // The building's name on the facade.
      { image: images.outlets.orchardGallery[0], label: "The building", focus: "50% 48%" },
      // A very wide photograph: the lit sign and the reception desk.
      { image: images.outlets.orchard, label: "Storefront", focus: "58% 50%" },
      { image: images.outlets.orchardGallery[1], label: "Waiting lounge" },
      { image: images.outlets.orchardGallery[3], label: "Consultation room" },
    ],
    page: { label: "Explore LANDMARK Orchard", href: ORCHARD_PAGE },
    directions: { label: guide("Get Orchard directions", DIRECTIONS), href: ORCHARD_MAP_URL },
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
    awaiting: ["Telephone"],
  },
  {
    id: "one-holland-village",
    name: "One Holland Village",
    short: "Holland Village",
    area: "Holland Village",
    eyebrow: "From Holland Village MRT",
    status: guide("Open for visit requests", "Accepting visit requests"),
    address: ["7 Holland Village Way, #03-11", "Singapore 275748"],
    level: "Level 3",
    hours: ["Monday to Friday, 10.30am to 8.30pm.", "Saturday and Sunday, 10am to 7pm."],
    note: guide<string | undefined>("Take Exit B. Allow three to five minutes to walk to the mall.", undefined),
    photos: [
      { image: images.outlets.hollandVillageGallery[0], label: "The building" },
      { image: images.outlets.hollandVillage, label: "Storefront" },
      { image: images.outlets.hollandVillageGallery[2], label: "Waiting lounge" },
      { image: images.outlets.hollandVillageGallery[5], label: "Basin room" },
    ],
    page: { label: "Explore One Holland Village", href: HOLLAND_VILLAGE_PAGE },
    directions: {
      label: guide("Get Holland Village directions", DIRECTIONS),
      href: HOLLAND_VILLAGE_MAP_URL,
    },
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
    awaiting: ["Telephone"],
  },
  {
    id: "great-world",
    name: "Great World",
    short: "Great World",
    area: "Coming soon",
    eyebrow: "Our next studio",
    status: "Coming soon",
    comingSoon: true,
    description: "We look forward to welcoming you to our new studio at Great World.",
    address: ["Great World, 1 Kim Seng Promenade", "Singapore 237994"],
    note: "We’ll share the opening date here.",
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

/** The outlets in the gallery. The field guide keeps the studio that is not
    open out of the choice ("Separate the future studio so it cannot appear
    as a booking choice"): it has its own short section beneath. */
export const galleryOutlets = guide(
  locationOutlets.filter((outlet) => !outlet.comingSoon),
  locationOutlets,
);

export const locationsPage = {
  // The hero's words: the field guide's (W14); the owner's of 10 December
  // 2026 on the Chinese site. The page's H1 is the eyebrow line, as on the
  // treatment pages (SplitHero's headingOn); the display line is the
  // brand's.
  h1: guide("KOMO Wellness locations in Singapore", "KOMO Wellness hair spas in Singapore"),
  title: "Find your KOMO",
  intro: {
    body: guide(
      "Visit us at LANDMARK Orchard or One Holland Village for scalp care, hair treatments and head spa rituals in Singapore.",
      "Visit us at LANDMARK Orchard or One Holland Village for personalised scalp care and a little time to unwind. Our Great World City location is coming soon.",
    ),
    /** The opening's action, to the gallery (English only). */
    action: guide<{ label: string; href: string } | undefined>(
      { label: "Choose a studio", href: "#destinations" },
      undefined,
    ),
    /** The opening photograph: the Holland Village styling floor (the
        owner's choice, 8 December 2026). */
    image: images.outlets.hollandVillageGallery[3],
    focus: "50% 60%",
  },
  /** The Destination Gallery (src/sections/DestinationGallery.tsx). */
  gallery: {
    id: "destinations",
    eyebrow: "Our studios",
    // The field guide's; the owner's of 10 December 2026 on the Chinese site.
    heading: guide("Which studio is closer to you?", "A closer look at our spaces"),
    lead: "Both studios are on Level 3, a short walk from the MRT. Take a look inside and plan your way here.",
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
      homepage's place. The field guide's on the English site; on the
      Chinese site the first visit (the owner, 10 December 2026), its prices
      once and the outlets they are for (those marked `trials`). */
  closing: guide<{
    eyebrow?: string;
    heading: string[];
    body: string[];
    cta: { label: string; href: string };
    link?: { label: string; href: string };
  }>(
    // The field guide's "Ready to visit KOMO?" and "Still deciding?". There
    // is no booking system yet: "Book now" opens the visit request form, so
    // its sentence names that form (the guide's "in KOMO's booking system").
    {
      heading: ["Where would you like to visit us?"],
      body: [
        "Mention your preferred studio, treatment and time in your request. Our team will confirm the details with you.",
        "Still deciding between studios? Tell us where you’ll be travelling from.",
      ],
      cta: { label: "Request a visit", href: VISIT_FORM },
      link: WHATSAPP ? { label: "Chat on WhatsApp", href: WHATSAPP } : undefined,
    },
    {
      eyebrow: "Your first visit",
      heading: ["Begin with a moment", "for yourself."],
      body: [
        `${FIRST_VISIT_PRICES.map((item) => `${item.label} ${item.price}`).join(". ")}.`,
        `Available at ${listed(locationOutlets.filter((outlet) => outlet.trials).map((outlet) => outlet.name))}.`,
      ],
      cta: { label: "Explore your first visit", href: FIRST_VISIT },
    },
  ),
  /** The field guide's short sections, in its order (English only: the
      Chinese site omits them), drawn as the other pages draw them
      (src/sections/GuideParts.tsx; the owner, 18 December 2026): after the
      gallery, Orchard's reviews as First Visit's, the studio that is not
      open beside its photograph; then three questions in the homepage's
      accordion before the closing. */
  notes: guide<LocationsNotes | undefined>(
    {
      reviews: {
        id: "loc-orchard-reviews",
        heading: "What guests say about KOMO Orchard",
        score: 4.9,
        count: "543 Google reviews",
        link: { label: "Read Orchard reviews on Google", href: ORCHARD_REVIEWS_URL, external: true },
      },
      // The guide's "River City is coming soon", named Great World.
      comingSoon: {
        id: "loc-great-world",
        heading: "Great World is coming soon",
        text: "We’re getting our Great World studio ready. For now, you can visit us at LANDMARK Orchard or One Holland Village.",
        photo: images.outlets.greatWorld,
      },
      questions: [
        {
          question: "Which station is closer to my route?",
          answer: "For the North South and Thomson East Coast Lines, choose Orchard. For the Circle Line, choose Holland Village.",
        },
        {
          question: "Planning your first visit?",
          answer: "Compare Aromatic Waterfall Relaxing Scalp SPA, Advanced Scalp Care and Moisturising Cuticle Hair Care.",
          link: { label: "View first visits", href: FIRST_VISIT },
        },
        {
          question: "Can I visit either outlet?",
          answer: "Check the outlets listed in your offer terms before choosing a time.",
        },
      ],
    },
    undefined,
  ),
};

// The Chinese site (src/content/i18n.ts).
localise({
  ORCHARD_PAGE,
  HOLLAND_VILLAGE_PAGE,
  FIRST_VISIT,
  FIRST_VISIT_TRIALS,
  locationOutlets,
  galleryOutlets,
  locationsPage,
});
