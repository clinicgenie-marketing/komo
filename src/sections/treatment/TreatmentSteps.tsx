/* ---------------------------------------------------------------------------
 * Individual treatment: The Steps (optional, after Care, Personalised).
 *
 * The treatment's steps in order (the Advanced Scalp Care sheet, the owner,
 * 9 December 2026): an eyebrow and heading, then a numbered list in two
 * columns on wide screens (one on phones), each number set light in the
 * brand green beside its step. Entrance (useTrialReveal): the words, then
 * the steps one after another. Reduced motion: nothing moves.
 *
 * With a photograph per step (Signature and Advanced, the owner, 22 December
 * 2026, after React Bits' Accordion Gallery): a row of tall panels, each a
 * step's photograph, softened to green-grey with its number and name set
 * vertically; the step under the pointer (or focused, or tapped) opens wide
 * in full colour with its number and name beneath. On phones the panels
 * stack: each a short strip with its number and name, the chosen one
 * opening tall.
 * ------------------------------------------------------------------------- */
import { useId, useRef, useState, type CSSProperties } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import type { IndividualTreatment } from "@/content/individualTreatments";
import type { ImageSlot } from "@/content/images";
import { responsive } from "@/lib/media";

const number = (index: number) => String(index + 1).padStart(2, "0");

type Concerns = { heading: string; items: string[] };

function StepGallery({
  items,
  photos,
  concerns,
}: {
  items: string[];
  photos: ImageSlot[];
  concerns?: Concerns;
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="tt-gallery-row">
      {/* The Targeted Concerns before step 01 (Signature, the owner, 22
          December 2026): their heading and the pills, set vertically as
          the steps' names, the pills in the deep green. */}
      {concerns ? (
        <div className="tt-gallery-concerns">
          <h3 className="tt-gallery-concerns-heading">{concerns.heading}</h3>
          <ul className="tt-gallery-concerns-list">
            {concerns.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    <ol className="tt-gallery" style={{ "--count": items.length } as CSSProperties}>
      {items.map((step, index) => {
        const open = index === active;
        const photo = photos[index];
        return (
          <li key={step} data-open={open || undefined} style={{ "--step": index } as CSSProperties}>
            <button
              type="button"
              className="tt-panel"
              aria-expanded={open}
              onClick={() => setActive(index)}
              onFocus={() => setActive(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
            >
              <img
                className="tt-panel-photo"
                {...responsive(photo.src, "(max-width: 760px) 92vw, 640px")}
                alt={photo.alt}
                style={photo.focus ? { objectPosition: photo.focus } : undefined}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span className="tt-panel-shade" aria-hidden="true" />
              {/* Closed: the number and name, set vertically. */}
              <span className="tt-panel-spine" aria-hidden="true">
                <span className="tt-panel-number">{number(index)}</span>
                <span className="tt-panel-name">{step}</span>
              </span>
              {/* Open: the same beneath the photograph (the button's name). */}
              <span className="tt-panel-caption">
                <span className="tt-panel-number">{number(index)}</span>
                <span className="tt-panel-name">{step}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
    </div>
  );
}

export function TreatmentSteps({
  section,
}: {
  section: NonNullable<IndividualTreatment["steps"]>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();
  const gallery = Boolean(section.photos && section.photos.length === section.items.length);

  return (
    <section ref={sectionRef} className="tt-section tt-steps" aria-labelledby={headingId}>
      <div className="tt-wrap">
        <header className="tt-copy tt-steps-head">
          {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
          <h2 className="tt-title" id={headingId}>
            {section.heading}
          </h2>
          {section.lead ? <p className="tt-body">{section.lead}</p> : null}
        </header>
        {/* Without photographs, the Targeted Concerns under the heading: a
            small heading and the outlined pills. */}
        {section.concerns && !gallery ? (
          <div className="tt-steps-concerns">
            <h3 className="tt-steps-concerns-heading">{section.concerns.heading}</h3>
            <ul className="tt-concerns-list">
              {section.concerns.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {gallery ? (
          <StepGallery items={section.items} photos={section.photos!} concerns={section.concerns} />
        ) : (
        <ol
          className="tt-steps-list"
          style={{ "--rows": Math.ceil(section.items.length / 2) } as CSSProperties}
        >
          {section.items.map((step, index) => (
            <li key={step} style={{ "--step": index } as CSSProperties}>
              <span className="tt-step-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="tt-step-name">{step}</span>
            </li>
          ))}
        </ol>
        )}
        {section.note ? <p className="tt-body tt-steps-note">{section.note}</p> : null}
        {/* The statement under the photographs, in quotation marks
            (Signature, the owner, 22 December 2026; the marks are the
            paragraph's ::before and ::after). */}
        {section.quote ? (
          <blockquote className="tt-steps-quote">
            <p>{section.quote}</p>
          </blockquote>
        ) : null}
      </div>
    </section>
  );
}
