/* ---------------------------------------------------------------------------
 * Individual treatment 03: Care, Personalised.
 *
 * As the homepage's "The KOMO experience" (CareJourney.tsx): one photograph
 * across the full width, and the words in a floating glass card over its
 * left side (eyebrow, heading, paragraphs; option names, where the data
 * lists them, in green at their first mention; an action, where the copy
 * gives one). Phones: the photograph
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

/** The paragraph, with each listed option's first mention in green. */
function emphasise(text: string, options: string[], seen: Set<string>) {
  if (!options.length) return text;
  const names = [...options].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    `(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
  );
  return text.split(pattern).map((part, index) => {
    if (!options.includes(part) || seen.has(part)) return <Fragment key={index}>{part}</Fragment>;
    seen.add(part);
    return (
      <span key={index} className="tt-option">
        {part}
      </span>
    );
  });
}

export function TreatmentPersonalisation({
  section,
}: {
  section: IndividualTreatment["personalisation"];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();
  const { photo } = section;
  const entry = mediaEntry(photo.image.src);
  const seen = new Set<string>();

  useScrollFrame(frameRef, (rect, viewport) => {
    const image = imageRef.current;
    if (image) image.style.translate = `0 ${((0.5 - travel(rect, viewport)) * 6).toFixed(2)}%`;
  });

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
        <div className="tt-copy tt-wide-card">
          {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
          <h2 className="tt-title" id={headingId}>
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph, index) => (
            <Fragment key={paragraph}>
              {index ? <span className="tt-rule" aria-hidden="true" /> : null}
              <p className="tt-body">{emphasise(paragraph, section.options ?? [], seen)}</p>
            </Fragment>
          ))}
          {section.cta ? (
            <a className="arrange-button tt-wide-cta" {...linkProps(section.cta.href)}>
              {section.cta.label}
              <Arrow />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
