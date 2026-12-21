/**
 * Media mentions (the owner's change list, 16 December 2026, item 4):
 * the publications that have featured or awarded KOMO, with the wording
 * and links from that list. Shown as the "As featured in" strip on the
 * homepage, after the Google reviews (src/sections/MediaMentions.tsx),
 * and as award notes on the treatment pages they name
 * (src/content/individualTreatments.ts, `hero.award`).
 */
import { tr } from "@/content/i18n";

export type PressMention = {
  /** The publication's name, as it styles itself. */
  publication: string;
  /** The award or feature, short. */
  mention: string;
  href: string;
  /** The tall magazine-style image shown above it (public/images/press). */
  image?: string;
};

export const PRESS_HEADING = tr("As featured in");

export const pressMentions: PressMention[] = [
  {
    publication: "Harper’s BAZAAR Singapore",
    image: "/images/press/press-harpers-bazaar.jpg",
    mention: "Best Head Spa Experience, Spa & Aesthetics Awards 2026/2027",
    href: "https://www.harpersbazaar.com.sg/beauty/spa-aesthetics-awards-best-hair-services-treatments-singapore-2026",
  },
  {
    publication: "Vogue Singapore",
    image: "/images/press/press-vogue.jpg",
    mention: "Treatments to try: Advanced Scalp Care",
    href: "https://vogue.sg/treatments-to-try-capybara-bathing-komo-wellness/",
  },
  {
    publication: "GRAZIA Singapore",
    image: "/images/press/press-grazia.jpg",
    mention: "Best Preventive Scalp Treatment, GRAZIA Glow Index 2026",
    href: "https://grazia.sg/beauty/grazia-glow-index-2026-scalp-and-hair-treatments/",
  },
  {
    publication: "The Singapore Women’s Weekly",
    image: "/images/press/press-womens-weekly.jpg",
    mention: "Best Rejuvenating and Most Luxurious Scalp Treatments, Spa & Wellness Awards 2026",
    href: "https://www.womensweekly.com.sg/your-life/best-hair-scalp-treatments-hair-growth-singapore",
  },
  {
    publication: "Weekender Singapore",
    mention: "New treatments to try in Singapore",
    href: "https://weekender.com.sg/style/new-facial-and-body-treatments-to-try-in-singapore/",
  },
];

/** An award note under a treatment page's main button. */
export type PressAward = { text: string; label: string; href: string };

export const PRESS_AWARDS = {
  waterfall: {
    text: "Named “Best Head Spa Experience” by Harper’s BAZAAR Singapore, Spa & Aesthetics Awards 2026/2027.",
    label: "Read the feature",
    href: pressMentions[0].href,
  },
  advanced: {
    text: "Reviewed by Vogue Singapore in its “Treatments to try”.",
    label: "Read the review",
    href: pressMentions[1].href,
  },
} satisfies Record<string, PressAward>;
