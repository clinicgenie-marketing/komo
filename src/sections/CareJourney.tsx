/* ---------------------------------------------------------------------------
 * 05 Your KOMO Care Journey: a timed slideshow.
 *
 * The first-visit journey (src/content/firstVisit.ts) as one composition:
 * the heading; on the left a rail of the six stages, each with its number
 * and a fine line; and one photograph across the whole screen, which
 * changes with the stage. On desktop the rail lies inside the photograph,
 * over its left, on a pane of linen glass (the panel family of the
 * sessions scene). The open stage shows its words; its line fills over DWELL
 * seconds (the timer) and, when full, the next stage opens and the
 * photograph crossfades. After the last stage it begins again. On phones
 * and tablets the photograph comes first and the rail follows beneath it.
 *
 * THE TIMER is one CSS animation on the open stage's line: when it ends,
 * the next stage is chosen. It runs only while the section is on screen
 * and the tab is visible; it waits while a mouse is over the slideshow or
 * the keyboard's focus is inside it; and the button on the photograph
 * pauses and resumes it. With reduced motion there is no timer: the stages
 * change only when chosen.
 *
 * Any stage can be chosen at any time (click, tap, Enter, arrow keys, Home,
 * End); the timer carries on from there. Every open stage takes the height
 * of the longest, so the section never changes height as it plays.
 *
 * The page scrolls normally throughout: nothing is pinned or snapped.
 * ------------------------------------------------------------------------- */
import { linkProps } from "@/content/routes";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Pause, Play } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { visitPhotos } from "@/content/firstVisit";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

