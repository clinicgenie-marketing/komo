/* ---------------------------------------------------------------------------
 * 05 Your KOMO Care Journey
 *
 * The first-visit journey (src/content/firstVisit.ts) as one editorial
 * composition: the heading, a six-stage progress line, one large treatment
 * photograph across the whole screen and the chosen stage's words in a glass
 * panel over its lower right (across its foot on phones).
 *
 * The progress line is the only control. Choosing a stage crossfades the
 * photograph and changes the panel's words; the photograph's frame and the
 * panel stay where they are (the panel is as tall as its longest stage, so
 * nothing shifts). All of the motion is CSS, driven by one piece of state:
 * a quick run of choices simply settles on the last one.
 *
 * The page scrolls normally throughout: nothing is pinned, timed or snapped.
 * ------------------------------------------------------------------------- */
import { linkProps } from "@/content/routes";
import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Arrow } from "@/components/Arrow";
import { visitPhotos } from "@/content/firstVisit";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

export const CARE_JOURNEY = {
  eyebrow: "The KOMO experience",
  title: "From the first look to the finishing touch",
  lead: "Thoughtful care, from the moment you arrive.",
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Drawn width of the photograph: the whole screen, edge to edge. */
const PHOTO_SIZES = "100vw";

/**
 * Where each photograph's crop is centred (CSS object-position): `wide` in
 * the desktop composition, a shallow frame beside the words; `stacked` in
 * the taller frame of tablets and phones, where the words sit beneath it.
 */
const FOCUS: Record<string, { wide: string; stacked: string }> = {
  Scanning: { wide: "50% 24%", stacked: "34% 40%" },
  Imaging: { wide: "50% 34%", stacked: "42% 40%" },
  Discussion: { wide: "50% 40%", stacked: "50% 40%" },
  Basin: { wide: "50% 22%", stacked: "62% 30%" },
  Massage: { wide: "50% 44%", stacked: "46% 40%" },
  Care: { wide: "50% 52%", stacked: "50% 46%" },
};
const DEFAULT_FOCUS = { wide: "50% 50%", stacked: "50% 50%" };

const pad = (value: number) => String(value).padStart(2, "0");

export function CareJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  /** Spoken once a visitor has chosen a stage (never on load). */
  const [announcement, setAnnouncement] = useState("");
  const count = visitPhotos.length;

  // Entrance, once: the heading, the progress line, the photograph, then the
  // stage's words (index.css staggers them). Without this, or with reduced
  // motion, everything is simply there.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia(REDUCED_MOTION).matches) return;
    if (!("IntersectionObserver" in window)) return;
    section.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      (entries) => {
        // Seen, or already scrolled past (a jump down the page).
        if (!entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)) {
          return;
        }
        section.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, []);

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setAnnouncement(`Step ${index + 1} of ${count}: ${visitPhotos[index].caption}`);
  };

  /** Arrow keys walk the stages; Home and End go to the first and last. */
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(count - 1, next));
    buttons.current[next]?.focus();
    select(next);
  };

  return (
    <section id="first-visit" className="care" ref={sectionRef} aria-labelledby="care-heading">
      <div className="care-view">
        <header className="care-head">
          <p className="care-eyebrow">{CARE_JOURNEY.eyebrow}</p>
          <h2 className="care-heading" id="care-heading">
            {CARE_JOURNEY.title}
          </h2>
        </header>

        <div className="care-stage">
          {/* The six stages: the journey's progress, and its only control.
              From 640px it lies over the top of the photograph (index.css). */}
          <ol className="care-steps" aria-label="Care journey stages">
            {visitPhotos.map((photo, index) => (
              <li
                key={photo.caption}
                className="care-step"
                data-state={index < active ? "done" : index === active ? "active" : "upcoming"}
              >
                <button
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  className="care-step-button"
                  aria-label={`Step ${index + 1} of ${count}: ${photo.caption}`}
                  aria-current={index === active ? "step" : undefined}
                  aria-controls="care-panel"
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span className="care-step-dot" aria-hidden="true" />
                  <span className="care-step-label">
                    <span className="care-step-number">{pad(index + 1)}</span>
                    {photo.caption}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* One frame; the six photographs lie in it and crossfade. */}
          <div className="care-photos" style={{ backgroundColor: mediaColor(visitPhotos[0].src) }}>
            {visitPhotos.map((photo, index) => {
              const entry = mediaEntry(photo.src);
              const focus = FOCUS[photo.caption] ?? DEFAULT_FOCUS;
              return (
                <img
                  key={photo.caption}
                  className="care-photo"
                  data-active={index === active ? "" : undefined}
                  {...responsive(photo.src, PHOTO_SIZES)}
                  width={entry?.width}
                  height={entry?.height}
                  alt={photo.alt}
                  aria-hidden={index === active ? undefined : true}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={
                    {
                      "--care-focus": focus.wide,
                      "--care-focus-stacked": focus.stacked,
                    } as CSSProperties
                  }
                />
              );
            })}
          </div>

          {/* The stage's words: the block stays put; only the words change.
              Every stage lies in the one cell, so it keeps the height of
              the longest. */}
          <div className="care-panel" id="care-panel" role="group" aria-label="Current stage">
            <div className="care-panes">
              {visitPhotos.map((photo, index) => {
                const current = index === active;
                const links = photo.links?.filter((link) => link.href) ?? [];
                return (
                  <div
                    key={photo.caption}
                    className="care-pane"
                    data-active={current ? "" : undefined}
                    aria-hidden={current ? undefined : true}
                    inert={!current}
                  >
                    {/* The step count, for screen readers only. */}
                    <p className="sr-only">
                      Step {index + 1} of {count}
                    </p>
                    <h3 className="care-title">{photo.caption}</h3>
                    <p className="care-body">{photo.body}</p>
                    {links.length ? (
                      <ul className="care-links">
                        {links.map((link) => (
                          <li key={link.label}>
                            <a className="session-detail-link" {...linkProps(link.href!)}>
                              {link.label} <Arrow />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
