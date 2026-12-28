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
 * One Holland Village's page is the template (the owner, 10 December 2026):
 * every outlet page has the same six sections in the same order: the hero,
 * the photographs, Getting here, the step inside (The Quiet Sanctuary V2.1,
 * the owner's brief of 10 December 2026, in place of "Which outlet can I
 * visit today?"), the trial sessions and the closing invitation. The trial
 * sessions and the invitation say the same on every page, with the
 * outlets' names in their places (sessionsFor and beforeYouTravel below);
 * the step inside has each outlet's own words and photographs
 * (sanctuaryFor).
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
 *
 * PHASE 1 FIELD GUIDE (KOMO_Phase_1_Implementation_Guide, 18 December 2026,
 * W15 pages 63 to 66, W16 pages 67 to 70): its words replace the earlier
 * ones on the English site (`guide`, src/content/locationsPage.ts: the
 * Chinese site keeps the earlier words until they are translated), and its
 * short sections are `notes` and `scalp`, English only, placed in its
 * order by the page (src/pages/OutletPage.tsx). There is no booking system
 * yet: "Book at Orchard" opens the visit request form with the outlet
 * chosen, and the closing's sentence names that form. One Holland Village
 * shows no Google score: the guide leaves it out until its listing is
 * matched, and never borrows Orchard's.
 */
import { localise, isZh } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";
import {
  HOLLAND_VILLAGE_MAP_URL,
  ORCHARD_MAP_URL,
  outletById,
  outletGallery,
} from "@/content/outlets";
import { orchardTrials, type OrchardTrial } from "@/content/orchardTrials";
import { HOLLAND_VILLAGE_GOOGLE_REVIEWS_URL } from "@/content/reviews";
import {
  FIRST_VISIT_TRIALS,
  ORCHARD_REVIEWS_URL,
  WHATSAPP,
  guide,
  type LocationNote,
  type LocationsNotes,
} from "@/content/locationsPage";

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
  /** The building in a circle: large at the hero's lower right corner,
      the address (`hero.note`) in a box on its edge; small before Getting
      here's heading where an outlet has no Arrival Journey. `focus`: the
      crop in a small circle. `hero`: for the hero's large circle, where
      the building's name is in the photograph (x, y: shares of its width
      and height) and how many times the circle's height the photograph is
      drawn (src/pages/OutletPage.tsx, Landmark). */
  building: {
    image: ImageSlot;
    focus: string;
    hero?: { x: number; y: number; zoom?: number };
  };
  directions: { label: string; href: string };
  /** Getting here: H2, the address paragraph, one card per mode of travel. */
  gettingHere: { id: string; heading: string; lead: string; routes: TravelRoute[] };
  /** The Arrival Journey (src/sections/ArrivalJourney.tsx): Getting here as
      that composition, the routes as its selector, on every outlet's page
      (the owner, 10 December 2026). Without it, the four travel cards. */
  arrival?: OutletArrival;
  /** The step inside (src/sections/QuietSanctuary.tsx): the outlet's own
      interior, its words and its first visit prices. NOT SHOWN since 11
      December 2026: the pages show the homepage's "The KOMO experience"
      in its place (src/pages/OutletPage.tsx). Kept for its return. */
  sanctuary?: OutletSanctuary;
  /** The trial sessions, after the step inside. */
  sessions: OutletSessions;
  /** The field guide's short sections, a row each, in its order (English
      only): `glance` after the hero (the address, Orchard's reviews),
      `visit` after the sessions (first visit terms, the way in), `travel`
      after Getting here (the other ways, a timing question), `time` before
      the closing. */
  notes?: {
    glance: LocationNote[];
    /** Orchard's Google rating, drawn as First Visit's and Locations'
        (GuideParts.tsx GuestRating; the owner, 18 December 2026). */
    reviews?: LocationsNotes["reviews"];
    /** The building, above the address (under the reviews at Orchard;
        the owner, 18 December 2026). */
    building?: ImageSlot;
    visit: LocationNote[];
    travel: LocationNote[];
    /** The timing questions, before the closing, in the homepage's
        question list (GuideParts.tsx QuestionList). */
    questions: LocationsNotes["questions"];
  };
  /** "A closer look at your scalp" (the field guide's), with the outlet's
      own consultation room (English only). */
  scalp?: OutletSection & { photo: ImageSlot; focus?: string };
  /** The remaining sections, in order ("Before you travel" closes the page
      in the green invitation). */
  /** `photos`: smaller photographs in a row beneath the main one. */
  closing: (OutletSection & { photo?: ImageSlot; focus?: string; photos?: ImageSlot[] })[];
};

