/* ---------------------------------------------------------------------------
 * The field guide's short parts, drawn the same on every page that has them
 * (the owner, 18 December 2026: "take note about the consistency"):
 *
 *   GuestRating   a centred title, then the homepage's rating line: the
 *                 score, the Google stars, the count underlined, itself the
 *                 link to the reviews (First Visit, Locations).
 *   PhotoBeside   a photograph (or a placeholder) on the left, a title, its
 *                 words and actions on the right; photograph first on a
 *                 phone (First Visit's How do I book?, Locations' Great
 *                 World).
 *   QuestionList  short questions in the site's accordion, one centred
 *                 column, an icon each (Home, Locations).
 *
 * Styles: src/styles/guide-parts.css.
 * ------------------------------------------------------------------------- */
import type { ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Stars } from "@/components/ui/glass-testimonial-swiper";
import type { ImageSlot } from "@/content/images";
import { linkProps } from "@/content/routes";
import { responsive } from "@/lib/media";
import "@/styles/guide-parts.css";

export type PartLink = { label: string; href: string; external?: boolean };

/** A link's attributes: a new tab for another site, the router's own else. */
export const partLink = (link: PartLink) =>
  link.external
    ? { href: link.href, target: "_blank", rel: "noopener noreferrer" }
    : linkProps(link.href);

export function GuestRating({
  heading,
  score,
  count,
  link,
  id,
}: {
  heading: string;
  score: number;
  /** e.g. "534 Google reviews". */
  count: string;
  link: PartLink;
  id?: string;
}) {
  return (
    <section className="guest-rating" id={id}>
      <h2 className="guide-title">{heading}</h2>
      <a className="google-rating" {...partLink(link)}>
        <Stars rating={score} className="google-rating-stars" />
        <span className="google-rating-count">({count})</span>
        <span className="sr-only">: {link.label}</span>
      </a>
    </section>
  );
}

export function PhotoBeside({
  heading,
  paragraphs,
  photo,
  placeholder,
  children,
  id,
  decor,
}: {
  heading: string;
  paragraphs: readonly string[];
  /** The photograph; or, until one is supplied, what it should show. */
  photo?: ImageSlot;
  placeholder?: string;
  /** The actions under the words. */
  children?: ReactNode;
  id?: string;
  /** A decoration laid about the photograph (First Visit's leaf). */
  decor?: ReactNode;
}) {
  return (
    <section className="photo-beside" id={id}>
      {photo ? (
        <img
          className="photo-beside-photo"
          {...responsive(photo.src, "(max-width: 860px) 92vw, 540px")}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
        />
      ) : placeholder ? (
        <PhotoPlaceholder className="photo-beside-photo" label={placeholder} ratio="4 / 3" />
      ) : null}
      {decor}
      <div className="photo-beside-words">
        <h2 className="guide-title">{heading}</h2>
        {paragraphs.map((line) => (
          <p key={line} className="photo-beside-lead">
            {line}
          </p>
        ))}
        {children}
      </div>
    </section>
  );
}

/** A plain text link with its arrow, as the parts' secondary actions. */
export function PartTextLink({ link }: { link: PartLink }) {
  return (
    <a className="session-detail-link photo-beside-link" {...partLink(link)}>
      {link.label} <Arrow />
    </a>
  );
}

/** `eyebrow`, `heading`: the owner's FAQ document's (src/content/faqs.ts),
    centred above the questions. */
export function QuestionList({
  items,
  className = "",
  eyebrow,
  heading,
}: {
  items: readonly FaqItem[];
  className?: string;
  eyebrow?: string;
  heading?: string;
}) {
  return (
    <div className={`question-list ${className}`.trim()}>
      {heading ? (
        <header className="question-list-head">
          {eyebrow ? <p className="hero-eyebrow question-list-eyebrow">{eyebrow}</p> : null}
          <h2 className="guide-title question-list-title">{heading}</h2>
        </header>
      ) : null}
      <FaqAccordion className="question-list-items" items={items} />
    </div>
  );
}

/** A page's questions as a section of their own (pages without a place
    for them before; the owner's FAQ document, 21 December 2026). */
export function FaqSection({
  block,
  className = "",
  ground,
}: {
  block: { eyebrow: string; heading: string; items: readonly FaqItem[] };
  className?: string;
  /** The leaf ground of First Visit's questions (considered-care.css,
      .fvc-botanical): the picture's path. */
  ground?: string;
}) {
  return (
    <section
      className={`faq-section${ground ? " fvc--botanical" : ""} ${className}`.trim()}
      aria-label={block.heading}
    >
      {ground ? (
        <div className="fvc-botanical" aria-hidden="true">
          <img {...responsive(ground, "100vw")} alt="" decoding="async" draggable={false} />
        </div>
      ) : null}
      <QuestionList eyebrow={block.eyebrow} heading={block.heading} items={block.items} />
    </section>
  );
}
