/** 01 Hero — copy for the arrival frame (storyboard Section 01). */
export const hero = {
  /** The page's H1, set in the small eyebrow style above the display line. */
  h1: "Scalp care and head spa in Singapore",
  /** Display line: the large type, styled as before but not the H1. */
  title: "A closer look at your scalp",
  /** `\n` starts a new line. */
  lead: "Roots that feel oily by lunch. Ends that catch between your fingers. Or simply the wish for warm water, a scalp massage and a little time with your eyes closed.\n\nAt KOMO Orchard, we start there.",
  primary: { label: "Explore treatments", href: "/treatments/" },
  secondary: { label: "Request a visit", href: "/first-visit/#visit-form" },
};

/**
 * 01c "Understand your scalp": three concerns over hero-3. Each is a row of
 * words and a square scalp close-up, linked by its own fine curved line to
 * its own point on her scalp or hairline (the points say "we look at the
 * scalp here", not that she has these concerns). Layout and interactions:
 * src/sections/HeroConcerns.tsx.
 *
 * `body`: `**…**` marks the words set in semibold.
 * `spot`: the concern's point ON THE PHOTOGRAPH (hero-3), as fractions of
 * its width and height. Always on her hair, never her face or the basin.
 * `image`: the close-ups are small WebP thumbnails (scripts/media.config.mjs,
 * profile "thumb"; run `pnpm media` after replacing one).
 */
export const heroConcerns = {
  eyebrow: "A closer look",
  /** The section's heading, shown in sentence case. */
  heading: "Understand your scalp",
  cards: [
    {
      title: "Thinning along the parting",
      body: "Noticing a **wider parting** or changes in hair fullness?",
      // Her parting at the crown, where the falling water meets the scalp.
      spot: { x: 0.672, y: 0.275 },
      image: {
        src: "/images/concerns/thinning-parting.jpg",
        alt: "A woman’s hair seen from the front and above, the parting wider towards the hairline",
      },
    },
    {
      title: "Oily or itchy scalp",
      body: "Roots that feel **greasy quickly** or a scalp that frequently feels itchy.",
      // The upper hairline on the left of the picture, at her temple.
      spot: { x: 0.589, y: 0.394 },
      image: {
        src: "/images/concerns/oily-itchy-scalp.jpg",
        alt: "A woman’s dark hair seen from the front and above, the roots along the parting with a slight sheen",
      },
    },
    {
      title: "Dry, flaking scalp",
      body: "Experiencing **visible flakes**, dryness or scalp tightness?",
      // Further down the same hairline, just above her ear.
      spot: { x: 0.589, y: 0.51 },
      image: {
        src: "/images/concerns/dry-flaking-scalp.jpg",
        alt: "A man’s dark hair seen from the front and above, with small fine flakes along the parting",
      },
    },
  ],
};