/** The Quiet Sanctuary: an outlet's interior across the full width, its
    words in a floating card. */
export type OutletSanctuary = {
  id: string;
  eyebrow: string;
  heading: string;
  /** The outlet's own introduction. It stays as the photographs change. */
  lead: string;
  /** The side the card floats on, on wide screens ("left" where absent):
      the side that leaves the first photograph's sign and desk clear. */
  panel?: "left" | "right";
  /** The interior, in the selector's order; the first is shown at first
      unless `initial` says otherwise. Only this outlet's own approved
      photographs, and only the spaces it has one of. */
  spaces: {
    id: string;
    /** The selector's word. */
    label: string;
    image: ImageSlot;
    /** Where the crop is centred across the full width (CSS
        object-position), and in the phone's frame. */
    focus?: string;
    mobileFocus?: string;
  }[];
  initial?: number;
  /** Spoken labels: the selector's, the small photographs', and one small
      photograph's ("{label}"). */
  labels: { spaces: string; photos: string; show: string };
  /** The first visit prices and their one action. Absent where the outlet
      does not offer them. */
  firstVisit?: {
    eyebrow: string;
    offers: { price: string; label: string }[];
    cta: Cta;
  };
};

/** What the Arrival Journey adds to an outlet's Getting here. Its ways of
    travelling are the outlet's own `routes`. */
export type OutletArrival = {
  /** Set small above the heading. */
  eyebrow: string;
  /** The selector's heading. */
  question: string;
  /** The arrival map: the outlet's streets drawn to scale from
      OpenStreetMap (scripts/arrival-maps.py; src/content/images.ts,
      arrivalMaps). */
  map: ImageSlot;
  /** The tip of the outlet's own marker on that map, in the picture's own
      pixels (the script prints it): where its halo is centred. */
  destination: { x: number; y: number };
  /** Which part of the map stays in view where it is cropped (0 to 1
      across, 0 to 1 down). */
  focus?: { x: number; y: number };
};

/** One "Getting here" card, or one way of travelling in the Arrival
    Journey. */
export type TravelRoute = {
  /** "By MRT", "By bus", "By car", "By taxi or private hire" (picks the icon). */
  by: string;
  /** The one thing to remember, set large. */
  key: string;
  /** Short facts, as small tags (bus services, line codes, walking time). */
  tags?: string[];
  /** One short sentence with the rest. */
  text: string;
  /* ---- The Arrival Journey only ---- */
  /** The selector's short word ("MRT"). */
  label?: string;
  /** The short facts as one line of words, where the tags alone would not
      read as one (the line's name before its code; "Bus services" before
      the numbers). The tags otherwise. */
  facts?: string[];
  /** This way's own navigation link. */
  nav?: Cta;
  /** This way's arrival points on the arrival map (the exit, the stop, the
      taxi point, the car park entrance), in the picture's own pixels, each
      with its name: shown as this way's icon in a green circle. The
      positions are OpenStreetMap's own for these places, placed by the
      script that draws the map (scripts/arrival-maps.py, which notes the
      source of each). Never estimate one: take it from the script. */
  markers?: { x: number; y: number; label: string }[];
  /** VERIFIED geometry only: the route from the arrival point to the
      outlet, an SVG path in the map picture's own pixels. None yet. */
  route?: string;
};

const galleryOf = (id: "orchard" | "hollandVillage") => {
  const outlet = outletById(id);
  return outletGallery(outlet).map((image, i) => ({
    image,
    caption: outlet.labels?.[i] ?? "",
  }));
};

const DIRECTIONS = "Get directions";

/** Google Maps directions to a place, from wherever the visitor is (Maps
    URLs: maps/dir with a destination and a travel mode). `place` is a
    search, as the supplied "Get directions" links are. */
const directionsTo = (place: string, mode: "transit" | "driving") =>
  `https://www.google.com/maps/dir/?api=1&destination=${place}&travelmode=${mode}`;
const transitTo = (place: string) => directionsTo(place, "transit");
const driveTo = (place: string) => directionsTo(place, "driving");
/** Directions with the way of travelling left to the visitor ("Plan my
    Orchard journey", after the bus, taxi and car). */
const journeyTo = (place: string) => `https://www.google.com/maps/dir/?api=1&destination=${place}`;

/** The outlets themselves, as ORCHARD_MAP_URL and HOLLAND_VILLAGE_MAP_URL
    search for them. */
