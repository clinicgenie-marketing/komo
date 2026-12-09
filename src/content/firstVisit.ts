/**
 * 04 What happens on a first visit? — copy from
 * docs/content/KOMO_Homepage_Content.md. Photos from images.ts.
 *
 * One six-card timeline in two chapters: cards 01–03 at the mirror, 04–06 at
 * the basin. Only the homepage is being built, so the chapter links render
 * without a destination for now (`href` keeps the existing route, where one
 * exists; The Straits Times feature URL is not in the project).
 */
import { localise, tr } from "@/content/i18n";
import { images, type ImageSlot } from "@/content/images";

export type VisitChapter = "mirror" | "basin";

export type VisitLink = { label: string; href: string | null; external?: boolean };

export type VisitPhoto = ImageSlot & {
  /** Step title, shown under the photograph. */
  caption: string;
  /** The step's description. */
  body: string;
  /** Links that belong to this step (e.g. the scalp imaging card). */
  links?: VisitLink[];
  chapter: VisitChapter;
};

export const FIRST_VISIT_HEADING = tr("What happens on a first visit?");

const SCALP_IMAGING_HREF = "/about/scalp-imaging/";
const STRAITS_TIMES_FEATURE_URL: string | null = null;

/** Chapter headings, centred above the carousel, each led by its icon
 *  (decorative; single-colour line art drawn in the heading's colour). */
export const chapters: Record<VisitChapter, { title: string; icon: string }> = {
  mirror: { title: "At the mirror", icon: "/images/icons/KOMO-Mirror.svg" },
  basin: { title: "At the basin", icon: "/images/icons/KOMO-Basin.svg" },
};

export const chapterOrder: VisitChapter[] = ["mirror", "basin"];

/**
 * The six cards, in order; the chapter changes between 03 and 04.
 *
 * DRAFT step copy: there is no approved per-step text, so each card carries
 * one sentence of its chapter's approved paragraph (content file, Section
 * 05), lightly split. Confirm or replace before publication.
 */
export const visitPhotos: VisitPhoto[] = [
  {
    ...images.journey.scanning,
    caption: "Scanning",
    body: "Show us what’s changed. Your scalp check starts there.",
    chapter: "mirror",
  },
  {
    ...images.journey.imaging,
    caption: "Imaging",
    body: "A close scalp analysis lets us see that spot together.",
    links: [
      { label: "How Scalp Imaging Works", href: SCALP_IMAGING_HREF },
      {
        label: "Read The Straits Times Feature on the KOMO Scan",
        href: STRAITS_TIMES_FEATURE_URL,
        external: true,
      },
    ],
    chapter: "mirror",
  },
  {
    ...images.journey.discussion,
    caption: "Discussion",
    body: "We talk it through slowly, with time for every question.",
    chapter: "mirror",
  },
  {
    ...images.journey.cleansing,
    caption: "Cleansing",
    body: "Warm water and gentle scalp cleansing, chosen for you.",
    chapter: "basin",
  },
  {
    ...images.journey.massage,
    caption: "Massage",
    body: "A slow head massage, with scalp gua sha for Meridian.",
    chapter: "basin",
  },
  // The therapist mists Scalp Balancing Essence onto the guest's scalp.
  {
    ...images.journey.care,
    caption: "Care",
    body: "Gentle scalp care to finish. The bottle is yours to see.",
    chapter: "basin",
  },
];

// The Chinese site (src/content/i18n.ts).
localise({ chapters, chapterOrder, visitPhotos });
