/* ---------------------------------------------------------------------------
 * The split hero of the individual treatment pages (TreatmentHero) and the
 * location pages: the same composition and entrance as /first-visit/'s hero,
 * The First Invitation (src/sections/first-visit/FirstInvitation.tsx), on
 * its own classes and styles (src/styles/first-invitation.css, with the
 * .fvi.tt-hero rules in src/styles/individual-treatment.css): the words on
 * the ivory in the left 40–45%; the photograph filling the right to the
 * screen's edge, easing into the ivory through soft gradients; a blurred
 * maidenhair sprig at the upper-left corner. Phones: the photograph first,
 * easing into the ivory, then the words.
 *
 * Entrance, once (frost to clarity): the photograph clears from an ivory
 * veil; the back link, eyebrow, heading, introduction and actions follow.
 * Scrolling away (wide screens), the photograph drifts and the words
 * recede, CSS only. Reduced motion: all at once.
 *
 * The H1 is either the eyebrow line (the treatment pages: category and
 * outlet, at the eyebrow's size, the treatment's name as the display line)
 * or the display line itself (the location pages).
 * ------------------------------------------------------------------------- */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import { usePhotoFrost } from "@/sections/first-visit/FirstInvitation";

/** As The First Invitation's photograph (FirstInvitation.tsx). */
const SIZES =
  "(max-width: 860px) max(100vw, 80vh), (orientation: portrait) and (max-width: 1100px) max(100vw, 80vh), max(82vw, 165vh)";
/** Where The First Invitation's composition turns to its phone layout. */
const MOBILE = "(max-width: 860px), (orientation: portrait) and (max-width: 1100px)";

/** The maidenhair ground (public/images/backgrounds), as on /first-visit/. */
const FERN = "/images/backgrounds/leaf-ground-09.png";

export type SplitHeroPhoto = {
  image: { src: string; alt: string };
  /** Where the crop is centred (CSS object-position). */
  focus?: string;
  /** The crop's centre on phones and upright tablets. */
  mobileFocus?: string;
  /** Wide screens: enlarge the photograph from its right edge, for a
      subject that should sit further left than the crop alone allows. */
  zoom?: number;
  /** Wide screens: lower the photograph by this much (a CSS length), its
      top edge fading into the page, for a subject that should sit lower
      than a full-height crop allows. */
  drop?: string;
  /** An upright alternative for phones and upright tablets. */
  mobileImage?: { src: string; alt: string };
};

export function SplitHero({
  id,
  eyebrow,
  headingOn = "title",
  title,
  lead,
  note,
  aside,
  corner,
  back,
  photo,
  children,
}: {
  /** The H1's id (the section is labelled by it). */
  id: string;
  /** The small uppercase line above the display line. */
  eyebrow?: string;
  /** Which line is the page's H1. */
  headingOn?: "eyebrow" | "title";
  title: string;
  lead: string;
  /** A smaller paragraph beneath the lead. */
  note?: string;
  /** Anything else of the page's own between the copy and the actions (the
      outlet pages' landmark: src/pages/OutletPage.tsx). */
  aside?: ReactNode;
  /** Something of the page's own laid over the hero itself, outside the
      copy, so it does not recede with the words as the hero scrolls away
      (the outlet pages' landmark on wide screens). */
  corner?: ReactNode;
  /** A quiet way back, above the eyebrow. */
  back?: { label: string; href: string };
  photo: SplitHeroPhoto;
  /** The actions (buttons, links), beneath the copy. */
  children?: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const { image, focus, mobileFocus, mobileImage, zoom, drop } = photo;
  const entry = mediaEntry(image.src);
  usePhotoFrost(sectionRef, photoRef);

  return (
    <section
      ref={sectionRef}
      className="fvi tt-hero"
      aria-labelledby={id}
      data-drop={drop ? "" : undefined}
      data-header-tone="dark"
      style={
        {
          "--fvi-focus": focus ?? "50% 50%",
          "--fvi-focus-tall": mobileFocus ?? focus ?? "50% 50%",
          ...(zoom ? { "--fvi-zoom-wide": zoom } : {}),
          ...(drop ? { "--fvi-drop-wide": drop } : {}),
        } as CSSProperties
      }
    >
      <div className="fvi-photo" style={{ backgroundColor: mediaColor(image.src) }}>
        <picture>
          {mobileImage ? (
            <source
              media={MOBILE}
              srcSet={responsive(mobileImage.src, "100vw").srcSet}
              sizes="100vw"
            />
          ) : null}
          <img
            ref={photoRef}
            {...responsive(image.src, SIZES)}
            width={entry?.width}
            height={entry?.height}
            alt={image.alt}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      {/* The ivory the photograph eases into, and the frost it clears from. */}
      <div className="fvi-blend" aria-hidden="true" />
      <div className="fvi-frost" aria-hidden="true" />
      <div
        className="fvi-fern"
        aria-hidden="true"
        style={{ backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` }}
      />

      <div className="fvi-copy">
        {back ? (
          <a className="tt-back" {...linkProps(back.href)}>
            <Arrow />
            {back.label}
          </a>
        ) : null}
        {eyebrow ? (
          headingOn === "eyebrow" ? (
            <h1 className="hero-eyebrow fvi-eyebrow" id={id}>
              {eyebrow}
            </h1>
          ) : (
            <p className="hero-eyebrow fvi-eyebrow">{eyebrow}</p>
          )
        ) : null}
        {headingOn === "title" ? (
          <h1 className="fvi-title" id={id}>
            {title}
          </h1>
        ) : (
          <p className="fvi-title">{title}</p>
        )}
        <p className="fvi-lead">{lead}</p>
        {note ? <p className="fvi-note">{note}</p> : null}
        {aside}
        {children ? <div className="fvi-action">{children}</div> : null}
      </div>
      {corner}
    </section>
  );
}
