/**
 * 07 Google reviews — verified Orchard Google reviews, curated by hand, each
 * short enough to show in full: star rating, exact review text, the
 * reviewer's public display name, and the Google attribution.
 *
 * The reviews below were taken from the public Google listing (see
 * `publishedReviews`). The preview cards further down are only a fallback
 * for when that list is empty; production builds never show them.
 */
import { localise, tr } from "@/content/i18n";

/** Set above the heading. */
export const REVIEWS_EYEBROW = tr("A guest’s view from the consultation chair");
export const REVIEWS_HEADING = tr("Hear from our customers");

export const GOOGLE_LINK_LABEL = tr("Read more reviews on Google");

/** The Orchard Google listing (supplied by the owner, 21 December 2026:
    KOMO Scalp Wellness Landmark Orchard, 4.9 from 543 reviews that day). */
export const ORCHARD_GOOGLE_REVIEWS_URL: string | null = "https://share.google/ZlOwWHkFemJeewhxS";
/** The One Holland Village Google listing (supplied by the owner, 21
    December 2026: KOMO Scalp Wellness Holland Village, 5.0 from 62 reviews
    that day). Its own listing, so its own score: never Orchard's. */
export const HOLLAND_VILLAGE_GOOGLE_REVIEWS_URL = "https://share.google/RY86HJP88htkirJJG";

export type GoogleReview = {
  id: string;
  /** The reviewer's public display name on Google. */
  name: string;
  /** Exact review text, shown in full. */
  quote: string;
  /** Star rating as shown on Google, 1–5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** The reviewer's Google profile photo, only if supplied with the review;
      otherwise the card shows their initial. */
  photo?: string;
  /** Preview-only entry: never shown in a production build. */
  preview?: true;
};

/**
 * Genuine Google reviews of KOMO Scalp Wellness Landmark Orchard, copied
 * word for word (punctuation, emoji and paragraph breaks included) from the
 * public Google Maps listing on 6 December 2026, with each reviewer's public
 * display name and star rating. These are the five reviews the listing
 * shows without signing in (it had 531 in all, rated 4.9).
 *
 * TO CONFIRM with KOMO before the site goes live: that these five are the
 * ones to feature, and that reviews mentioning prices and staff names are
 * acceptable on the homepage. Do not reword a review: replace it instead.
 *
 * More than fit in one row (three on desktop, two on tablets, one on
 * phones) run as an automatic carousel.
 */
const publishedReviews: GoogleReview[] = [
  {
    id: "google-amanda-yong",
    name: "Amanda Yong",
    quote:
      "Visited KOMO for their Advanced scalp treatment and I loved how clean, comfortable and aesthetic their space was. I did a scan of my scalp which showed that I had quite an oily scalp with clogged pores. They did a deep cleanse to get rid of these and also did a soothing head massage and gua sha. Definitely recommend! Therapist Unise was very friendly and professional :)",
    rating: 5,
  },
  {
    id: "google-van-nguyen-ngoc-phuong",
    name: "Van Nguyen Ngoc Phuong",
    quote:
      "Had a really relaxing scalp care experience at KOMO! The treatment with AI analysis was soothing, thorough and exactly what I needed. The staff were friendly and attentive and the whole space had a calm atmosphere. 🥰",
    rating: 5,
  },
  {
    id: "google-tara-xu",
    name: "Tara Xu",
    quote:
      "Super nice experience! 10 year old daughter complained about her itchy scalp, i decided to take her for a professional scalp treatment. In the end we chose KOMO. We had a nice mother- daughter scalp care appointment. Here all the people are nice and the Environment is super nice too. And also it is equipped by AI diagnostics. Highly recommended.",
    rating: 5,
  },
  {
    id: "google-dimoo",
    name: "DiMoo",
    quote:
      "Had a wonderful and relaxing scalp treatment experience at KOMO Scalp Wellness! My scalp has never felt this fresh, clean and refreshed. The entire treatment was soothing and a much-needed self-care moment after a busy work schedule.\n\nAlso had the pleasure of chatting with Tina, the founder, who was lovely and passionate about sharing the brand’s products, services and philosophy. I truly admire her dedication and attention to detail in creating a great wellness experience.\n\nHighly recommend giving them a try, especially with their first-time scalp treatment at just $58 for new customers. A lovely way to pamper yourself! 💆🏻‍♀️✨",
    rating: 5,
  },
  {
    id: "google-jules-hepworth",
    name: "Jules Hepworth",
    quote:
      "I had such a lovely experience with this $88 scalp treatment for first-time clients! 🥰 The whole session was so relaxing and felt like a real treat for myself. Yenice was so gentle and attentive throughout the treatment, making me feel really comfortable and well taken care of. A big thank you to Cassendra as well for recommending this treatment based on my individual scalp analysis and helping me with the booking! ❤️ I’m so glad I gave it a try!\n\nDefinitely a lovely experience, and I would highly recommend it to anyone looking to pamper themselves!",
    rating: 5,
  },
];

const previewReviews: GoogleReview[] = [
  {
    id: "preview-1",
    name: "Preview reviewer A",
    quote:
      "Preview only. An approved Orchard Google review goes here, shown in full. This one runs a little longer to check that three or four lines still sit comfortably in the card.",
    rating: 5,
    preview: true,
  },
  {
    id: "preview-2",
    name: "Preview reviewer B",
    quote: "Preview only. A shorter approved Orchard Google review goes here.",
    rating: 5,
    preview: true,
  },
  {
    id: "preview-3",
    name: "Preview reviewer C",
    quote: "Preview only. A third approved Orchard Google review goes here, at a medium length.",
    rating: 5,
    preview: true,
  },
  // More than fit in one row (three on desktop), so the carousel runs.
  {
    id: "preview-4",
    name: "Preview reviewer D",
    quote: "Preview only. A fourth approved Orchard Google review goes here.",
    rating: 5,
    preview: true,
  },
  {
    id: "preview-5",
    name: "Preview reviewer E",
    quote:
      "Preview only. A fifth approved Orchard Google review goes here, a little longer, to check that the cards in one row keep the same height.",
    rating: 5,
    preview: true,
  },
  {
    id: "preview-6",
    name: "Preview reviewer F",
    quote: "Preview only. A sixth approved Orchard Google review goes here, at a medium length.",
    rating: 5,
    preview: true,
  },
];

/** Preview content (placeholder reviews) shows in development and in the
    reviewer export (`pnpm export:offline`, built with VITE_PREVIEW_CONTENT),
    never in a production build for the live site. */
const showPreviews = import.meta.env.DEV || import.meta.env.VITE_PREVIEW_CONTENT === "true";

export const reviews: GoogleReview[] = publishedReviews.length
  ? publishedReviews
  : showPreviews
    ? previewReviews
    : [];

// The Chinese site (src/content/i18n.ts).
localise({ ORCHARD_GOOGLE_REVIEWS_URL, reviews });
