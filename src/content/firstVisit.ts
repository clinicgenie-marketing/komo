/**
 * 04 What happens on a first visit? — copy from
 * docs/content/KOMO_Homepage_Content.md. Photos from images.ts.
 *
 * One six-card timeline in two chapters: cards 01–03 at the mirror, 04–06 at
 * the basin. Only the homepage is being built, so the chapter links render
 * without a destination for now (`href` keeps the existing route, where one
 * exists; The Straits Times feature URL is not in the project).
 */
import { localise, tr, isZh } from "@/content/i18n";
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
    caption: "Professional In-depth One-on-One Consultation",
    body: "Understand each customer’s needs and lifestyle habits.",
    chapter: "mirror",
  },
  {
    ...images.journey.imaging,
    // Its own Chinese: the hero's eyebrow shares the English words.
    caption: "AI Scalp & Hair Analysis",
    body: "AI-powered assessment of key scalp health indicators.",
    // No links here: the other five steps have none (the owner,
    // 21 December 2026).
    chapter: "mirror",
  },
  {
    ...images.journey.discussion,
    caption: "Personalised Treatment Plan",
    body: "Professional analysis to identify and recommend the most suitable treatment plan.",
    chapter: "mirror",
  },
  {
    ...images.journey.cleansing,
    // Its own Chinese: "At the basin" is also a section's eyebrow.
    caption: "Scalp & Hair Care Treatment",
    body: "Address scalp and hair concerns through a multi-dimensional care approach.",
    chapter: "basin",
  },
  {
    ...images.journey.massage,
    caption: "Standardised In-Store Service Procedures",
    body: "Standardised SOPs, refined customer experience and a results-oriented approach.",
    chapter: "basin",
  },
  // The therapist mists Scalp Balancing Essence onto the guest's scalp.
  {
    ...images.journey.care,
    caption: "Service Follow-up & Optimisation",
    body: "Monitor post-treatment progress and continuously optimise the care plan.",
    chapter: "basin",
  },
];

// The Chinese site (src/content/i18n.ts).
localise({ chapters, chapterOrder, visitPhotos });
