import { localise } from "./i18n";

/**
 * KOMO around the world: the About page's globe, before the close (the
 * owner, 21 December 2026). KOMO is in each of these five countries; the
 * pin sits on the city the owner's own map marks. Each country's line is a
 * first draft until the owner supplies the details.
 *
 * `label` is where the country's name sits, from its pin, in px on a
 * 640px globe (scaled with the globe): the Southeast Asian pins are close
 * together, so their names fan out on fine lines, as on the owner's map.
 */
export type KomoPlace = {
  id: string;
  name: string;
  line: string;
  /** Latitude, longitude. */
  location: [number, number];
  label: [number, number];
};

export const komoWorld = {
  heading: "KOMO around the world",
  lead: "KOMO cares for scalps and hair in five countries, from Brazil to Southeast Asia. In Singapore, you’ll find us at LANDMARK Orchard and One Holland Village.",
  places: [
    {
      id: "singapore",
      name: "Singapore",
      line: "KOMO’s Global HQ, with our studios at LANDMARK Orchard and One Holland Village.",
      location: [1.3521, 103.8198],
      label: [-46, 100],
    },
    {
      id: "malaysia",
      name: "Malaysia",
      line: "Part of the KOMO family in Southeast Asia.",
      location: [3.139, 101.6869],
      label: [-128, 34],
    },
    {
      id: "thailand",
      name: "Thailand",
      line: "Part of the KOMO family in Southeast Asia.",
      location: [13.7563, 100.5018],
      label: [-104, -64],
    },
    {
      id: "indonesia",
      name: "Indonesia",
      line: "Part of the KOMO family in Southeast Asia.",
      location: [-6.2088, 106.8456],
      label: [118, 18],
    },
    {
      id: "brazil",
      name: "Brazil",
      line: "Part of the KOMO family in South America.",
      location: [-23.5505, -46.6333],
      label: [0, -84],
    },
  ] as KomoPlace[],
};

// The Chinese site (src/content/i18n.ts).
localise({ komoWorld });
