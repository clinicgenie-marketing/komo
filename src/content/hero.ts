/** 01 Hero — copy for the arrival frame (storyboard Section 01). */
import { localise } from "@/content/i18n";
import { home, phase1 } from "@/content/home";

type HeroAction = { label: string; href: string };

/** English: the Phase 1 field guide's opening (src/content/home.ts), one
    action. Chinese: the words before it, which have their translation. */
export const hero: {
  h1: string;
  title: string;
  lead: string;
  primary: HeroAction;
  /** A short price line beside the button. */
  price?: string;
  secondary?: HeroAction & { note: string };
} = phase1(
  { ...home.hero },
  {
    /** The page's H1, set in the small eyebrow style above the display line. */
    h1: "Scalp care and head spa in Singapore",
    /** Display line: the large type, styled as before but not the H1. */
    title: "A closer look at your scalp",
    /** `\n` starts a new line. */
    lead: "Roots that feel oily by lunch. Ends that catch between your fingers. Or simply the wish for warm water, a scalp massage and a little time with your eyes closed.\n\nAt KOMO Stores, we start there.",
    primary: { label: "Explore my concern", href: "/treatments/" },
    /** `note`: the small caption under the button. */
    secondary: { label: "Find my KOMO Trial", note: "from S$58", href: "/contact/#visit-form" },
  },
);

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
 * `icon`: the client's own drawing for the concern (30 December 2026), beside
 * its name; all six share one frame, so they keep one scale.
 * `image`: the close-ups are small WebP thumbnails (scripts/media.config.mjs,
 * profile "thumb"; run `pnpm media` after replacing one).
 */
export const heroConcerns = {
  eyebrow: "A closer look",
  /** The section's heading, shown in sentence case. */
  heading: "Understand your scalp",
  cards: [
    {
      title: "Oiliness",
      icon: "/images/icons/concern-oiliness.svg",
      body: "Oily, greasy hair with unpleasant odour.",
      spot: { x: 0.589, y: 0.394 },
      image: {
        src: "/images/concerns/oily-itchy-scalp.jpg",
        alt: "A woman lifts her dark hair at the parting with her fingertips, looking down",
      },
    },
    {
      title: "Sensitivity",
      icon: "/images/icons/concern-sensitivity.svg",
      body: "Itchy, red, and tight scalp.",
      spot: { x: 0.589, y: 0.51 },
      image: {
        src: "/images/concerns/dry-flaking-scalp.jpg",
        alt: "Dark hair seen from directly above, with small white flakes along the parting",
      },
    },
    {
      title: "Dandruff",
      icon: "/images/icons/concern-dandruff.svg",
      body: "Visible flakes shedding from scalp.",
      spot: { x: 0.589, y: 0.51 },
      image: {
        src: "/images/concerns/dry-flaking-scalp.jpg",
        alt: "Dark hair seen from directly above, with small white flakes along the parting",
      },
    },
    {
      title: "Hair Loss",
      icon: "/images/icons/concern-hair-loss.svg",
      body: "Excessive shedding and thinning hair.",
      spot: { x: 0.672, y: 0.275 },
      image: {
        src: "/images/concerns/thinning-parting.jpg",
        alt: "Two hands part a woman’s dark hair along the middle, showing the scalp along the parting",
      },
    },
    {
      title: "Greying",
      icon: "/images/icons/concern-greying.svg",
      body: "Loss of hair colour, premature greying.",
      spot: { x: 0.672, y: 0.275 },
      image: {
        src: "/images/concerns/thinning-parting.jpg",
        alt: "Two hands part a woman’s dark hair along the middle, showing the scalp along the parting",
      },
    },
    {
      title: "Damaged Hair",
      icon: "/images/icons/concern-damaged-hair.svg",
      body: "Split ends, dryness, frizz, and breakage.",
      spot: { x: 0.589, y: 0.394 },
      image: {
        src: "/images/concerns/oily-itchy-scalp.jpg",
        alt: "A woman lifts her dark hair at the parting with her fingertips, looking down",
      },
    },
  ],
};

/**
 * CAMPAIGN BANNERS (head office, point 15: "so campaign banners can be
 * swapped in"). Each is shown whole, before the opening's own two slides.
 *
 *   computer  1920 × 786     phone  873 × 1224
 *
 * Put the two files in public/images/banners/ and add an entry:
 *   { computer: "/images/banners/x-1920x786.jpg", phone: "/images/banners/x-873x1224.jpg",
 *     alt: "What the banner says", href: "/first-visit/" }
 * The header lies over the top of the banner (about 100px of the 1920 × 786
 * file, 160px of the 873 × 1224 one): keep words and logos below that.
 * On computers the curve under the banner stays cream for a campaign, so
 * its artwork is never cut.
 * Empty the list to take the campaign down.
 */
export type CampaignBanner = { computer: string; phone: string; alt: string; href?: string };
export const campaignBanners: CampaignBanner[] = [];

// The Chinese site (src/content/i18n.ts).
localise({ hero, heroConcerns, campaignBanners });