const ORCHARD_PLACE = "KOMO+Scalp+Wellness+501+Orchard+Road+Singapore+238880";
const HOLLAND_VILLAGE_PLACE = "KOMO+Scalp+Wellness+7+Holland+Village+Way+Singapore+275748";

/** The Arrival Journey's own words, the same on every outlet's page. */
const ARRIVAL_WORDS = { eyebrow: "Getting here", question: "How are you arriving?" };

/* ---- The sections every outlet page shares ----------------------------- */

type OutletKey = OutletPageCopy["outletId"];

/** Each outlet as the shared sections name it. `form`: its value in the
    visit form's outlet field (src/pages/Contact.tsx). */
const PLACES: Record<OutletKey, { name: string; short: string; at: string; form: string }> = {
  orchard: {
    name: "KOMO Orchard",
    short: "Orchard",
    at: "501 Orchard Road, #03-03A, LANDMARK Orchard",
    form: "landmark-orchard",
  },
  hollandVillage: {
    name: "KOMO One Holland Village",
    short: "Holland Village",
    at: "7 Holland Village Way, #03-11",
    form: "holland",
  },
};

/** The visit form with this outlet chosen (as on the homepage). */
const visitForm = (outlet: OutletKey) => `/contact/?outlet=${PLACES[outlet].form}#visit-form`;

/** The first visit prices (the owner, 8 December 2026), as every operating
    outlet's page shows them. Their sessions, usual prices and lengths are
    in the trial sessions beneath; the comparison is on Your First Visit. */
const FIRST_VISIT_OFFERS = [
  { price: "S$58", label: "Waterfall trial" },
  { price: "S$88", label: "Advanced or Moisturising Cuticle trial" },
];

/** The step inside (The Quiet Sanctuary V2.1): the brief's eyebrow, its
    selector words and its first visit block on every page; the heading,
    the introduction and the photographs are each outlet's own. */
const sanctuaryFor = (
  outlet: OutletKey,
  own: Pick<OutletSanctuary, "heading" | "lead" | "panel"> & {
    /** The outlet's reception or entrance, its care spaces and where the
        treatment takes place: whichever it has an approved photograph of. */
    reception?: Omit<OutletSanctuary["spaces"][number], "id" | "label">;
    care?: Omit<OutletSanctuary["spaces"][number], "id" | "label">;
    treatment?: Omit<OutletSanctuary["spaces"][number], "id" | "label">;
  },
): OutletSanctuary => ({
  id: "step-inside",
  eyebrow: "Step inside KOMO",
  heading: own.heading,
  lead: own.lead,
  panel: own.panel,
  spaces: [
    own.reception && { id: "reception", label: "Reception", ...own.reception },
    own.care && { id: "care", label: "Care spaces", ...own.care },
    own.treatment && { id: "treatment", label: "Treatment", ...own.treatment },
  ].filter((space) => !!space),
  labels: {
    spaces: `Inside ${PLACES[outlet].name}`,
    photos: `Photographs inside ${PLACES[outlet].name}`,
    show: "Show the photograph: {label}",
  },
  firstVisit: {
    eyebrow: "Your first visit",
    offers: FIRST_VISIT_OFFERS,
    cta: { label: "Explore first visit treatments", href: FIRST_VISIT_TRIALS },
  },
});

/** 07.02's three sessions, as the trial collection shows them: the
    homepage's photographs, names, durations and prices
    (src/content/orchardTrials.ts), with the copybook's sentence for each. */
const SESSION_WORDS: Record<string, string> = {
  advanced: "Choose one of four targeted scalp care options with your specialist.",
  waterfall: "Come for aromatic oils, waterfall massage and warm steam.",
  "moisturising-cuticle": "Choose this for dry or frizzy hair lengths.",
};

/** The field guide's three offer cards (W15, W16): the name, the guest's
    words and the link to the treatment's page. Prices and minutes are the
    shared records' (src/content/orchardTrials.ts). */
type GuideCard = { nameLines: [string, string]; description: string; view: string };
const GUIDE_CARDS: Record<string, GuideCard> = {
  waterfall: {
    nameLines: isZh ? ["芳香瀑布", "舒缓头皮 SPA"] : ["Aromatic Waterfall", "Relaxing Scalp SPA"],
    description: "Close your eyes as warm water flows over your scalp. Gentle steam follows, then a slow head massage once your hair is dry.",
    view: "View Aromatic Waterfall Relaxing Scalp SPA",
  },
  advanced: {
    nameLines: [isZh ? "进阶" : "Advanced", "Scalp Care"],
    description:
      "Tell us how your scalp feels between washes. We’ll choose an essence with you, then follow your head massage with gua sha and an ampoule.",
    view: "View Advanced Scalp Care",
  },
  "moisturising-cuticle": {
    nameLines: ["Moisturising Cuticle", "Hair Care"],
    description:
      "If your brush catches at the ends, we’ll work a moisturising treatment through your lengths and follow with warm steam.",
    view: "View Moisturising Cuticle Hair Care",
  },
};

