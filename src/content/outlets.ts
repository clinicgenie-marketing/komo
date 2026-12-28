/**
 * 06 Visit KOMO: copy from KOMO_Homepage_Locations_Section.md. LANDMARK
 * Orchard and One Holland Village are open (address, "Get directions" and a
 * visit request); Great World is an announcement.
 *
 * The section shows each outlet's name, `map`, `text`, the first route's
 * `summary` (by MRT) and `actions`. The supplied introductions and the full
 * "Getting here" directions are kept in `intro` and `routes`, ready for a
 * layout that shows them.
 */
import { localise, tr } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";

export const OUTLETS_HEADING = tr("Find your KOMO");

export type OutletId = "orchard" | "hollandVillage" | "greatWorld";

export type OutletAction = {
  label: string;
  href: string;
  /** Primary (filled) action. */
  primary?: boolean;
  external?: boolean;
  /** A location pin before the label (directions). */
  pin?: boolean;
};

export type Outlet = {
  id: OutletId;
  name: string;
  /** Address or opening-details line, exactly as supplied. */
  text: string;
  /** Approved photograph of this outlet only; `null` shows the outlet's field. */
  photo: ImageSlot | null;
  /** Further approved photographs of this outlet. The section's gallery
      opens on these and ends on `photo` (outletGallery). */
  more?: readonly ImageSlot[];
  /** The outlet's street map, shown beside its address (not in the
      gallery). */
  map?: ImageSlot;
  /** What each gallery photograph shows, in gallery order (`photo` last):
      the thumbnail's label and the caption on the photograph. Plain
      descriptions of the pictures, nothing more. */
  labels?: readonly string[];
  /** Where each gallery photograph's crop is centred (CSS object-position),
      in gallery order: `wide` in the 2:1 and 16:9 frames of desktops and
      tablets, `tall` in the phone's upright frame. Centred where absent. */
  focus?: readonly { wide?: string; tall?: string }[];
  actions: OutletAction[];
  /** Supplied introduction (shown on /locations/, not on the homepage). */
  intro: string;
  /** Supplied "Getting here" rows, as worded in the location content
      document (shown on /locations/, not on the homepage). */
  routes: { by: string; summary?: string; text: string }[];
};

const ORCHARD_ADDRESS = "501 Orchard Road, #03-03A, LANDMARK Orchard, Singapore 238880.";
const HOLLAND_VILLAGE_ADDRESS =
  "7 Holland Village Way, #03-11, One Holland Village, Singapore 275748.";

// Google Maps searches, as supplied.
export const ORCHARD_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=KOMO+Scalp+Wellness+501+Orchard+Road+Singapore+238880";
export const HOLLAND_VILLAGE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=KOMO+Scalp+Wellness+7+Holland+Village+Way+Singapore+275748";

/** An outlet's gallery: the further photographs, then its photograph (the
    building), at the back (the owner, 8 December 2026). `photo` stays the
    outlet's picture elsewhere (the Locations cards). */
export const outletGallery = (outlet: Outlet): readonly ImageSlot[] =>
  outlet.photo ? [...(outlet.more ?? []), outlet.photo] : [];

