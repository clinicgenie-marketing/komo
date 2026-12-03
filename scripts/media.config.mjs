/**
 * KOMO media pipeline: which images get responsive derivatives, and how.
 * Run `pnpm media` after adding or replacing a photograph. Full guide:
 * KOMO_MEDIA_OPTIMISATION.md.
 *
 * Originals in public/ are never modified. Derivatives go to public/media/
 * with a content hash in the name (safe to cache forever) and are listed in
 * src/content/media.json, which the site reads through src/lib/media.ts.
 */

/**
 * Quality profiles. WebP quality is tuned per kind of photograph rather than
 * one setting for everything: faces, hair and water keep fine texture;
 * product labels keep crisp lettering (higher quality, sharp-YUV
 * chroma subsampling); everything
 * else can go a little lower without visible loss.
 */
export const profiles = {
  // Full-bleed hero frames: skin, individual hair strands, water and foam.
  hero: { widths: [768, 1024, 1440, 1920, 2560], webp: { quality: 88, effort: 6, smartSubsample: true } },
  // Product photography: label text and packaging must stay readable.
  product: {
    widths: [768, 1024, 1440, 1920, 2560],
    webp: { quality: 88, effort: 6, smartSubsample: true },
  },
  // Section photography shown full-bleed (treatment scenes, outlets).
  scene: { widths: [480, 768, 1024, 1440, 1920], webp: { quality: 82, effort: 6, smartSubsample: true } },
  // Small square thumbnails (Hero 3's scalp concern close-ups, about 112px
  // drawn: 1x, 2x and 3x), plus 560 and 880 for the photograph filling its
  // card on hover (about 420px drawn).
  thumb: { widths: [128, 224, 336, 560, 880], webp: { quality: 82, effort: 6, smartSubsample: true } },
  // Photography shown at card or column size.
  card: { widths: [480, 768, 1024, 1440], webp: { quality: 82, effort: 6, smartSubsample: true } },
};

/**
 * Sources, as the site references them (paths under public/). Widths larger
 * than the original are skipped; the original width is always included as
 * the top candidate when it is smaller than the profile's largest width.
 * `preload` writes a <link rel="preload"> for the first screen into
 * index.html (only the opening hero frame should have it).
 */
export const sources = [
  // 01 Hero: hero-1 is the first screen (LCP); hero-2 and hero-3 follow.
  {
    src: "/images/placeholders/hero-1.png",
    profile: "hero",
    preload: {
      sizes: "(orientation: portrait) and (max-width: 1100px) 107vh, (max-aspect-ratio: 16/9) 178vh, 100vw",
    },
  },
  { src: "/images/placeholders/hero-2.png", profile: "hero" },
  { src: "/images/placeholders/hero-3.png", profile: "hero" },

  // 02 Treatments (arches) and 03 sessions (the same photographs full-bleed).
  { src: "/images/Treatment Scalp Care.png", profile: "scene" },
  { src: "/images/Deep scalp care.png", profile: "scene" },
  { src: "/images/Luxury KOMO Head Massage.png", profile: "scene" },

  // 02 Treatments: still of the looping wall film (its poster).
  { src: "/videos/treatments-wall.jpg", profile: "scene" },

  // 04 Product range.
  { src: "/images/KOMO-series-expand.png", profile: "product" },

  // 05 Your first visit.
  { src: "/images/Luxury KOMO Spa Consultation.png", profile: "card" },

  // 01 Hero 3 scalp concern close-ups (small square thumbnails).
  { src: "/images/concerns/oily-itchy-scalp.png", profile: "thumb" },
  { src: "/images/concerns/dry-flaking-scalp.png", profile: "thumb" },
  { src: "/images/concerns/thinning-parting.png", profile: "thumb" },

  // 05 Care Journey: the Basin step.
  { src: "/images/placeholders/basin-basin.png", profile: "card" },

  // 06 Visit KOMO.
  { src: "/images/KOMO-orchard.jpg", profile: "scene" },
];
