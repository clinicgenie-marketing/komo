/** 01 Hero — copy for the arrival frame (storyboard Section 01). */
export const hero = {
  /** The page's H1, set in the small eyebrow style above the display line. */
  h1: "Care in Harmony",
  /** Display line: the large type, styled as before but not the H1. */
  title: "Head spa and scalp care in Singapore",
  lead: "Come to Orchard for a slow scalp massage, or take a closer look at what’s happening along your parting.",
  primary: { label: "Explore treatments", href: "/treatments/" },
  secondary: { label: "Request a visit", href: "/first-visit/#visit-form" },
};

/**
 * 01c "Understand your scalp": three concerns over hero-3, each with a
 * square close-up of the scalp, linked by a fine branched line to one point
 * on her scalp (the line says "we look at the scalp", not that she has
 * these concerns). Layout and interactions: src/sections/HeroConcerns.tsx.
 *
 * MISSING ASSETS (images): realistic, restrained close-ups in KOMO's
 * Organic Experiential Luxury direction (soft daylight, natural texture, no
 * severe or clinical imagery). Square, at least 400 x 400 px. Until they
 * are supplied (`image: null`), each card shows a labelled placeholder of
 * the same size. To add one:
 *   1. Save it as the path in `file` below (public/images/concerns/).
 *   2. Set `image: { src: "<that path>", alt: "<description>" }`.
 *   3. Add the path to scripts/media.config.mjs with profile "thumb" and run
 *      `pnpm media` (small WebP thumbnails, never the full-size file).
 */
type ConcernImage = { src: string; alt: string };

export const heroConcerns = {
  /** The section's heading, shown in sentence case. */
  heading: "Understand your scalp",
  cards: [
    {
      title: "Oily or itchy scalp",
      body: "Roots that feel greasy quickly, or a scalp that often feels itchy.",
      // Close-up of slightly oily dark hair roots and realistic scalp texture.
      file: "/images/concerns/oily-itchy-scalp.png",
      // Supplied close-up (public/images/concerns/).
      image: {
        src: "/images/concerns/oily-itchy-scalp.png",
        alt: "Close-up of dark hair roots along a parting, with a natural sheen",
      } as ConcernImage | null,
    },
    {
      title: "Dry, flaking scalp",
      body: "Noticing visible flakes, tightness or a dry-feeling scalp?",
      // Macro of dark hair roots with mild visible scalp flakes.
      file: "/images/concerns/dry-flaking-scalp.png",
      // Supplied close-up (public/images/concerns/).
      image: {
        src: "/images/concerns/dry-flaking-scalp.png",
        alt: "Close-up of a parting in dark hair with a few small, fine flakes",
      } as ConcernImage | null,
    },
    {
      title: "Thinning along the parting",
      body: "Noticing a more visible parting or changes in hair fullness?",
      // Top-down close-up of a slightly widened hair parting.
      file: "/images/concerns/thinning-parting.png",
      // Supplied close-up (public/images/concerns/).
      image: {
        src: "/images/concerns/thinning-parting.png",
        alt: "Top-down close-up of a hair parting",
      } as ConcernImage | null,
    },
  ],
};
