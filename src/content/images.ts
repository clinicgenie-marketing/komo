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
import { localise } from "@/content/i18n";
export type ImageSlot = {
  src: string;
  alt: string;
  /** Pexels page for stock placeholders, for licence checks and replacement. */
  source?: string;
  placeholder: boolean;
  /** Where the picture sits in a tighter frame (object-position), for the
      treatment steps; the middle when left out. */
  focus?: string;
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
  // About, Our team (supplied 21 December 2026).
  aboutTeam: komo(
    "about/komo-team.jpg",
    "The KOMO team in their aprons, with two colleagues in black and white, standing together before the reception and its lit shelves of KOMO products",
  ),
  // About, the opening photograph: the Orchard store (the owner, 31
  // December 2026).
  aboutHero: komo(
    "about/orchard-storefront-wide.jpg",
    "The KOMO Orchard storefront: the lit KOMO sign above the entrance, the reception desk and arched product shelves on the right, a display screen and planter on the left",
  ),
  // About, KOMO Philosophy: one photograph for the four pillars (the
  // owner's official set, 31 December 2026).
  aboutPhilosophy: komo(
    "about/philosophy-hair.jpg",
    "A head of long, glossy black hair in profile, strands sweeping across the face against a plain warm backdrop",
  ),
  // About, Why KOMO (the owner's official set, 31 December 2026).
  aboutWhy: komo(
    "about/scalp-care-drops.jpg",
    "A KOMO specialist parts a guest's hair and applies drops of scalp care to the scalp as the guest lies back at the basin in a white towel",
  ),
  // Signature and Advanced Scalp Care, Your session step by step: one
  // photograph per step, in the menu's order (the owner, 22 December 2026).
  // Advanced has a female guest, Signature a male guest.
  steps: {
    advanced: {
      acupressure: komo("steps/advanced/advanced-scalp-acupressure.jpg", "A KOMO specialist works her fingertips through a smiling guest's wet hair at the basin"),
      cleanse: komo("steps/advanced/advanced-double-cleanse.jpg", "A KOMO specialist rinses a guest's long hair with the shower head as she rests at the basin, eyes closed"),
      conditioning: komo("steps/advanced/advanced-conditioning.jpg", "A KOMO specialist works conditioner through a guest's hair at the basin, a towel at her shoulders"),
      blowDry: komo("steps/advanced/advanced-gentle-blow-dry.jpg", "A KOMO specialist blow-dries a guest's long hair before a softly lit round mirror"),
      essence: komo("steps/advanced/advanced-scalp-essence.jpg", "A KOMO specialist sprays scalp essence along a guest's parting as she reclines"),
      massage: komo("steps/advanced/advanced-head-massage.jpg", "A KOMO specialist presses gently at a guest's temples as she rests with a KOMO eye pillow"),
      guaSha: komo("steps/advanced/advanced-scalp-gua-sha.jpg", "A KOMO specialist moves a black gua sha tool across a guest's scalp as she rests in a KOMO eye mask"),
      ampoule: komo("steps/advanced/advanced-ampoule-application.jpg", "An airbrush applies an ampoule along a guest's parting as she rests with a KOMO eye pillow"),
      finishing: komo("steps/advanced/advanced-finishing-touch.jpg", "A KOMO specialist brushes a smiling guest's long waves after her session"),
    },
    // Waterfall (the owner, 23 December 2026: "use these images first");
    // Moisturising Cuticle has its own below, all but aromatherapy.
    waterfall: {
      // Framed from its left edge, so the amber bottle stays in (the owner).
      aromatherapy: {
        ...komo("steps/waterfall/waterfall-aromatherapy.jpg", "A KOMO specialist warms a few drops of aromatic oil between her palms, an amber dropper bottle beside her"),
        focus: "0% 55%",
      },
      acupressure: komo("steps/waterfall/waterfall-scalp-acupressure.jpg", "A KOMO specialist works her fingertips through a guest's curls at the basin"),
      cleanse: komo("steps/waterfall/waterfall-double-cleanse.jpg", "A KOMO specialist rinses a guest's curls with the hand shower at the basin"),
      waterfall: komo("steps/waterfall/waterfall-waterfall-massage.jpg", "Water falls from the KOMO waterfall head onto a guest's curls as a specialist holds a white device to her hair"),
      steam: komo("steps/waterfall/waterfall-warm-steam.jpg", "Warm steam rises around a guest's hair at the basin as she rests with a KOMO eye pillow"),
      blowDry: komo("steps/waterfall/waterfall-gentle-blow-dry.jpg", "A KOMO specialist blow-dries a seated guest's curls"),
      massage: komo("steps/waterfall/waterfall-head-massage.jpg", "A KOMO specialist cradles a guest's head as she rests with a KOMO eye pillow"),
      finishing: komo("steps/waterfall/waterfall-finishing-touch.jpg", "A KOMO specialist combs a seated guest's curls with a wooden brush"),
    },
    // Moisturising Cuticle's own (the owner, 23 December 2026); its
    // aromatherapy step keeps Waterfall's (no guest in it).
    cuticle: {
      acupressure: komo("steps/cuticle/cuticle-scalp-acupressure.jpg", "A KOMO specialist works her fingertips through a guest's wet hair at the basin"),
      cleanse: komo("steps/cuticle/cuticle-double-cleanse.jpg", "A KOMO specialist rinses a guest's long hair with the hand shower as she rests at the basin, eyes closed"),
      moisturising: komo("steps/cuticle/cuticle-moisturising-lengths.jpg", "A KOMO specialist works moisturising care through the lengths of a seated guest's pinned, wet hair"),
      steam: komo("steps/cuticle/cuticle-warm-steam.jpg", "Warm steam rises around a guest's hair at the basin beneath the KOMO water head as she rests with a KOMO eye pillow"),
      blowDry: komo("steps/cuticle/cuticle-gentle-blow-dry.jpg", "A KOMO specialist blow-dries a seated guest's long hair before a softly lit round mirror"),
      massage: komo("steps/cuticle/cuticle-head-massage.jpg", "A KOMO specialist presses gently at a guest's temples as she rests with a KOMO eye pillow"),
      finishing: komo("steps/cuticle/cuticle-finishing-touch.jpg", "A KOMO specialist brushes a seated guest's long auburn hair with a wooden brush"),
    },
    signature: {
      acupressure: komo("steps/signature/signature-scalp-acupressure.jpg", "A KOMO specialist works her fingertips through a male guest's wet hair at the basin"),
      cleanse: komo("steps/signature/signature-double-cleanse.jpg", "Water runs from the shower head over a male guest's hair at the basin"),
      conditioning: komo("steps/signature/signature-conditioning.jpg", "A KOMO specialist works conditioner through a male guest's hair at the basin, a towel at his shoulders"),
      blowDry: komo("steps/signature/signature-gentle-blow-dry.jpg", "A KOMO specialist blow-dries a male guest's hair as he sits in a grey jumper"),
      massage: komo("steps/signature/signature-head-massage.jpg", "A KOMO specialist cradles the side of a male guest's head as he lies back with a KOMO eye pillow"),
      essence: komo("steps/signature/signature-scalp-essence.jpg", "A KOMO specialist sprays scalp essence into a male guest's hair as he reclines"),
      finishing: komo("steps/signature/signature-finishing-touch.jpg", "A KOMO specialist styles a seated male guest's hair at the end of his session"),
    },
  },
  // Advanced Scalp Care, Four ways to start the conversation (the owner, 22
  // December 2026, in place of the consultant with the male guest).
  advancedConversation: komo(
    "steps/advanced/advanced-conversation.jpg",
    "A KOMO specialist talks a guest through KOMO scalp essences on the table between them",
  ),
  // First Visit, How do I arrange my first visit? (the owner's official set,
  // 31 December 2026).
  firstVisitBooking: komo(
    "first-visit/basin-hair-wash.jpg",
    "A guest rests at the wash basin, eyes closed and wrapped in a towel, as two hands wash the hair in a soft lather",
  ),
  // 02 Hero
  // The opening banner's two slides (HeroBanner.tsx): the official
  // photographs, graded, from the owner (31 December 2026).
  banner: {
    opening: komo("scenes/home-hero-wash.jpg", "A guest rests at the basin, eyes closed and smiling, as a KOMO specialist works foam through her long dark hair"),
    approach: komo("scenes/home-hero-waterfall.jpg", "Warm water falls from the waterfall head over a guest's hair as a KOMO specialist holds a massager to her scalp, her eyes closed"),
  },
  hero: {
    // Supplied photograph: water falling on a guest's scalp at the basin.
    first: {
      src: "/images/placeholders/hero-1.jpg",
      alt: "Water falls onto a guest's hair as she rests, eyes closed, at the basin",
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

  // 03 Choose your session (Signature, Advanced, Waterfall, Meridian).
  // The treatment photographs: one per treatment, read wherever that
  // treatment is pictured (the homepage sessions and Orchard trials,
  // /treatments/, /first-visit/, the trial and treatment pages, About and
  // the Relaxation tab). Change a treatment's photograph here only.
  sessions: {
    signature: komo(
      "scenes/concern-oil-balance.jpg",
      "A KOMO specialist mists a male guest's scalp as he rests at the basin, eyes closed",
    ),
    // Also the Deep Scalp Care treatment (Section 02).
    advanced: komo(
      "scenes/deep-scalp-care.png",
      "A KOMO specialist applies scalp essence along a guest's parting with a fine airbrush",
    ),
    // The Advanced Scalp Care page's hero: an ampoule airbrushed along the
    // guest's parting (the owner, 18 December 2026).
    signatureEssences: komo(
      "scenes/signature-essences.jpg",
      "Five KOMO scalp essence bottles on stones: Purifying, Refreshing, Oil Balancing, Soothing and Strengthening",
    ),
    // The six KOMO ampoules (5 ml) on stones with the KOMO gua sha: the
    // Advanced page's gua sha answer (the owner, 21 December 2026; the
    // photograph cropped in a little).
    ampoulesGuaSha: komo(
      "scenes/advanced-ampoules-gua-sha.jpg",
      "Six KOMO ampoules on stones beside a black KOMO gua sha tool",
    ),
    // The six KOMO scalp essences, 100 ml: Products & Ingredients' opening
    // (the owner, 21 December 2026).
    essences100: komo(
      "scenes/scalp-essences-100ml.jpg",
      "Six KOMO scalp essences in a row: Soothing, Purifying, Hydrating, Refreshing, Strengthening and Oil Balancing, 100 ml each",
    ),
    // The same six, cropped close: Signature's "six options" (the owner,
    // 21 December 2026).
    essences100Close: komo(
      "scenes/scalp-essences-100ml-close.jpg",
      "Six KOMO scalp essences in a row: Soothing, Purifying, Hydrating, Refreshing, Strengthening and Oil Balancing, 100 ml each",
    ),
    advancedHero: komo(
      "scenes/advanced-hero.jpg",
      "A KOMO specialist airbrushes an ampoule along a smiling guest's parting",
    ),
    // The Signature treatment page's hero: the male guest, essence misted.
    signatureHero: komo(
      "scenes/signature-hero.jpg",
      "A KOMO specialist mists Scalp Balancing Essence onto a male guest's hair as he reclines, eyes closed",
    ),
    // The treatment pages' conversation photograph.
    consideredCare: komo(
      "scenes/considered-care-products.jpg",
      "A KOMO specialist talks a guest through two KOMO shampoos on the table between them",
    ),
    // /first-visit/ Before your first visit (the owner's official set, 31
    // December 2026).
    beforeFirstVisit: komo(
      "first-visit/scalp-care-chair.jpg",
      "A KOMO specialist mists an essence onto a guest's scalp with a spray pen as the guest lies back in a cream treatment chair",
    ),
    // Every Waterfall photograph on the site, the Waterfall page's hero
    // included (the owner, 8 December 2026).
    // Supplied 9 December 2026.
    waterfall: komo(
      "scenes/waterfall-hero.jpg",
      "Warm water falls from the KOMO waterfall head onto a guest's dark curly hair as she rests at the basin in a white robe, eyes closed",
    ),
    // The three first visit trials' circles (orchardTrials.ts): the official
    // photographs, graded, from the owner (31 December 2026).
    trialWaterfall: komo(
      "scenes/first-visit-waterfall.jpg",
      "Water falls from the waterfall head over a guest's hair as a KOMO specialist holds a massager to her scalp, a KOMO eye mask over her eyes",
    ),
    trialAdvanced: komo(
      "scenes/first-visit-advanced.jpg",
      "A KOMO specialist airbrushes an ampoule through a guest's long dark hair as she looks down, smiling",
    ),
    trialMoisturisingCuticle: komo(
      "scenes/first-visit-moisturising-cuticle.jpg",
      "A KOMO specialist works through a guest's damp curls with both hands, a towel around her shoulders",
    ),
    // The Waterfall page's second photograph: the same moment, closer.
    // Also Waterfall's thumbnail on /treatments/ (the owner, 10 December
    // 2026).
    waterfallCloseup: komo(
      "scenes/waterfall-closeup.jpg",
      "A close view of warm water falling from the KOMO waterfall head over a guest's curls at the basin",
    ),
    // The basin wash without lather: hands working through damp curls.
    // Moisturising Cuticle's thumbnail (the owner, 10 December 2026):
    // hands working through her damp curls, seated at the mirror. The
    // file is the supplied photograph cropped square around her hair and
    // the hands (about 1.4x closer), so the thumbnails show them large.
    moisturisingCuticleThumb: komo(
      "scenes/trial-moisturising-cuticle-thumb.jpg",
      "A KOMO specialist works through a guest's damp curls with both hands as she sits before a round lit mirror, a towel over her shoulders",
    ),
    // The Moisturising Cuticle page's hero (the owner, 10 December 2026):
    // the thumbnail's photograph, whole.
    moisturisingCuticleHero: komo(
      "scenes/moisturising-cuticle-hero.jpg",
      "A KOMO specialist works through a guest's damp curls with both hands as she sits before a round lit mirror, a towel over her shoulders",
    ),
    moisturisingCuticle: komo(
      "scenes/trial-moisturising-cuticle.jpg",
      "A KOMO specialist works treatment through a guest's damp curls at the basin as she rests, eyes closed, wrapped in a white towel",
    ),
    meridian: komo(
      "scenes/meridian-gua-sha.jpg",
      "A KOMO specialist draws a gua sha tool along a guest's hairline as she rests under a KOMO eye pillow",
    ),
  },

  // 05 Your first visit
  mirror: {
    // The same scene with the male guest: the Signature page only.
    partingMale: komo(
      "scenes/scalp-consultation-male.jpg",
      "A KOMO specialist holds a scalp camera to a seated male guest's hair, the magnified scalp image on a screen beside them",
    ),
    // The Care Journey's Scanning photograph (journey.scanning): one file
    // for the scene (the earlier render, scalp-consultation.png, was
    // removed with the update of 11 December 2026).
    parting: komo(
      "scenes/first-look-scanning.jpg",
      "A KOMO specialist holds a scalp camera to a guest's parting, the close-up shown on a screen beside them",
    ),
    imaging: komo(
      "scenes/scalp-analysis-workstation.png",
      "KOMO's AI Scalp & Hair Analysis screen on a desk, showing a magnified scalp image beside its findings, with a hair follicle chart on the wall behind",
    ),
    // Waterfall's and Moisturising Cuticle's own consultation photographs
    // (the owner, 23 December 2026): the scalp camera for A closer look at
    // your scalp, the tablet for How much time should I allow?. Waterfall's
    // guest has dark curls, Cuticle's long, highlighted waves.
    scanningWaterfall: komo(
      "scenes/scalp-consultation-waterfall.jpg",
      "A KOMO specialist holds a scalp camera to a curly-haired guest's crown, the magnified scalp image on a screen beside them",
    ),
    scanningCuticle: komo(
      "scenes/scalp-consultation-cuticle.jpg",
      "A KOMO specialist holds a scalp camera to a long-haired guest's crown, the magnified scalp image on a screen beside them",
    ),
    tabletWaterfall: komo(
      "scenes/time-discussion-waterfall.jpg",
      "A KOMO specialist shows a curly-haired guest her scalp image on a tablet, beside a tall green plant",
    ),
    // Signature's (the owner, 23 December 2026): the male guest.
    tabletSignature: komo(
      "scenes/time-discussion-signature.jpg",
      "A KOMO specialist shows a male guest his scalp image on a tablet, beside a tall green plant",
    ),
    // Moisturising Cuticle's A closer look at your scalp (the owner, 23
    // December 2026, after the swap with Advanced).
    scanningMoisturising: komo(
      "scenes/scalp-consultation-moisturising.jpg",
      "A KOMO specialist holds the scalp camera to a seated guest's long auburn hair as her scalp shows on the screen at the analysis desk",
    ),
    tabletCuticle: komo(
      "scenes/time-discussion-cuticle.jpg",
      "A KOMO specialist shows a long-haired guest her scalp image on a tablet, beside a tall green plant",
    ),
    // The Care Journey's Discussion photograph (journey.discussion): one
    // file for the scene.
    discussion: komo(
      "scenes/first-look-discussion.jpg",
      "A KOMO specialist sits with a guest as she writes on a tablet, among green plants",
    ),
  },
  basin: {
    // Supplied photograph.
    basin: komo(
      "scenes/basin-shampoo.jpg",
      "A specialist lathers a guest's hair at the basin as she rests, eyes closed",
    ),
    massage: komo(
      "scenes/head-massage.jpg",
      "A KOMO specialist massages a guest's hairline as she rests under a KOMO eye pillow",
    ),
    // The Care Journey's Care step (Section 05): journey.care's file.
    care: komo(
      "scenes/first-look-care.jpg",
      "A KOMO specialist mists Scalp Balancing Essence onto a guest's scalp as she reclines, eyes closed",
    ),
    // The start of the bottle handover into Section 05.
    treatment: komo(
      "scenes/scalp-care-treatment.png",
      "A KOMO specialist mists a guest's scalp with Scalp Balancing Essence as she rests",
    ),
  },

  // 05 The KOMO experience: one upright photograph per step, from the
  // owner's official set (31 December 2026). The analysis is a
  // retouched copy: the original's screen shows a guest's name, birth date
  // and telephone number, which must never be published.
  process: {
    consultation: komo(
      "scenes/process-consultation.jpg",
      "A KOMO specialist talks a guest through a tablet as they sit together on a cream sofa",
    ),
    analysis: komo(
      "scenes/process-analysis.jpg",
      "A guest looks at the scalp test report on a screen, with its chart of scalp health indicators",
    ),
    plan: komo(
      "scenes/process-plan.jpg",
      "A guest fills in the KOMO scalp and hair profile on a green clipboard",
    ),
    treatment: komo(
      "scenes/process-treatment.jpg",
      "Warm water falls over a guest's hair as a KOMO specialist holds a massager to her scalp, a KOMO eye mask over her eyes",
    ),
    service: komo(
      "scenes/process-service.jpg",
      "A specialist mists an ampoule along a guest's parting with a fine spray pen",
    ),
    followUp: komo(
      "scenes/process-follow-up.jpg",
      "KOMO Scalp Oil Balancing Essence is sprayed onto a guest's scalp as she rests, eyes closed",
    ),
  },

  // The homepage's "A closer look at your scalp" and "Make yourself
  // comfortable" (the owner, 31 December 2026). The report is the same
  // retouched copy as process.analysis, wider: never the original.
  homeNotes: {
    report: komo(
      "scenes/scalp-report-wide.jpg",
      "A guest looks at the scalp test report on a screen as a hand shows a model of the scalp beside it",
    ),
    massage: komo(
      "scenes/basin-head-massage.jpg",
      "A guest smiles, eyes closed, at the wash basin as two hands massage the scalp, a candle glowing beside them",
    ),
  },

  // The earlier first-visit photographs, wide (other pages use them).
  journey: {
    scanning: komo(
      "scenes/first-look-scanning.jpg",
      "A KOMO specialist holds a scalp camera to a seated guest's hair, the close-up on a screen beside them under a lit chart of scalp concerns",
    ),
    imaging: komo(
      "scenes/first-look-imaging.jpg",
      "A KOMO specialist shows a seated guest a magnified image of her scalp on a tablet, beside a tall palm",
    ),
    discussion: komo(
      "scenes/first-look-discussion.jpg",
      "A KOMO specialist leans in beside a guest as she writes on a tablet, among green plants and white flowers",
    ),
    cleansing: komo(
      "scenes/first-look-cleansing.jpg",
      "A KOMO specialist lathers a guest's hair at the basin as she rests in a white robe, eyes closed",
    ),
    massage: komo(
      "scenes/first-look-massage.jpg",
      "A KOMO specialist draws a gua sha tool through a guest's hair as she rests under a KOMO eye pillow",
    ),
    care: komo(
      "scenes/first-look-care.jpg",
      "A KOMO specialist mists Scalp Balancing Essence onto a guest's scalp as she reclines, eyes closed",
    ),
  },

  // 02 What brings you to KOMO?: photographs of this section's own.
  concerns: {
    // The problem each of the first four tabs opens on (public/images/
    // ALL NEW IMAGES/conditions; oily roots and flaky scalp from
    // public/images/11 dec update, 11 December 2026; oily roots replaced by
    // the owner's café photograph, 11 December 2026, its colour unaltered,
    // the background behind her blurred a little more (a hand-traced,
    // feathered outline keeps her, her chair, the table and cup sharp). Its
    // source is 1152px wide).
    problemOily: komo(
      "scenes/problem-oily-roots.jpg",
      "A young woman in a cream suit sits at a café table with a coffee, one hand combing through her hair",
    ),
    // The same café scene in the owner's new photograph (17 December 2026:
    // a deep green top under the cream suit), for the oil balance tab of
    // "What brings you to KOMO?" (concernDiscovery.ts). 1152px wide.
    problemOilyGreen: komo(
      "scenes/problem-oily-roots-green.jpg",
      "A young woman in a cream suit sits at a café table, one hand combing through her hair",
    ),
    problemFlaky: komo(
      "scenes/problem-flaky-scalp.jpg",
      "A man looks down at white flakes on the shoulder of his dark green shirt",
    ),
    problemParting: komo(
      "scenes/problem-parting.jpg",
      "A woman in a sage vest top parts her hair at a round mirror with both hands, worried by how wide her parting looks",
    ),
    problemDryEnds: komo(
      "scenes/problem-dry-ends.jpg",
      "A woman in a bathrobe, her hair still wet from the shower, frowns at the dry ends between her fingers",
    ),
    // The owner's photographs for Sensitivity and Greying (30 December
    // 2026), "What have you noticed lately?" (concernDiscovery.ts).
    sensitivity: komo(
      "scenes/concern-sensitivity.jpg",
      "A man in a linen shirt sits at the wheel of his car, one hand at his scalp as he looks up at the mirror",
    ),
    greying: komo(
      "scenes/concern-greying.jpg",
      "A woman with silver strands through her long dark hair smiles on a city street, a camera in her hands",
    ),
    hairChanges: komo(
      "scenes/concern-hair-changes.jpg",
      "A KOMO specialist applies scalp essence along a guest's parting with a fine airbrush",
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
      "A KOMO specialist misting a guest's scalp as she rests with her eyes closed",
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
        "The consultation room at KOMO Orchard: a cream chair at an oak desk with an AI Scalp & Hair Analysis screen, beneath a lit chart of scalp and hair concerns",
      ),
      komo(
        "location/orchard/komo-orchard-basin-room.jpg",
        "The basin room at KOMO Orchard: cream reclining basin beds with rolled grey towels, shelves of white towels and an arched doorway beyond",
      ),
      komo(
        "location/orchard/komo-orchard-private-room.jpg",
        "A private room at KOMO Orchard: a cream styling chair before a round backlit mirror and oak counter, beside a reclining basin bed on a softly lit oak platform",
      ),
      // The dressing table (supplied 10 December 2026).
      komo(
        "location/orchard/komo-orchard-vanity.jpg",
        "The vanity at KOMO Orchard: a cream chair at an oak dressing table beneath a round backlit mirror, with a hairdryer, styling products and a vase of greenery",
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
    // The outlet pages' arrival maps ("Getting here"): drawn to scale from
    // OpenStreetMap street data in the supplied maps' manner, square
    // (scripts/arrival-maps.py). The page places the MRT exit, the bus
    // stop, the taxi point and the car park on them.
    arrivalMaps: {
      orchard: komo(
        "location/orchard/komo-orchard-arrival-map.png",
        "A street map: KOMO marked at LANDMARK Orchard, on the corner of Orchard Road and Paterson Road, with Angullia Park on its other side, Orchard Boulevard behind it and ION Orchard across Paterson Road",
      ),
      hollandVillage: komo(
        "location/holland-village/komo-holland-village-arrival-map.png",
        "A street map: KOMO marked at One Holland Village, beside Holland Village Way, with Holland Road to the north, Lorong Mambong and Lorong Liput to the east and Holland Avenue beyond them",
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
        "location/holland-village/komo-holland-village-reception.jpg",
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
      // The consultation room (supplied 10 December 2026).
      komo(
        "location/holland-village/komo-holland-village-consultation-room.jpg",
        "The consultation room at KOMO Holland Village: a cream chair at an oak desk with an AI Scalp & Hair Analysis screen and a white orchid, beside lit shelves of KOMO products",
      ),
      komo(
        "location/holland-village/komo-holland-village-basin-room.jpg",
        "The basin room at KOMO Holland Village: cream reclining basin beds with rolled grey towels, and the styling floor beyond",
      ),
      komo(
        "location/holland-village/komo-holland-village-private-room.jpg",
        "A private room at KOMO Holland Village: a cream reclining basin bed with a rolled grey towel, a plant by the window and a styling chair beyond",
      ),
    ],
  },

  about: {
    // /about/, scalp imaging (The Connected Observation V1.0, 11 December
    // 2026): the two circular details. Each is a square crop of the
    // approved scanning photograph (scenes/first-look-scanning.jpg, 2400px
    // wide), cut at its full resolution so a 200px circle is served a small
    // file of its own: the screen at the consultation desk (500px, from
    // 1565, 330) and the scalp camera in the consultant's hand (560px, from
    // 845, 40). If that photograph is replaced, cut these again.
    lensMonitor: {
      src: "/images/about/lens-monitor.png",
      alt: "A magnified view of hair and scalp on the screen at KOMO's consultation desk",
      placeholder: false,
    },
    lensCamera: {
      src: "/images/about/lens-camera.png",
      alt: "A KOMO specialist holds the scalp camera to the top of a guest's hair",
      placeholder: false,
    },
    // /about/, Our people: the team photograph (supplied 16 December
    // 2026): seven of the team in an outlet corridor, in uniform and
    // aprons, making heart shapes with their hands, all in matching latte-toned
    // masks but the one in front. 1536 by 1024.
    team: {
      src: "/images/about/team.jpg",
      alt: "KOMO's team stand together in a bright store corridor, several in KOMO aprons, making heart shapes with their hands",
      placeholder: false,
    },
    // /about/, the two botanical still lifes that stand on the cream in
    // place of the leaf grounds (the owner, 11 December 2026): cut-outs
    // with a transparent ground, trimmed to their visible edges and
    // otherwise as supplied. Decoration, so their alt text is empty.
    //   beaker  a leafy branch and eucalyptus with a glass beaker and a
    //           KOMO-tagged vial, seen from above (Our philosophy);
    //   bowls   three stacked ceramic bowls and a wooden scoop before
    //           broad leaves and eucalyptus (At the basin).
    botanicalBeaker: { src: "/images/about/botanical-beaker.png", alt: "", placeholder: false },
    botanicalBowls: { src: "/images/about/botanical-bowls.png", alt: "", placeholder: false },
    // A bunch of leaves (no beaker or tag), generated 11 December 2026 at
    // the owner's request in the still lifes' style, for the homepage
    // product range's top-left corner; its stems point up and left.
    botanicalLeaves: { src: "/images/about/botanical-leaves.png", alt: "", placeholder: false },
  },
} as const;

// The Chinese site (src/content/i18n.ts).
localise({ images });