export const outlets: Outlet[] = [
  {
    id: "orchard",
    name: "LANDMARK Orchard",
    text: ORCHARD_ADDRESS,
    // The outlet from its storefront inwards, then the building last.
    photo: images.outlets.orchardGallery[0],
    more: [images.outlets.orchard, ...images.outlets.orchardGallery.slice(1)],
    map: images.outlets.maps.orchard,
    labels: [
      "Storefront",
      "Waiting lounge",
      "Styling floor",
      "Consultation room",
      "Basin room",
      "Private room",
      "Vanity",
      "The building",
    ],
    focus: [
      // A very wide photograph: the lit sign at its top kept whole, the
      // reception desk beneath it.
      { wide: "50% 0%", tall: "62% 50%" },
      {},
      {},
      // The desk, the screen and the chart above it.
      { wide: "50% 40%" },
      {},
      // The private room: the round mirror and chair on the left, the
      // basin bed on the right; framed high so the mirror stays whole.
      { wide: "50% 22%" },
      // The vanity: the round mirror above the dressing table.
      {},
      // The building's name on the facade.
      { wide: "50% 48%", tall: "58% 50%" },
    ],
    actions: [
      { label: "Get directions", href: ORCHARD_MAP_URL, external: true, pin: true },
      // To Section 08, Arrange your visit.
      // The outlet's own page (the owner, 8 December 2026), worded as on
      // the Locations cards (src/content/locationsPage.ts).
      { label: "Explore LANDMARK Orchard", href: "/locations/landmark-orchard/", primary: true },
    ],
    intro:
      "Located in the heart of Orchard Road, our LANDMARK Orchard outlet offers a tranquil retreat from the city, with personalised head spa experiences, professional scalp analysis and dedicated scalp and hair care.",
    routes: [
      {
        by: "By MRT",
        summary: "Orchard MRT, Exit 11. Allow two to three minutes to walk to the mall.",
        text: "Orchard MRT Station (NS22 / TE14), North-South Line and Thomson-East Coast Line. Recommended exit: Exit 11. Approximately 2–3 minutes’ walk to the mall. Follow the signs towards LANDMARK Orchard and proceed to Level 3.",
      },
      {
        by: "By Bus",
        text: "Royal Thai Embassy (09179) and Orchard Station / Tang Plaza (09047). Both are along Orchard Road, within walking distance of the mall.",
      },
      {
        by: "By Car & Parking",
        text: "Parking is available within LANDMARK Orchard. Access the car park via Angullia Park. Take the mall lift to Level 3 and proceed to unit #03-03A. Prevailing mall parking charges apply.",
      },
      {
        by: "By Taxi & Private Hire",
        text: "Set your destination to LANDMARK Orchard, 501 Orchard Road. Alight at the designated drop-off point and proceed to Level 3.",
      },
      {
        by: "On Foot",
        text: "LANDMARK Orchard is near ION Orchard, Shaw House and Liat Towers. Enter through the main Orchard Road entrance beneath the distinctive glass cone, or via the underground pedestrian connection from the Orchard MRT area. Take the lift or escalator to Level 3.",
      },
    ],
  },
  {
    id: "hollandVillage",
    name: "One Holland Village",
    text: HOLLAND_VILLAGE_ADDRESS,
    // The outlet from its storefront inwards, then the building last.
    photo: images.outlets.hollandVillageGallery[0],
    more: [images.outlets.hollandVillage, ...images.outlets.hollandVillageGallery.slice(1)],
    map: images.outlets.maps.hollandVillage,
    labels: [
      "Storefront",
      "Reception",
      "Waiting lounge",
      "Styling floor",
      "Consultation room",
      "Basin room",
      "Private room",
      "The building",
    ],
    focus: [
      // The whole shopfront, from the wall above its lit sign to the floor
      // (the photo has wall added above the sign for the outlet page's
      // hero; the gallery is framed below most of it).
      { wide: "50% 88%", tall: "50% 50%" },
      // The desk and the sign above it; on phones, the desk.
      { wide: "50% 52%", tall: "38% 50%" },
      // The KOMO name on the wall and the armchairs beneath it.
      { wide: "50% 40%" },
      {},
      // The consultation room: the desk, the screen and the orchid.
      {},
      {},
      {},
      // The building.
      {},
    ],
    actions: [
      { label: "Get directions", href: HOLLAND_VILLAGE_MAP_URL, external: true, pin: true },
      // The outlet's own page (the owner, 8 December 2026), worded as on
      // the Locations cards (src/content/locationsPage.ts).
      {
        label: "Explore One Holland Village",
        href: "/locations/one-holland-village/",
        primary: true,
      },
    ],
    intro:
      "Nestled within the vibrant Holland Village neighbourhood, our One Holland Village outlet offers a relaxing environment for personalised head spa experiences, professional scalp analysis and scalp and hair wellness.",
    routes: [
      {
        by: "By MRT",
        summary: "Holland Village MRT, Exit B. Allow three to five minutes to walk to the mall.",
        text: "Holland Village MRT Station (CC21), Circle Line. Recommended exit: Exit B. Approximately 3–5 minutes’ walk to the mall. Follow the pedestrian route towards Lorong Liput and One Holland Village, then proceed to Level 3.",
      },
      {
        by: "By Bus",
        text: "Holland Village (11261) and Opposite Holland Village (11269). Both are within walking distance of the mall.",
      },
      {
        by: "By Car & Parking",
        text: "Parking is available within One Holland Village. For driving and car park access, use the mall’s navigation address: 9A Holland Drive, Singapore 278942. Take the mall lift to Level 3 and proceed to unit #03-11. Prevailing mall parking charges apply.",
      },
      {
        by: "By Taxi & Private Hire",
        text: "Set your destination to One Holland Village. Alight at the designated drop-off point and proceed to Level 3.",
      },
      {
        by: "On Foot",
        text: "One Holland Village is near Holland Village Market & Food Centre, Lorong Mambong and Lorong Liput. Follow the pedestrian walkways towards the mall and take the lift or escalator to Level 3.",
      },
    ],
  },
  {
    id: "greatWorld",
    name: "Great World · Coming soon",
    text: "Our Great World studio is coming soon. Until then, visit us at LANDMARK Orchard or One Holland Village.",
    // The building: the outlet itself is not yet open.
    photo: images.outlets.greatWorld,
    map: images.outlets.maps.greatWorld,
    labels: ["The building"],
    focus: [
      // The mall's name on the facade.
      { wide: "50% 48%", tall: "48% 50%" },
    ],
    actions: [],
    intro:
      "Our Great World studio is coming soon. Until then, visit us at LANDMARK Orchard or One Holland Village.",
    routes: [],
  },
];

export const outletById = (id: OutletId) => outlets.find((outlet) => outlet.id === id)!;

// The Chinese site (src/content/i18n.ts).
localise({ ORCHARD_MAP_URL, HOLLAND_VILLAGE_MAP_URL, outletGallery, outlets, outletById });
