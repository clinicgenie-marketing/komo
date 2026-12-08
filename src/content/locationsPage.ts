/**
 * /locations/ (P017, Phase 02): the outlet directory.
 *
 * PAGE COPY (heading, introduction, help and travel panels) is provisional,
 * from docs/content/phase 02/P017_Locations_r1.1.md.
 *
 * OUTLET FACTS follow "KOMO Wellness Singapore: Outlet Locations & Getting
 * Here | Website Content" (supplied 6 Dec 2026): names, introductions,
 * addresses, "Getting here" rows and Google Maps links, shared with the
 * homepage through src/content/outlets.ts. That document supersedes P017's
 * outlet naming ("Wheelock Place" is now LANDMARK Orchard) and lists Great
 * World as coming soon.
 *
 * Orchard's WhatsApp number is from the contact sheet (6 Dec 2026, matching
 * the official Linktree link). The sheet's other numbers are marked "Check"
 * and appear only in the review notes (src/content/contact.ts). No opening
 * hours or telephone numbers are in the project: they stay under `awaiting`,
 * shown as review notes, never as invented details.
 */
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { images, type ImageSlot } from "@/content/images";
import { HOLLAND_VILLAGE_MAP_URL, ORCHARD_MAP_URL, outletById } from "@/content/outlets";

const orchard = outletById("orchard");
const hollandVillage = outletById("hollandVillage");
const greatWorld = outletById("greatWorld");

export type LocationOutlet = {
  id: string;
  name: string;
  /** "KOMO Wellness – …", as the location document heads each outlet. */
  title: string;
  /** Shown beside the name: "Coming soon". */
  status?: string;
  /** The outlet's supplied introduction. */
  intro: string;
  /** Address lines as supplied; none until an address is. */
  address: string[];
  /** A supplied note beneath the address. */
  addressNote?: string;
  /** Supplied "Getting here" rows; none until supplied. */
  routes: readonly { by: string; text: string }[];
  /** A photograph that shows this outlet itself; `null` shows a neutral
      placeholder until one is supplied. */
  photo: ImageSlot | null;
  /** Crop of the photograph in the card's frame (CSS object-position). */
  focus?: string;
  /** P017's operating flag: approved for a public listing. */
  approved: boolean;
  /** A verified, monitored WhatsApp number: shown and linked on the card. */
  whatsapp?: { display: string; href: string };
  /** Details still to be confirmed (shown as a review note in the preview). */
  awaiting: string[];
  /** The supplied Google Maps link. */
  directions: string | null;
  /** The outlet's own page (Phase 03). */
  detail: { label: string; href: string };
};

export const locationOutlets: LocationOutlet[] = [
  {
    id: "landmark-orchard",
    name: "LANDMARK Orchard",
    title: "KOMO Wellness – LANDMARK Orchard",
    intro: orchard.intro,
    address: ["501 Orchard Road, #03-03A", "LANDMARK Orchard, Singapore 238880"],
    addressNote: "Formerly known as Wheelock Place.",
    photo: images.outlets.orchard,
    focus: "50% 45%",
    approved: true,
    whatsapp: { display: "+65 8087 7376", href: `https://wa.me/${ORCHARD_WHATSAPP}` },
    routes: orchard.routes,
    awaiting: [
      "Opening hours",
      "Telephone",
      "Second WhatsApp number supplied (9051 4555): confirm before listing",
    ],
    directions: ORCHARD_MAP_URL,
    // Destination kept from the CTA map until the outlet pages (Phase 03)
    // settle their addresses.
    detail: { label: "View LANDMARK Orchard", href: "/locations/wheelock-place/" },
  },
  {
    id: "one-holland-village",
    name: "One Holland Village",
    title: "KOMO Wellness – One Holland Village",
    intro: hollandVillage.intro,
    address: ["7 Holland Village Way, #03-11", "One Holland Village, Singapore 275748"],
    photo: images.outlets.hollandVillage,
    focus: "50% 55%",
    approved: true,
    routes: hollandVillage.routes,
    awaiting: [
      "Opening hours",
      "Telephone",
      "WhatsApp supplied (8275 9988): confirm it is active and monitored",
    ],
    directions: HOLLAND_VILLAGE_MAP_URL,
    detail: { label: "View One Holland Village", href: "/locations/holland-village/" },
  },
  {
    id: "great-world",
    name: "Great World",
    title: "KOMO Wellness – Great World",
    status: "Coming soon",
    intro: greatWorld.intro,
    address: [],
    // The building: the outlet itself is not yet open.
    photo: images.outlets.greatWorld,
    approved: true,
    routes: [],
    awaiting: [
      "Opening date",
      "Address",
      "WhatsApp supplied (8259 6681): confirm it is active and monitored",
    ],
    directions: null,
    detail: { label: "View Great World", href: "/locations/great-world/" },
  },
];

export const locationsPage = {
  h1: "Find your KOMO outlet",
  intro: {
    heading: "Choose where you would like to visit",
    body: "Select an outlet to view its address and visit information. Check that your preferred service and appointment time are available before travelling.",
    /** The opening photograph: the Holland Village styling floor. */
    image: images.outlets.hollandVillage,
    focus: "50% 58%",
  },
  outletsLabel: "KOMO outlets",
  card: {
    address: "Address",
    whatsapp: "WhatsApp",
    gettingHere: "Getting here",
    directions: "Get directions",
    /** Placeholder frame, where no photograph of the outlet exists yet. */
    photoMissing: "Outlet photograph to be supplied",
    /** Internal review labels: never public copy. */
    held: "Held for review, not for public listing",
    awaiting: "Awaiting confirmation",
  },
  help: {
    heading: "Need help choosing an outlet?",
    body: "Use the visit form and select “Help me choose”. Tell us the service you are interested in and the area that would be convenient for you.",
    action: { label: "Request a visit", href: "/first-visit/#visit-form" },
  },
  travel: {
    heading: "Before you travel",
    checks: [
      "The outlet has confirmed your appointment: the date, time and service.",
      "If you need information about step free access or other arrangements, ask before your visit.",
    ],
    link: { label: "Plan your first visit", href: "/first-visit/" },
  },
};
