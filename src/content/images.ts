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
      src: "/images/placeholders/hero-1.png",
      alt: "Water falls onto a guest's hair as she rests, eyes closed, at the basin",
      placeholder: false,
    },
    // MISSING ASSET: the same frame before the water falls (same camera,
    // framing and light; dry hair, no water sheet). When supplied, set it here
    // and Section 01 reveals the water over it on the first scroll. Until
    // then the sequence holds on `first`.
    dry: null as ImageSlot | null,
    // Supplied photographs: the same scene, the guest turning towards the
    // camera. hero-1 profile, hero-2 three-quarter, hero-3 facing forward.
    // Same camera, framing and light, so Section 01 can blend them in place.
    second: {
      src: "/images/placeholders/hero-2.png",
      alt: "The guest turns slightly towards the camera, eyes closed, as water falls over her hair into the basin",
      placeholder: false,
    },
    third: {
      src: "/images/placeholders/hero-3.png",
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
      "placeholders/hero-1.png",
      "Water falls onto a guest's hairline as she rests at the basin",
    ),
    meridian: komo(
      "scenes/meridian-gua-sha.jpg",
      "A KOMO therapist draws a gua sha tool along a guest's hairline as she rests under a KOMO eye pillow",
    ),
  },

  // 05 Your first visit
  mirror: {
    parting: komo(
      "scenes/scalp-consultation.jpg",
      "A KOMO consultant holds a scalp camera to a guest's parting, the close-up shown on a screen beside them",
    ),
    imaging: komo(
      "scenes/scalp-analysis-workstation.png",
      "KOMO's scalp analysis screen, showing a magnified scalp image beside its findings",
    ),
    discussion: komo(
      "scenes/spa-consultation.jpg",
      "A KOMO consultant sits with a guest as she writes on a tablet, among green plants",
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
    care: pexels("basin-care", 3865570, "A rounded gua sha tool used with gentle pressure"),
    // Card 06 and the start of the bottle handover into Section 05.
    treatment: komo(
      "scenes/scalp-care-treatment.png",
      "A KOMO therapist mists a guest's scalp with Scalp Balancing Essence as she rests",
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
      "location/orchard/komo-orchard-storefront.jpg",
      "The KOMO Orchard storefront: the lit KOMO sign above the entrance, the reception desk and arched product shelves on the right, a display screen and planter on the left",
    ),
    // The rest of the Orchard gallery (Section 06), in order.
    orchardGallery: [
      komo(
        "location/orchard/komo-orchard-styling-floor.png",
        "The styling floor at KOMO Orchard: cream styling chairs facing round backlit mirrors, with white curtains between the oak stations",
      ),
      komo(
        "location/orchard/komo-orchard-basin-room.png",
        "The basin room at KOMO Orchard: cream reclining basin beds with rolled grey towels, shelves of white towels and an arched doorway beyond",
      ),
      komo(
        "location/orchard/komo-orchard-private-room.jpg",
        "A private room at KOMO Orchard: a cream reclining chair with a white towel over its back and a round stool, beside a potted plant and an oak vanity beneath a round backlit mirror",
      ),
      komo(
        "location/orchard/komo-orchard-building-exterior.png",
        "The building that houses KOMO Orchard, seen from the street: a stone and green glass facade above planted borders",
      ),
      komo(
        "location/orchard/komo-orchard-vanity.png",
        "A vanity at KOMO Orchard: a round backlit mirror above an oak counter, a cream chair and a vase of eucalyptus",
      ),
    ],
    // Supplied photograph of the building (the outlet is not yet open).
    greatWorld: komo(
      "location/great-world/komo-great-world-building-exterior.png",
      "Great World seen from the street: the mall’s name on a timber and stone facade above a glass canopy and clipped hedges",
    ),
    // Supplied photograph of the outlet itself (public/images/location/).
    hollandVillage: komo(
      "location/holland-village/komo-holland-village-storefront.jpg",
      "The KOMO Holland Village storefront: sage green frames, the lit KOMO sign above glass doors, a product display in the window and a screen beside the entrance",
    ),
    // The rest of the Holland Village gallery (Section 06), in order.
    hollandVillageGallery: [
      komo(
        "location/holland-village/komo-holland-village-reception.png",
        "The reception at KOMO Holland Village: a rounded stone desk beneath the lit KOMO sign, beside arched alcoves holding a screen and KOMO products",
      ),
      komo(
        "location/holland-village/komo-holland-village-basin-room.png",
        "The basin room at KOMO Holland Village: cream reclining basin beds with rolled grey towels, and the styling floor beyond",
      ),
      komo(
        "location/holland-village/komo-holland-village-vanity.png",
        "A vanity at KOMO Holland Village: a round backlit mirror above an oak counter, a cream chair and a vase of eucalyptus",
      ),
      komo(
        "location/holland-village/komo-holland-village-building-exterior.png",
        "One Holland Village seen from above its courtyard: white terraces with planted edges and a coloured canopy",
      ),
    ],
  },
} as const;
