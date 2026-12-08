/**
 * Homepage image slots, sections 02–07.
 *
 * `placeholder: true` marks Pexels stock (free to use under the Pexels licence,
 * https://www.pexels.com/license/) standing in until the approved KOMO
 * photography arrives. To swap a photo, replace the file or change `src`; every
 * section reads from here. KOMO's own images keep `placeholder: false`.
 * Section 08 portraits are intentionally absent: reviews use supplied,
 * attributable content only.
 */
export type ImageSlot = {
  src: string;
  alt: string;
  /** Pexels page for stock placeholders, for licence checks and replacement. */
  source?: string;
  placeholder: boolean;
};

const pexels = (file: string, id: number, alt: string): ImageSlot => ({
  src: `/images/placeholders/${file}.jpg`,
  alt,
  source: `https://www.pexels.com/photo/${id}/`,
  placeholder: true,
});

const komo = (file: string, alt: string): ImageSlot => ({
  src: `/images/${encodeURI(file)}`,
  alt,
  placeholder: false,
});

export const images = {
  // 02 Hero
  hero: {
    // Supplied photograph: water falling on a guest's scalp at the basin.
    first: {
      src: "/images/placeholders/hero-1.jpg",
      alt: "Water falls onto a guest's hair as she rests, eyes closed, her hair spilling into a round white basin",
      placeholder: false,
    },
    // MISSING ASSET: the same frame before the water falls (same camera,
    // framing and light; dry hair, no water sheet). When supplied, set it here
    // and Section 01 reveals the water over it on the first scroll. Until
    // then the sequence holds on `first`.
    dry: null as ImageSlot | null,
    // Supplied photographs: the same scene at the basin. hero-1 water falling
    // on her hair, hero-2 her hair lathered, hero-3 water over her hairline,
    // facing forward. Same camera, framing and light, so Section 01 can
    // blend them in place.
    second: {
      src: "/images/placeholders/hero-2.jpg",
      alt: "The guest rests at the basin, eyes closed and smiling, her hair lathered with foam",
      placeholder: false,
    },
    third: {
      src: "/images/placeholders/hero-3.jpg",
      alt: "The guest rests at the basin facing forward, eyes closed, as a sheet of water falls over her hairline",
      placeholder: false,
      // The same frame as a short looping film (fixed camera; the water
      // falls and the basin ripples): public/videos/hero-3.mp4. Switched
      // off for now: hero-3 shows the still above. To play the film again,
      // set this back to "/videos/hero-3.mp4" (scrubbed hero only; reduced
      // motion and slow connections keep the still).
      video: null as string | null,
    },
  },

  // 03 Choose your session (Signature, Advanced, Waterfall, Meridian)
  sessions: {
    signature: komo(
      "scenes/scalp-care-treatment.png",
      "A KOMO therapist misting a guest's scalp as she rests with her eyes closed",
    ),
    // Also the Deep Scalp Care treatment (Section 02).
    advanced: komo(
      "scenes/deep-scalp-care.png",
      "A KOMO therapist applies scalp essence along a guest's parting with a fine airbrush",
    ),
    // Water meeting the scalp: the supplied hero photograph, cropped close.
    waterfall: komo(
      "placeholders/hero-1.jpg",
      "Water falls onto a guest's hairline as she rests at the basin",
    ),
    // The Orchard trial collection's Moisturising Cuticle Hair Care
    // (src/content/orchardTrials.ts).
    moisturisingCuticle: komo(
      "scenes/trial-moisturising-cuticle.jpg",
      "A KOMO therapist works treatment through a guest's damp curls at the basin as she rests, eyes closed, wrapped in a white towel",
    ),
    meridian: komo(
      "scenes/meridian-gua-sha.jpg",
      "A KOMO therapist draws a gua sha tool along a guest's hairline as she rests under a KOMO eye pillow",
    ),
  },

  // 05 Your first visit
  mirror: {
    parting: komo(
      "scenes/scalp-consultation.png",
      "A KOMO consultant holds a scalp camera to a guest's parting, the close-up shown on a screen beside them",
    ),
    imaging: komo(
      "scenes/scalp-analysis-workstation.png",
      "KOMO's scalp analysis screen on a desk, showing a magnified scalp image beside its findings, with a hair follicle chart on the wall behind",
    ),
    discussion: komo(
      "scenes/spa-consultation.jpg",
      "A KOMO consultant sits with a guest as she writes on a tablet, among green plants",
    ),
  },
  // The Care Journey's first five steps (Section 05, "From the first look to
  // the finishing touch"): wide photographs of its own (public/images/
  // scenes/journey-*.jpg), so the pages sharing the mirror and basin
  // photographs above keep theirs. The Care step is basin.care.
  journey: {
    scanning: komo(
      "scenes/journey-scanning.jpg",
      "A KOMO consultant holds a scalp scanner to a seated guest's hair, a magnified scalp image on the screen beside them and a chart of scalp concerns on the wall",
    ),
    imaging: komo(
      "scenes/journey-imaging.jpg",
      "KOMO's scalp analysis screen on a desk, showing magnified hair follicles beside its findings, with a follicle structure chart beside it",
    ),
    discussion: komo(
      "scenes/journey-discussion.jpg",
      "A KOMO consultant sits beside a guest as she writes on a tablet, among green plants and white flowers",
    ),
    cleansing: komo(
      "scenes/journey-cleansing.jpg",
      "A KOMO therapist lathers a guest's hair at the basin as she reclines, eyes closed, against an oak wall",
    ),
    massage: komo(
      "scenes/journey-massage.jpg",
      "A KOMO therapist massages a guest's head as she rests under a KOMO eye pillow",
    ),
  },
  basin: {
    // Supplied photograph.
    basin: komo(
      "scenes/basin-shampoo.jpg",
      "A therapist lathers a guest's hair at the basin as she rests, eyes closed",
    ),
    massage: komo(
      "scenes/head-massage.jpg",
      "A KOMO therapist massages a guest's hairline as she rests under a KOMO eye pillow",
    ),
    // The Care Journey's Care step (Section 05).
    care: komo(
      "scenes/journey-care.jpg",
      "A KOMO therapist mists scalp essence from a green KOMO bottle onto a guest's hair as she reclines, eyes closed",
    ),
    // The start of the bottle handover into Section 05.
    treatment: komo(
      "scenes/scalp-care-treatment.png",
      "A KOMO therapist mists a guest's scalp with Scalp Balancing Essence as she rests",
    ),
  },

  // 02 What brings you to KOMO?: photographs of this section's own.
  concerns: {
    // The problem each of the first four tabs opens on (public/images/
    // ALL NEW IMAGES/conditions).
    problemOily: komo(
      "scenes/problem-oily-roots.jpg",
      "A woman in an office lanyard touches her roots outdoors at lunchtime, frowning at how oily her hair feels",
    ),
    problemFlaky: komo(
      "scenes/problem-flaky-scalp.jpg",
      "A man in an office looks down at flakes on the shoulder of his black shirt",
    ),
    problemParting: komo(
      "scenes/problem-parting.jpg",
      "A woman at the bathroom mirror parts her hair with both hands, worried by how her parting looks",
    ),
    problemDryEnds: komo(
      "scenes/problem-dry-ends.jpg",
      "A woman in a bathrobe holds the dry, frizzy ends of her long hair between her fingers",
    ),
    oilBalance: komo(
      "scenes/concern-oil-balance.jpg",
      "A KOMO therapist mists a male guest's scalp as he rests at the basin, eyes closed",
    ),
    hairChanges: komo(
      "scenes/concern-hair-changes.jpg",
      "A KOMO therapist applies scalp essence along a guest's parting with a fine airbrush",
    ),
    // The Waterfall service on the Relaxation tab.
    relaxationWaterfall: komo(
      "scenes/concern-relaxation-waterfall.jpg",
      "Warm water from a rain shower head falls over a guest's curly hair as she rests at the basin, eyes closed",
    ),
  },

  // 06 A closer look at the bottle
  product: {
    bottle: pexels("product-bottle", 12563412, "An amber scalp essence bottle with a dropper"),
    // Transparent cut-outs, trimmed to their edges and resized to 900px
    // (sources: public/images/*-transparent.png).
    horseChestnut: komo("ingredients/chestnut.webp", "A horse chestnut seed in its opened shell"),
    avocado: komo("ingredients/avocado.webp", "A halved avocado with its stone"),
    olives: komo("ingredients/olives.webp", "Two green olives on a leafy sprig"),
    myrothamnus: komo("ingredients/myrothamnus.webp", "A sprig of Myrothamnus flabellifolia"),
  },

  // 09 Arrange your visit: background of the right half, under an 80% sage
  // veil (decorative there, so the section gives it empty alt text).
  arrange: {
    procedure: komo(
      "scenes/scalp-care-treatment.png",
      "A KOMO therapist misting a guest's scalp as she rests with her eyes closed",
    ),
  },

  // Brand details.
  brand: {
    // Cropped from brand/komo-folder-cover-original.png (the folder only).
    folder: komo(
      "brand/komo-folder-cover.png",
      "A dark green KOMO folder on an oak table, with “KOMO Scalp & Hair Wellness” in gold lettering",
    ),
  },

  // 07 Visit KOMO
  outlets: {
    orchard: komo(
      "location/orchard/komo-orchard-storefront.png",
      "The KOMO Orchard storefront: the lit KOMO sign above the entrance, the reception desk and arched product shelves on the right, a display screen and planter on the left",
    ),
    // The rest of the Orchard gallery (Section 06), in order.
    orchardGallery: [
      komo(
        "location/orchard/komo-orchard-building-exterior.png",
        "LANDMARK Orchard seen from the street: a stone and green glass facade with the building's name, above planted borders",
      ),
      komo(
        "location/orchard/komo-orchard-waiting-lounge.jpg",
        "The waiting lounge at KOMO Orchard: a low cream sofa and round table among plants, beside lit oak shelves of KOMO products and a screen",
      ),
      komo(
        "location/orchard/komo-orchard-styling-floor.jpg",
        "The styling floor at KOMO Orchard: cream styling chairs facing round backlit mirrors, with white curtains between the oak stations",
      ),
      komo(
        "location/orchard/komo-orchard-consultation-room.jpg",
        "The consultation room at KOMO Orchard: a cream chair at an oak desk with a scalp analysis screen, beneath a lit chart of scalp and hair concerns",
      ),
      komo(
        "location/orchard/komo-orchard-basin-room.png",
        "The basin room at KOMO Orchard: cream reclining basin beds with rolled grey towels, shelves of white towels and an arched doorway beyond",
      ),
      komo(
        "location/orchard/komo-orchard-vanity.png",
        "A private room at KOMO Orchard: a cream styling chair before a round backlit mirror and oak counter, beside a reclining basin bed on a softly lit oak platform",
      ),
    ],
    // Supplied photograph of the building (the outlet is not yet open).
    greatWorld: komo(
      "location/great-world/komo-great-world-building-exterior.png",
      "Great World seen from the street: the mall’s name on a timber and stone facade above a glass canopy and clipped hedges",
    ),
    // Supplied street maps, one per outlet (drawn, not surveyed): shown
    // beside the outlet's address in Section 06.
    maps: {
      orchard: komo(
        "location/orchard/komo-orchard-map.png",
        "A simple street map: KOMO marked at LANDMARK Orchard, between Orchard Road and Orchard Boulevard, with Angullia Park on one side and Paterson Road, ION Orchard and Orchard MRT on the other",
      ),
      hollandVillage: komo(
        "location/holland-village/komo-holland-village-map.png",
        "A simple street map: KOMO marked at One Holland Village, inside the loop of Holland Village Way, with Holland Road, Lorong Mambong, Lorong Liput and Holland Avenue around it",
      ),
      greatWorld: komo(
        "location/great-world/komo-great-world-map.png",
        "A simple street map: KOMO marked at Great World, with River Valley Road, Kim Seng Road, Zion Road, Kim Seng Promenade and Great World MRT around it",
      ),
    },
    // Supplied photograph of the outlet itself (public/images/location/).
    hollandVillage: komo(
      "location/holland-village/komo-holland-village-storefront.jpg",
      "The KOMO Holland Village storefront: sage green frames, the lit KOMO sign above glass doors, a product display in the window and a screen beside the entrance",
    ),
    // The rest of the Holland Village gallery (Section 06), in order.
    hollandVillageGallery: [
      komo(
        "location/holland-village/komo-holland-village-building-exterior.jpg",
        "One Holland Village: the open courtyard beneath the HOLLAND VILLAGE sign, terraces of shops and restaurants on either side and planted balconies above",
      ),
      komo(
        "location/holland-village/komo-holland-village-reception.png",
        "The reception at KOMO Holland Village: a rounded stone desk beneath the lit KOMO sign, beside arched alcoves holding a screen and KOMO products",
      ),
      komo(
        "location/holland-village/komo-holland-village-waiting-lounge.jpg",
        "The waiting lounge at KOMO Holland Village: cream and olive armchairs and a round white table with flowers, beside lit oak shelves of KOMO products and the KOMO name on a white wall",
      ),
      komo(
        "location/holland-village/komo-holland-village-styling-floor.jpg",
        "The styling floor at KOMO Holland Village: cream styling chairs facing round backlit mirrors beneath curved white ceiling panels, with a sage green wall beyond",
      ),
      komo(
        "location/holland-village/komo-holland-village-basin-room.png",
        "The basin room at KOMO Holland Village: cream reclining basin beds with rolled grey towels, and the styling floor beyond",
      ),
      komo(
        "location/holland-village/komo-holland-village-private-room.png",
        "A private room at KOMO Holland Village: a cream reclining basin bed with a rolled grey towel, a plant by the window and a styling chair beyond",
      ),
    ],
  },
} as const;
