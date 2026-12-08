/* ---------------------------------------------------------------------------
 * Individual treatment 01: The Intimate Ritual.
 *
 * The reusable hero of every individual treatment page: words, CTA and
 * photograph all come from the page's data
 * (src/content/individualTreatments.ts).
 *
 * The same composition and entrance as /first-visit/'s hero, The First
 * Invitation (src/sections/first-visit/FirstInvitation.tsx), on its own
 * classes and styles (src/styles/first-invitation.css): the words on the
 * ivory in the left 40–45%; the photograph filling the right to the
 * screen's edge, easing into the ivory through soft gradients; a blurred
 * maidenhair sprig at the upper-left corner. (No line and dot at the foot,
 * unlike the First Visit page.) Phones: the photograph first,
 * easing into the ivory, then the words.
 *
 * Entrance, once (frost to clarity): the photograph clears from an ivory
 * veil; the eyebrow, heading, introduction and action follow. Scrolling away (wide screens), the
 * photograph drifts and the words recede, CSS only. Reduced motion: all at
 * once.
 * ------------------------------------------------------------------------- */
import { useRef, type CSSProperties } from "react";
import { Arrow } from "@/components/Arrow";
import { TREATMENTS_BACK, type IndividualTreatment } from "@/content/individualTreatments";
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

export function TreatmentHero({ hero }: { hero: IndividualTreatment["hero"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const { image, focus, mobileFocus, mobileImage } = hero.photo;
  const entry = mediaEntry(image.src);
  usePhotoFrost(sectionRef, photoRef);

  return (
    <section
      ref={sectionRef}
      className="fvi tt-hero"
      aria-labelledby="tt-h1"
      data-header-tone="dark"
      style={
        {
          "--fvi-focus": focus ?? "50% 50%",
          "--fvi-focus-tall": mobileFocus ?? focus ?? "50% 50%",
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
        <a className="tt-back" {...linkProps(TREATMENTS_BACK.href)}>
          <Arrow />
          {TREATMENTS_BACK.label}
        </a>
        {/* The H1 is the eyebrow (category and outlet), at the eyebrow's
            size; the treatment's name below it is the display line. */}
        <h1 className="hero-eyebrow fvi-eyebrow" id="tt-h1">
          {hero.h1}
        </h1>
        <p className="fvi-title">{hero.title}</p>
        <p className="fvi-lead">{hero.intro}</p>
        <div className="fvi-action">
          <a className="session-request" {...linkProps(hero.cta.href)}>
            {hero.cta.label} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
