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
      "Treatment Scalp Care.png",
      "A KOMO therapist misting a guest's scalp as she rests with her eyes closed",
    ),
    // Also the Deep Scalp Care treatment (Section 02).
    advanced: komo(
      "Deep scalp care.png",
      "A KOMO therapist applies scalp essence along a guest's parting with a fine airbrush",
    ),
    // Water meeting the scalp: the supplied hero photograph, cropped close.
    waterfall: komo(
      "placeholders/hero-1.png",
      "Water falls onto a guest's hairline as she rests at the basin",
    ),
    meridian: komo(
      "placeholders/meridian-hydro-restoring-scalp-spa.png",
      "A KOMO therapist working along a guest's scalp during the Meridian Hydro Restoring Scalp Spa",
    ),
  },

  // 05 Your first visit
  mirror: {
    parting: komo(
      "KOMO Scalp Consultation in Warm Spa Clinic.png",
      "A KOMO consultant holds a scalp camera to a guest's parting, the close-up shown on a screen beside them",
    ),
    imaging: komo(
      "KOMO Scalp Analysis Workstation.png",
      "KOMO's scalp analysis screen, showing a magnified scalp image beside its findings",
    ),
    discussion: komo(
      "Luxury KOMO Spa Consultation.png",
      "A KOMO consultant talking through notes with a guest",
    ),
  },
  basin: {
    // Supplied photograph (replaces the Pexels stand-in basin-basin.jpg).
    basin: komo(
      "placeholders/basin-basin.png",
      "A therapist lathers a guest's hair at the basin as she rests, eyes closed",
    ),
    massage: komo(
      "Luxury KOMO Head Massage.png",
      "A KOMO therapist massages a guest's hairline as she rests under a KOMO eye pillow",
    ),
    care: pexels("basin-care", 3865570, "A rounded gua sha tool used with gentle pressure"),
    // Card 06 and the start of the bottle handover into Section 05.
    treatment: komo(
      "Treatment Scalp Care.png",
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
      "Treatment Scalp Care.png",
      "A KOMO therapist misting a guest's scalp as she rests with her eyes closed",
    ),
  },

  // 07 Visit KOMO
  outlets: {
    orchard: komo(
      "KOMO-orchard.jpg",
      "The KOMO Orchard storefront: the lit KOMO sign above the entrance, the reception desk and arched product shelves on the right, a display screen and planter on the left",
    ),
    greatWorld: pexels("outlet-great-world", 11774389, "A softly lit treatment room"),
    hollandVillage: pexels(
      "outlet-holland-village",
      6899549,
      "A bright treatment room with a single bed",
    ),
  },
} as const;
