/* ---------------------------------------------------------------------------
 * Individual treatment 03: Care, Personalised.
 *
 * As the homepage's "The KOMO experience" (CareJourney.tsx): one photograph
 * across the full width, and the words in a floating glass card over its
 * left side (eyebrow, heading, paragraphs; the options, where the data
 * lists them, as a grid of boxes after the first paragraph; an action,
 * where the copy gives one). Phones: the photograph
 * first, the card rising a little over its foot.
 *
 * Scroll (useScrollFrame, no state): the photograph drifts a little inside
 * its frame. Entrance (useTrialReveal): the words follow in. Reduced
 * motion: nothing moves.
 * ------------------------------------------------------------------------- */
import { Fragment, useId, useRef } from "react";
import { Arrow } from "@/components/Arrow";
import { useTrialReveal } from "@/components/TrialCollection";
import type { IndividualTreatment } from "@/content/individualTreatments";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { travel, useScrollFrame } from "./useScrollFrame";

const SIZES = "100vw";

export function TreatmentPersonalisation({
  section,
}: {
  section: NonNullable<IndividualTreatment["personalisation"]>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();
  const { photo } = section;
  const entry = mediaEntry(photo.image.src);

  useScrollFrame(frameRef, (rect, viewport) => {
    const image = imageRef.current;
    if (image) image.style.translate = `0 ${((0.5 - travel(rect, viewport)) * 6).toFixed(2)}%`;
  });

  const card = (
      <div className="tt-copy tt-wide-card">
        {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
        <h2 className="tt-title" id={headingId}>
          {section.heading}
        </h2>
        {section.paragraphs.map((paragraph, index) => {
          const numbered = index < (section.numbered ?? 0);
          // Numbered points need no rule between them; one rule after them.
          const rule = index > 0 && !(numbered && index < (section.numbered ?? 0));
          return (
          <Fragment key={paragraph}>
            {rule ? <span className="tt-rule" aria-hidden="true" /> : null}
            {numbered ? (
              <p className="tt-body tt-point">
                <span className="tt-point-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{paragraph}</span>
              </p>
            ) : (
              <p className="tt-body">{paragraph}</p>
            )}
            {/* The options as boxes, after the first paragraph (the
                benchmark: the Advanced Scalp Care page). */}
            {index === 0 && section.options?.length ? (
              <ul className="tt-option-boxes">
                {section.options.map((option) => (
                  <li key={option}>{option}</li>
                ))}
              </ul>
            ) : null}
          </Fragment>
          );
        })}
        {section.cta ? (
          <a className="arrange-button tt-wide-cta" {...linkProps(section.cta.href)}>
            {section.cta.label}
            <Arrow />
          </a>
        ) : null}
      </div>
  );

  // Beside its photograph, on the opening section's cream, which runs on
  // from the section above as one; the words without a box (the owner,
  // 18 December 2026).
  if (section.layout === "split") {
    return (
      <section
        ref={sectionRef}
        className="tt-section tt-lens-section tt-personal-split"
        aria-labelledby={headingId}
      >
        {/* The opening section's cream only, no leaves: the two read as
            one section (the owner, 18 December 2026). */}
        <div className="tt-lens-ground tt-personal-ground" aria-hidden="true" />
        <div className="tt-wrap tt-split">
          {card}
          <figure
            className="tt-lens-photo tt-lens-photo--main tt-personal-photo"
            style={{ backgroundColor: mediaColor(photo.image.src) }}
          >
            <img
              {...responsive(photo.image.src, "(max-width: 860px) 88vw, 600px")}
              width={entry?.width}
              height={entry?.height}
              alt={photo.image.alt}
              style={{ objectPosition: photo.focus }}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="tt-wide-section" aria-labelledby={headingId}>
      <div
        className="tt-wide-photo"
        ref={frameRef}
        style={{ backgroundColor: mediaColor(photo.image.src) }}
      >
        <img
          ref={imageRef}
          {...responsive(photo.image.src, SIZES)}
          width={entry?.width}
          height={entry?.height}
          alt={photo.image.alt}
          style={
            {
              objectPosition: photo.focus,
              "--tt-wide-focus-tall": photo.mobileFocus ?? photo.focus,
            } as React.CSSProperties
          }
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="tt-wide-inner">
        {card}
      </div>
    </section>
  );
}