export type OutletSessions = {
  id: string;
  heading: string;
  items: (OrchardTrial & { description: string })[];
};

/** The trial sessions, the same on every page. 07.02's "45 min · S$58 first
    visit · usually S$198" is set as the homepage sets each trial's offer
    (OutletPage.tsx): the price large with "first visit" beside it, the
    usual price and the length beneath. Each request opens the visit form
    with this page's outlet chosen. */
const sessionsFor = (outlet: OutletKey): OutletSessions => ({
  id: "sessions",
  heading: "What would you like from your first visit?",
  items: orchardTrials.map((trial) =>
    guide<OutletSessions["items"][number]>(
      // The field guide's card: its name, the guest's words, and the
      // treatment's own page (the shared records are unchanged).
      {
        ...trial,
        nameLines: GUIDE_CARDS[trial.id].nameLines,
        description: GUIDE_CARDS[trial.id].description,
        cta: { label: GUIDE_CARDS[trial.id].view, href: trial.page },
      },
      {
        ...trial,
        description: SESSION_WORDS[trial.id],
        cta: {
          ...trial.cta,
          href: trial.cta.href.replace("/contact/?", `/contact/?outlet=${PLACES[outlet].form}&`),
        },
      },
    ),
  ),
});

/** The closing invitation (the green, FinalRitual): 08's words on every
    page, with the outlet's own team and its own visit form. */
const beforeYouTravel = (outlet: OutletKey): OutletSection => ({
  id: "before-you-travel",
  heading: "Before you travel",
  paragraphs: [
    `Send us your preferred timing, then look for the ${PLACES[outlet].short} team’s confirmation before coming down.`,
  ],
  actions: [{ label: `Request my ${PLACES[outlet].short} visit`, href: visitForm(outlet) }],
});

/** The closing's words, each outlet its own (the owner's content check,
    24 December 2026). */
const READY_WORDS: Record<OutletKey, { heading: string; paragraphs: string[] }> = {
  orchard: {
    heading: "When will you be in Orchard?",
    paragraphs: [
      "Mention LANDMARK Orchard and a time that suits you in your message. We’ll be in touch to confirm the details.",
      "Fitting a visit between appointments? Tell us when you need to leave.",
    ],
  },
  hollandVillage: {
    heading: "When would you like to visit Holland Village?",
    paragraphs: [
      "Mention One Holland Village and your preferred time in your message. We’ll be in touch to confirm the details.",
      "If you’re coming together, let us know how many appointments you’d like.",
    ],
  },
};

/** The closing invitation in the field guide's words ("Ready to visit
    Orchard?" and "Still deciding?"). Its "in KOMO's booking system" names
    the visit request form instead: there is no booking system yet. */
const readyToVisit = (outlet: OutletKey, place: string): OutletSection => ({
  id: "before-you-travel",
  heading: READY_WORDS[outlet].heading,
  paragraphs: READY_WORDS[outlet].paragraphs,
  actions: [
    { label: `Request a visit at ${PLACES[outlet].short}`, href: visitForm(outlet) },
    ...(WHATSAPP ? [{ label: "Chat on WhatsApp", href: WHATSAPP }] : []),
  ],
});

/** The field guide's notes the two pages share. */
const FIRST_VISIT_TERMS: LocationNote = {
  id: "op-first-visit-terms",
  heading: "First visit terms",
  text: "New to KOMO Singapore? Choose one first visit offer. Your consultation and AI Scalp & Hair Analysis are included. Appointments are subject to availability.",
  // The booking terms page (unpublished: linkProps leaves it inert).
  link: { label: "View first visit terms", href: "/booking-terms/" },
};

const HOW_MUCH_TIME = {
  question: "How much time should I allow?",
  answer:
    "The time shown is for your treatment. Allow extra time for your consultation. If you have plans afterwards, tell us when you need to leave.",
};

const closerLook = (photo: ImageSlot, focus?: string) => ({
  id: "closer-look",
  heading: "A closer look at your scalp",
  paragraphs: [
    "With AI Scalp & Hair Analysis, you and your specialist can see the skin around your roots, even at the back of your head. What you see together helps guide your choice of care. The image cannot provide a medical diagnosis.",
  ],
  photo,
  focus,
});

