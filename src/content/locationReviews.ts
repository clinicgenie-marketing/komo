/**
 * What guests say, by outlet (the owner, 21 December 2026): one card per
 * outlet, its storefront, its own Google rating and count, then its newest
 * five-star review. Great World has no reviews yet: a coming-soon card,
 * no stars. Checked on both Google listings on 21 December 2026 (combined
 * 607 reviews). Reviews are copied word for word; Esther Chua's is an
 * excerpt. Refresh the counts and reviews before publishing.
 *
 * Words: tr() gives the Chinese site its phrases (reviews and names stay
 * as written on Google).
 *
 * Homepage only for now (the owner: other pages after it is confirmed).
 */
import { images, type ImageSlot } from "@/content/images";
import { tr } from "@/content/i18n";

export type LocationReview = {
  name: string;
  /** The outlet's own page: the name links to it (the owner, 21 December
      2026). */
  page?: string;
  photo: ImageSlot;
  /** The crop (object-position). */
  focus?: string;
  /** Enlarges the photograph about `origin` inside its frame. */
  zoom?: number;
  origin?: string;
  rating?: { score: number; count: string };
  review?: { name: string; score: number; quote: string };
  link?: { label: string; href: string };
  /** Great World: words instead of a review. */
  soon?: { label: string; text: string };
};

export const locationReviewsCopy = {
  eyebrow: tr("In our guests’ words"),
  heading: tr("Over 600 Google reviews."),
  intro: tr(
    "Discover what our guests have to say about their scalp and hair care experiences across KOMO Wellness in Singapore.",
  ),
  source: tr("Google review"),
};

export const locationReviews: LocationReview[] = [
  {
    name: "LANDMARK Orchard",
    page: "/locations/landmark-orchard/",
    photo: images.outlets.orchard,
    // Closer, the KOMO sign centred at the top as on Holland Village's
    // card (the owner, 21 December 2026).
    focus: "80% 50%",
    zoom: 1.5,
    origin: "50% 8%",
    rating: { score: 4.9, count: tr("544 Google reviews") },
    review: {
      name: "Esther Chua",
      score: 5,
      quote: "My friend and I booked a first timer trial session - a fruitful and enjoyable 90min spent!",
    },
    link: { label: tr("Read more on Google"), href: "https://share.google/YGHCRj7ccXAqOZkDQ" },
  },
  {
    name: "One Holland Village",
    page: "/locations/one-holland-village/",
    photo: images.outlets.hollandVillage,
    // Close on the storefront, no white wall either side (the owner,
    // 21 December 2026).
    zoom: 1.75,
    origin: "52% 56%",
    rating: { score: 5, count: tr("63 Google reviews") },
    review: {
      name: "Reiya Ing",
      score: 5,
      quote:
        "Thank you Lisa for doing such an amazing job on my hair! I’m so happy with the results and would definitely recommend her!",
    },
    link: { label: tr("Read more on Google"), href: "https://share.google/NesqU9gHAER3KCy2N" },
  },
  {
    name: "Great World",
    photo: images.outlets.greatWorld,
    soon: {
      label: tr("Coming soon"),
      text: tr(
        "A new space for scalp and hair care is taking shape at Great World. We look forward to welcoming you soon.",
      ),
    },
  },
];