export const CARE_JOURNEY = {
  eyebrow: "The KOMO experience",
  title: "From the first look to the finishing touch",
  lead: "Thoughtful care, from the moment you arrive.",
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Drawn width of the photograph: the whole screen (on desktop up to a
    third more: each is drawn wider than the frame, see FOCUS). */
const PHOTO_SIZES = "(max-width: 1023px) 100vw, 135vw";

/** Seconds a stage stays open before the next (index.css reads it as
    --care-dwell). */
const DWELL = 6.5;

/**
 * How each photograph sits in its frame.
 *
 * Desktop: the frame is shallow and runs the whole width of the screen,
 * with the rail's glass pane over its left. `clear` is how far across the
 * photograph (0 to 1) its subject begins: the photograph is drawn wide
 * enough, from the frame's left edge, for that point to fall just right of
 * the pane (index.css, .care-photo), so nobody is hidden behind it at any
 * screen width. `wide` is the crop (CSS object-position) within that.
 *
 * Phones and tablets: `stacked`, the crop in the taller frame there.
 */
type Focus = { wide: string; clear?: number; stacked: string };

// The photographs (scenes/journey-*.jpg) are wide banners, 2400 × 861:
// wider than the desktop frame, so they fill its height and the crop is
// sideways. `wide` then sets the sideways crop (its first value).
const FOCUS: Record<string, Focus> = {
  // The consultant and the guest; the screen beside them on the right.
  Scanning: { wide: "30% 50%", clear: 0.36, stacked: "50% 50%" },
  // The close-up on the screen.
  Imaging: { wide: "50% 50%", clear: 0.32, stacked: "60% 50%" },
  // The consultant's face just clear of the pane, the guest whole.
  Discussion: { wide: "50% 50%", clear: 0.31, stacked: "56% 50%" },
  // The guest's face at the basin and the therapist's hands.
  Cleansing: { wide: "50% 50%", clear: 0.36, stacked: "54% 50%" },
  // The therapist's hands and the guest under the eye pillow.
  Massage: { wide: "50% 50%", clear: 0.34, stacked: "65% 50%" },
  // The bottle and the guest's face.
  Care: { wide: "50% 50%", clear: 0.4, stacked: "60% 50%" },
};
const DEFAULT_FOCUS: Focus = { wide: "50% 50%", stacked: "50% 50%" };

const pad = (value: number) => String(value).padStart(2, "0");

export function CareJourney() {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  /** Spoken once a visitor has chosen a stage (never on load, never by the
      timer). */
  const [announcement, setAnnouncement] = useState("");
  const [still, setStill] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  // The timer: wanted (the pause button), and able to run (the section on
  // screen, the tab visible).
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const count = visitPhotos.length;

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setStill(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // On screen: at least a third of the slideshow in view, in a visible tab.
  useEffect(() => {
    const section = sectionRef.current;
    const stage = section?.querySelector(".care-stage");
    if (!stage || !("IntersectionObserver" in window)) return;
    let inView = false;
    const sync = () => setOnScreen(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // Every open stage takes the height of the longest stage's words, so the
  // rail (and the page beneath it) never moves as the stages change.
  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const words = Array.from(rail.querySelectorAll<HTMLElement>(".care-step-words"));
    const measure = () => {
      const tallest = Math.max(0, ...words.map((element) => element.offsetHeight));
      if (tallest) rail.style.setProperty("--care-open-h", `${tallest}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    words.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // Entrance, once: the heading, the rail, then the photograph (index.css
  // staggers them). Without this, or with reduced motion, everything is
  // simply there.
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

  /** A stage chosen by the visitor. */
  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setAnnouncement(`Step ${index + 1} of ${count}: ${visitPhotos[index].caption}`);
  };

  /** The timer has run out on the open stage: on to the next, and round
      again after the last. */
  const advance = () => setActive((index) => (index + 1) % count);

  /** Arrow keys walk the stages; Home and End go to the first and last. */
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    next = Math.max(0, Math.min(count - 1, next));
    buttons.current[next]?.focus();
    select(next);
  };

  const running = !still && playing && onScreen;

  return (
    <section
      id="first-visit"
      className="care"
      ref={sectionRef}
      aria-labelledby="care-heading"
      data-run={running || undefined}
      data-still={still || undefined}
      style={{ "--care-dwell": `${DWELL}s` } as CSSProperties}
    >
      <div className="care-view">
        <header className="care-head">
          <p className="care-eyebrow">{CARE_JOURNEY.eyebrow}</p>
          <h2 className="care-heading" id="care-heading">
            {CARE_JOURNEY.title}
          </h2>
        </header>

        <div className="care-stage">
          {/* The rail: the six stages, their timer and the open stage's
              words. */}
          <ol className="care-rail" ref={railRef}>
            {visitPhotos.map((photo, index) => {
              const current = index === active;
              const links = photo.links?.filter((link) => link.href) ?? [];
              return (
                <li
                  key={photo.caption}
                  className="care-step"
                  data-state={index < active ? "done" : current ? "active" : "upcoming"}
                >
                  <span className="care-step-number" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  {/* The stage's line. The open stage's fills as its time
                      runs; when it is full the next stage opens. */}
                  <span className="care-step-line" aria-hidden="true">
                    <span
                      className="care-step-fill"
                      onAnimationEnd={current ? advance : undefined}
                    />
                  </span>
                  <div className="care-step-main">
                    <h3 className="care-step-title">
                      <button
                        ref={(node) => {
                          buttons.current[index] = node;
                        }}
                        type="button"
                        className="care-step-button"
                        id={`${id}-step-${index}`}
                        aria-expanded={current}
                        aria-controls={`${id}-words-${index}`}
                        onClick={() => select(index)}
                        onKeyDown={(event) => onKeyDown(event, index)}
                      >
                        <span className="sr-only">
                          Step {index + 1} of {count}:{" "}
                        </span>
                        {photo.caption}
                      </button>
                    </h3>
                    <div
                      className="care-step-body"
                      id={`${id}-words-${index}`}
                      role="region"
                      aria-labelledby={`${id}-step-${index}`}
                      inert={!current}
                    >
                      <div className="care-step-words">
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
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* One frame; the six photographs lie in it and crossfade. */}
          <div className="care-figure">
            <div
              className="care-photos"
              style={{ backgroundColor: mediaColor(visitPhotos[0].src) }}
            >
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
                        "--care-clear": focus.clear,
                        "--care-focus-stacked": focus.stacked,
                      } as CSSProperties
                    }
                  />
                );
              })}
            </div>
            {/* Where the slideshow is, on the photograph. */}
            <p className="care-chip" aria-hidden="true">
              <span>{pad(active + 1)}</span> / {pad(count)}
            </p>
            {/* Pause and resume the timer (not offered with reduced motion,
                where there is none). */}
            {still ? null : (
              <button
                type="button"
                className="care-toggle"
                aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
                onClick={() => setPlaying((value) => !value)}
              >
                {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