/* ---- 07 LANDMARK Orchard ---------------------------------------------- */

export const orchardPage: OutletPageCopy = {
  name: "LANDMARK Orchard",
  outletId: "orchard",
  hero: {
    eyebrow: "LANDMARK Orchard",
    h1: guide("Head spa and scalp treatments in Orchard", "KOMO Wellness at LANDMARK Orchard"),
    lead: guide(
      "Step in from Orchard Road and take the lift to Level 3. There’s time for a closer look at your scalp, a slow head massage or warm water through your hair. First visits from S$58.",
      "Come up to Level 3 at LANDMARK Orchard on Orchard Road. Inside, you can take a closer look at your scalp with a specialist or settle into the basin for a waterfall head spa.",
    ),
    note: "501 Orchard Road, #03-03A, LANDMARK Orchard, Singapore 238880.",
    // The storefront: the reception and corridor, cropped beneath the lit
    // sign (which would sit behind the header's wordmark). In the split
    // hero, held to its right so the wall's corner by the lit shelves falls
    // where the photograph has eased into the ivory, not as a seam.
    image: images.outlets.orchard,
    focus: "100% 72%",
    primary: guide(
      { label: "Request a visit at Orchard", href: visitForm("orchard") },
      { label: "Find my Orchard trial", href: "#sessions" },
    ),
  },
  gallery: { label: "Inside KOMO Orchard", photos: galleryOf("orchard") },
  map: images.outlets.maps.orchard,
  // The building's name on its facade, at the photograph's right.
  building: {
    image: images.outlets.orchardGallery[0],
    focus: "92% 50%",
    // LANDMARK ORCHARD, on the stone beside the glass. The name is low in
    // the photograph, so it is drawn large enough to fill the circle
    // beneath it.
    hero: { x: 0.765, y: 0.6, zoom: 1.78 },
  },
  directions: { label: guide("Get Orchard directions", DIRECTIONS), href: ORCHARD_MAP_URL },
  arrival: {
    ...ARRIVAL_WORDS,
    map: images.outlets.arrivalMaps.orchard,
    // The tip of the K marker (1600 × 1600; scripts/arrival-maps.py).
    destination: { x: 956, y: 823 },
    // Cropped, the map keeps the bus stop on Orchard Road, the taxi stand
    // and the car park off Angullia Park, the marker and Exit 11: a little
    // left of centre.
    focus: { x: 0.43, y: 0.53 },
  },
  gettingHere: {
    id: "getting-here",
    heading: guide("From Orchard MRT to our door", "Getting to KOMO Orchard"),
    lead: guide(
      "Take Exit 11 at Orchard MRT (NS22 or TE14) and follow the signs to LANDMARK Orchard. Allow two to three minutes to walk to the mall, then take the lift or escalator to Level 3.",
      "501 Orchard Road, #03-03A, LANDMARK Orchard, Singapore 238880. KOMO is on Level 3.",
    ),
    // In the Arrival Journey's order: MRT, bus, taxi, car.
    routes: [
      {
        by: "By MRT",
        key: "Orchard MRT, Exit 11",
        tags: ["NS22 / TE14", "2–3 min walk"],
        text: "Follow the signs for LANDMARK Orchard. You’ll find KOMO at #03-03A.",
        label: "MRT",
        // The lines' names: the homepage's directions (src/content/outlets.ts).
        facts: ["North-South and Thomson-East Coast Lines", "NS22 / TE14", "2–3 min walk"],
        nav: { label: "Plan my MRT journey", href: transitTo(ORCHARD_PLACE) },
        // Exit 11, on Orchard Boulevard behind the building.
        markers: [{ x: 897, y: 1116, label: "Orchard MRT, Exit 11" }],
      },
      {
        by: "By bus",
        key: "Royal Thai Embassy stop, 09179",
        tags: ["7", "36", "77", "105", "106", "111"],
        text: "From the stop on Orchard Road, walk towards Paterson Road for the mall entrance.",
        label: "Bus",
        facts: ["Bus services 7, 36, 77, 105, 106, 111"],
        nav: { label: "Plan my bus journey", href: transitTo(ORCHARD_PLACE) },
        markers: [{ x: 501, y: 504, label: "Royal Thai Embassy stop, 09179" }],
      },
      {
        by: "By taxi or private hire",
        key: "501 Orchard Road",
        tags: ["LANDMARK Orchard"],
        text: "Ask for LANDMARK Orchard at 501 Orchard Road. Once inside, take the lift or escalator to Level 3.",
        label: "Taxi",
        // The taxi stand on Angullia Park, at the building's corner.
        markers: [{ x: 638, y: 772, label: "Taxi stand, Angullia Park" }],
        nav: {
          label: "Open in Google Maps",
          href: driveTo("LANDMARK+Orchard+501+Orchard+Road+Singapore+238880"),
        },
      },
      {
        by: "By car",
        key: "Car park via Angullia Park",
        tags: ["Mall parking rates"],
        text: "From the car park, take the lift to Level 3 and look for unit #03-03A.",
        label: "Car",
        // Where the driveway off Angullia Park goes down to the car park.
        markers: [{ x: 768, y: 841, label: "Car park via Angullia Park" }],
        // To the building: the copy gives no address for the car park's
        // own entrance, so none is made up.
        nav: {
          label: "Navigate to LANDMARK Orchard",
          href: driveTo("LANDMARK+Orchard+501+Orchard+Road+Singapore+238880"),
        },
      },
    ],
  },
  sanctuary: sanctuaryFor("orchard", {
    heading: "A space to slow down.",
    lead: "Away from the pace of Orchard Road, discover a thoughtfully designed space for your hair and scalp care rituals.",
    // The storefront: the entrance, with the reception desk beneath the lit
    // sign (Orchard has no photograph of the reception alone). A very wide
    // photograph: held to its right, so the sign and the desk stand clear
    // of the card.
    reception: { image: images.outlets.orchard, focus: "100% 50%", mobileFocus: "78% 50%" },
    // The styling floor: the chairs and the round mirrors to the right.
    care: { image: images.outlets.orchardGallery[2], focus: "70% 55%", mobileFocus: "62% 55%" },
    // The basin room: the basins and the arch beyond them.
    treatment: {
      image: images.outlets.orchardGallery[4],
      focus: "60% 60%",
      mobileFocus: "55% 55%",
    },
  }),
  sessions: sessionsFor("orchard"),
  notes: guide(
    {
      glance: [
        {
          id: "op-address",
          heading: "LANDMARK Orchard",
          text: "Level 3, #03-03A, 501 Orchard Road, Singapore 238880. From Orchard MRT, take Exit 11.",
          link: { label: "Get Orchard directions", href: ORCHARD_MAP_URL, external: true },
        },
        // Hours and telephone as on the outlet's Google listing, 21 December
        // 2026 (the guide's outlet record: name, address, hours, phone).
        {
          id: "op-hours",
          heading: "Opening hours",
          text: "Monday to Friday, 10.30am to 9pm.\nSaturday and Sunday, 10am to 7pm.",
          link: { label: "Call 8087 7376", href: "tel:+6580877376" },
        },
      ],
      // The review source beside the offer (the guide's "What changes").
      reviews: {
        id: "op-reviews",
        heading: "What guests say about KOMO Orchard",
        score: 4.9,
        count: "543 Google reviews",
        link: { label: "Read Orchard reviews on Google", href: ORCHARD_REVIEWS_URL, external: true },
      },
      building: images.outlets.orchardGallery[0],
      visit: [
        FIRST_VISIT_TERMS,
        {
          id: "op-inside",
          heading: "Inside LANDMARK Orchard",
          address: "501 Orchard Road, Level 3, #03-03A, Singapore 238880",
          text: "Look for the KOMO sign at #03-03A. Take a look inside, from the curved shelves at reception to the consultation room and the basins where you’ll settle back for your wash.",
        },
      ],
      travel: [
        {
          id: "op-other-ways",
          heading: "Bus, taxi or car",
          text: "Alight at Royal Thai Embassy (09179) if you’re coming by bus. For a taxi, enter 501 Orchard Road. For parking, approach the mall from Angullia Park.",
          link: { label: "Plan my Orchard journey", href: journeyTo(ORCHARD_PLACE), external: true },
        },
      ],
      questions: [
        {
          question: "Can I visit before another appointment?",
          answer:
            "Tell us what time you need to leave. Ask the Orchard team to confirm the full appointment length before finalising your plans.",
        },
        HOW_MUCH_TIME,
      ],
    },
    undefined,
  ),
  // The consultation room: the scalp analysis screen at the desk.
  scalp: guide(closerLook(images.outlets.orchardGallery[3]), undefined),
  closing: [guide(readyToVisit("orchard", "LANDMARK Orchard"), beforeYouTravel("orchard"))],
};

