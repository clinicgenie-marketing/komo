/* ---------------------------------------------------------------------------
 * Individual treatment 04: Finding Your Ritual.
 *
 * In the homepage's toggle format (concerns/RelaxationShowcase.tsx). Across
 * the top, centred: an eyebrow, the heading and the comparison paragraph.
 * Then the photograph on the left and on the right a toggle between the
 * treatments and the chosen one's length, name, description and action
 * (photograph first on phones). No prices here (the owner, 8 December
 * 2026). The photograph changes with the toggle, frost to clarity
 * (index.css .tshow-shot); the treatments' words and actions fade across in
 * one shared cell, so nothing below moves. The comparison of every first
 * visit follows, centred beneath, as a quiet link.
 *
 * The toggle, panels and photograph reuse the homepage's classes
 * (index.css .relax-*, .cshow-panel, .tshow-*); this section's own sizes
 * and entrance are in individual-treatment.css (.tt-choose). Data:
 * src/content/individualTreatments.ts.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Arrow } from "@/components/Arrow";
import { useTrialReveal } from "@/components/TrialCollection";
import type { IndividualTreatment } from "@/content/individualTreatments";
import { linkProps } from "@/content/routes";
import { mediaEntry, responsive } from "@/lib/media";

const SIZES = "(max-width: 860px) 92vw, min(46vw, 600px)";
/** Phones and upright tablets: a treatment's mobile crop, where it has one. */
const MOBILE = "(max-width: 860px)";

function useMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(MOBILE);
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return mobile;
}

export function TreatmentComparison({
  section,
}: {
  section: NonNullable<IndividualTreatment["comparison"]>;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const id = useId();
  const headingId = `${id}-heading`;
  const mobile = useMobile();
  const [chosen, setChosen] = useState(0);
  /** The photograph shown before, held beneath until it is covered. */
  const [under, setUnder] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const { items } = section;
  if (!items.length) return null;

  const choose = (index: number) => {
    if (index === chosen) return;
    setUnder(chosen);
    setChosen(index);
  };

  // Arrow keys move between the sides, as in any tab list.
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    choose(next);
    buttons.current[next]?.focus();
  };

  return (
    <section
      ref={sectionRef}
      className="tt-section tt-choose"
      aria-labelledby={headingId}
      style={{ "--tt-count": items.length } as CSSProperties}
    >
      <div className="tt-wrap">
        {/* The heading and the comparison, centred across the top. */}
        <header className="tt-copy tt-choose-head">
          {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
          <h2 className="tt-title" id={headingId}>
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="tt-body">
              {paragraph}
            </p>
          ))}
        </header>

        <div className="tt-split tt-choose-body">
          <div className="tt-choose-figure">
            <div className="tshow-photo">
              {items.map((item, index) => {
                const image = (mobile && item.photo.mobileImage) || item.photo.image;
                const focus = (mobile && item.photo.mobileFocus) || item.photo.focus || "50% 50%";
                const entry = mediaEntry(image.src);
                return (
                  <img
                    key={item.id}
                    {...responsive(image.src, SIZES)}
                    className="tshow-shot"
                    data-state={index === chosen ? "on" : index === under ? "under" : undefined}
                    width={entry?.width}
                    height={entry?.height}
                    alt={image.alt}
                    aria-hidden={index === chosen ? undefined : true}
                    style={{ objectPosition: focus }}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                );
              })}
            </div>
          </div>

          <div className="tt-copy tt-choose-info">
            <div
              className="relax-toggle tt-choose-toggle"
              role="tablist"
              aria-labelledby={headingId}
              style={{ "--chosen": chosen, "--sides": items.length } as CSSProperties}
            >
              <span className="relax-toggle-thumb" aria-hidden="true" />
              {items.map((item, index) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${item.id}`}
                  className="relax-toggle-option"
                  aria-selected={index === chosen}
                  aria-controls={`${id}-panel-${item.id}`}
                  tabIndex={index === chosen ? 0 : -1}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  {item.toggle ?? item.name}
                </button>
              ))}
            </div>

            <div className="relax-panels">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  id={`${id}-panel-${item.id}`}
                  className="cshow-panel"
                  role="tabpanel"
                  aria-labelledby={`${id}-tab-${item.id}`}
                  data-treatment={item.id}
                  data-active={index === chosen || undefined}
                  inert={index !== chosen}
                >
                  <p className="relax-time">{item.duration}</p>
                  <h3 className="relax-name">{item.name}</h3>
                  {item.description ? <p className="relax-experience">{item.description}</p> : null}
                  {/* The treatment's own action, under its description. */}
                  {item.cta ? (
                    <a className="arrange-button tt-choose-cta" {...linkProps(item.cta.href)}>
                      {item.cta.label}
                      <Arrow />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Every session compared, under the chosen one's Book button
                (the owner, 18 December 2026). */}
            <a className="tt-choose-more" {...linkProps(section.cta.href)}>
              {section.cta.label}
              <Arrow />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