/* ---- 08 One Holland Village ------------------------------------------- */

export const hollandVillagePage: OutletPageCopy = {
  name: "One Holland Village",
  outletId: "hollandVillage",
  hero: {
    eyebrow: "One Holland Village",
    h1: guide(
      "Head spa and scalp treatments in Holland Village",
      "KOMO Wellness at One Holland Village",
    ),
    lead: guide(
      "A short walk from Holland Village MRT, you’ll find us on Level 3. Come with a question about your scalp or simply for a quiet hour at the basin. First visits from S$58.",
      "Nestled within the vibrant Holland Village neighbourhood, our One Holland Village outlet offers a relaxing environment for personalised head spa experiences, professional scalp analysis and scalp and hair wellness.",
    ),
    note: "7 Holland Village Way, #03-11, One Holland Village, Singapore 275748.",
    image: images.outlets.hollandVillage,
    // The whole shopfront, its sign clear of the header (the photo has
    // wall added above the sign for this, 10 December 2026).
    focus: "50% 58%",
    primary: {
      label: guide("Request a visit at Holland Village", "Request my Holland Village visit"),
      href: visitForm("hollandVillage"),
    },
  },
  gallery: { label: "Inside KOMO One Holland Village", photos: galleryOf("hollandVillage") },
  map: images.outlets.maps.hollandVillage,
  // The HOLLAND VILLAGE sign above the courtyard.
  building: {
    image: images.outlets.hollandVillageGallery[0],
    focus: "50% 40%",
    // The HOLLAND VILLAGE sign, above the courtyard.
    hero: { x: 0.53, y: 0.44, zoom: 1.3 },
  },
  directions: {
    label: guide("Get Holland Village directions", DIRECTIONS),
    href: HOLLAND_VILLAGE_MAP_URL,
  },
  arrival: {
    ...ARRIVAL_WORDS,
    map: images.outlets.arrivalMaps.hollandVillage,
    // The tip of the K marker (1600 × 1600; scripts/arrival-maps.py).
    destination: { x: 736, y: 1045 },
    // Cropped, the map keeps the car park's entrance on one side and the
    // MRT exit on the other, the bus stops on Holland Road above: a little
    // right of centre and below it.
    focus: { x: 0.56, y: 0.58 },
  },
  gettingHere: {
    id: "getting-here",
    heading: guide("From Holland Village MRT to our door", "Getting to One Holland Village"),
    lead: guide(
      "Take Exit B at Holland Village MRT (CC21). Walk towards Lorong Liput and Holland Village Way. Allow three to five minutes to reach the mall, then head up to Level 3.",
      "7 Holland Village Way, #03-11, One Holland Village, Singapore 275748. Use Holland Village Way for the mall entrance. The outlet is on Level 3.",
    ),
    routes: [
      {
        by: "By MRT",
        key: "Holland Village MRT, Exit B",
        tags: ["CC21", "3–5 min walk"],
        text: "Walk towards Lorong Liput, then follow Holland Village Way to the mall.",
        label: "MRT",
        // The line's name: the homepage's directions (src/content/outlets.ts).
        facts: ["Circle Line", "CC21", "3–5 min walk"],
        nav: { label: "Plan my MRT journey", href: transitTo(HOLLAND_VILLAGE_PLACE) },
        // Exit B, on Holland Avenue at Lorong Liput.
        markers: [{ x: 1238, y: 945, label: "Holland Village MRT, Exit B" }],
      },
      {
        by: "By bus",
        key: "Holland Village stop, 11261",
        tags: ["7", "61", "75", "77", "165", "970"],
        text: "You can also alight at Opp Holland Village (11269). On Holland Avenue, bus services 48, 61, 106 and 970 stop at Holland Village Station Exit A (11419).",
        label: "Bus",
        facts: ["Bus services 7, 61, 75, 77, 165, 970"],
        nav: { label: "Plan my bus journey", href: transitTo(HOLLAND_VILLAGE_PLACE) },
        // The two stops on Holland Road, one each side.
        markers: [
          { x: 750, y: 534, label: "Holland Village stop, 11261" },
          { x: 748, y: 383, label: "Opp Holland Village stop, 11269" },
        ],
      },
      {
        by: "By taxi or private hire",
        key: "7 Holland Village Way",
        tags: ["One Holland Village drop-off point"],
        text: "From the entrance, take the lift or escalator to Level 3, unit #03-11.",
        label: "Taxi",
        // The lay-by on Holland Village Way, at the mall's entrance.
        markers: [{ x: 520, y: 995, label: "Drop-off point, Holland Village Way" }],
        nav: {
          label: "Open in Google Maps",
          href: driveTo("One+Holland+Village+7+Holland+Village+Way+Singapore+275748"),
        },
      },
      {
        by: "By car",
        key: "9A Holland Drive",
        tags: ["Singapore 278942", "Mall parking rates"],
        text: "Use this address for the car park. Take the lift to Level 3 and look for #03-11.",
        label: "Car",
        // The basement car park's ramp, off Holland Village Way.
        markers: [{ x: 429, y: 648, label: "Car park entrance, Holland Village Way" }],
        nav: {
          label: "Navigate to the car park",
          href: driveTo("9A+Holland+Drive+Singapore+278942"),
        },
      },
    ],
  },
  sanctuary: sanctuaryFor("hollandVillage", {
    heading: "A quieter moment in the village.",
    lead: "Nestled within One Holland Village, discover a thoughtfully designed space to step away from the everyday and make a little time for your personal care rituals.",
    // The card on the right: on the left it would cover the reception's lit
    // sign and its desk, which fill that side of the first photograph.
    panel: "right",
    // The reception: the desk beneath the lit sign, the arched alcoves.
    reception: {
      image: images.outlets.hollandVillageGallery[1],
      focus: "50% 45%",
      mobileFocus: "40% 40%",
    },
    // The styling floor: the chairs, the mirrors and the sage wall.
    care: {
      image: images.outlets.hollandVillageGallery[3],
      focus: "70% 55%",
      mobileFocus: "65% 55%",
    },
    // The basin room: the basins, the styling floor beyond.
    treatment: {
      image: images.outlets.hollandVillageGallery[5],
      focus: "60% 60%",
      mobileFocus: "55% 55%",
    },
  }),
  sessions: sessionsFor("hollandVillage"),
  // Its own Google listing, matched on 21 December 2026 (the owner supplied
  // it): its own score, never Orchard's (the guide, W16).
  notes: guide(
    {
      glance: [
        {
          id: "op-address",
          heading: "One Holland Village",
          text: "Level 3, #03-11, 7 Holland Village Way, Singapore 275748. From Holland Village MRT, take Exit B.",
          link: {
            label: "Get Holland Village directions",
            href: HOLLAND_VILLAGE_MAP_URL,
            external: true,
          },
        },
        {
          id: "op-hours",
          heading: "Opening hours",
          text: "Monday to Friday, 10.30am to 8.30pm.\nSaturday and Sunday, 10am to 7pm.",
          link: { label: "Call 8275 9988", href: "tel:+6582759988" },
        },
      ],
      reviews: {
        id: "op-reviews",
        heading: "What guests say about KOMO Holland Village",
        score: 5,
        count: "62 Google reviews",
        link: {
          label: "Read Holland Village reviews on Google",
          href: HOLLAND_VILLAGE_GOOGLE_REVIEWS_URL,
          external: true,
        },
      },
      building: images.outlets.hollandVillageGallery[0],
      visit: [
        FIRST_VISIT_TERMS,
        {
          id: "op-inside",
          heading: "Inside One Holland Village",
          address: "7 Holland Village Way, Level 3, #03-11, Singapore 275748",
          text: "Enter One Holland Village on Holland Village Way. Take the lift or escalator to Level 3 and look for the KOMO sign at #03-11.",
        },
      ],
      travel: [
        {
          id: "op-other-ways",
          heading: "Arriving by bus, taxi or car",
          text: "By bus, alight at Holland Village (11261) or Opp Holland Village (11269). For a taxi, use 7 Holland Village Way. For parking, enter 9A Holland Drive.",
          link: {
            label: "Plan my Holland Village journey",
            href: journeyTo(HOLLAND_VILLAGE_PLACE),
            external: true,
          },
        },
      ],
      questions: [
        {
          question: "Can I ask for a particular time?",
          answer:
            "Yes. Tell the Holland Village team which session interests you and when you prefer to come in. Wait for confirmation before travelling.",
        },
        HOW_MUCH_TIME,
      ],
    },
    undefined,
  ),
  // The consultation room: the desk, the screen and the orchid.
  scalp: guide(closerLook(images.outlets.hollandVillageGallery[4]), undefined),
  closing: [
    guide(readyToVisit("hollandVillage", "One Holland Village"), beforeYouTravel("hollandVillage")),
  ],
};

// The Chinese site (src/content/i18n.ts).
localise({ orchardPage, hollandVillagePage });
