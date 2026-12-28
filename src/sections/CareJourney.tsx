/* ---------------------------------------------------------------------------
 * 05 Your KOMO Care Journey: a slideshow moved by the scroll.
 *
 * The first-visit journey (src/content/firstVisit.ts) as one composition:
 * the heading; on the left a rail of the six stages, each with its number
 * and a fine line; and one photograph across the whole screen, which
 * changes with the stage. On desktop the photograph fills the screen's
 * height and the heading and the rail lie inside it, over its left, on one
 * pane of linen glass (the panel family of the sessions scene). The open stage shows its words and the photograph
 * crossfades to it. On phones and tablets the photograph comes first and
 * the rail follows beneath it. There is no timer.
 *
 * THE SCROLL LOCK (desktop screens tall enough, index.css; not with reduced
 * motion): the heading and the slideshow are held on screen while the page
 * scrolls a further --care-lock. That distance is six equal bands, one per
 * stage: the open stage follows the band the scroll is in, and its line
 * fills as the scroll crosses its band (--care-band). After the last stage
 * the view eases out: still held, it starts up from rest and gathers speed
 * until it moves with the page as the hold ends (--care-out-y), and its
 * layers part in parallax: the pane leaves fastest, the photograph drifts
 * slowest (--care-par). Elsewhere the page
 * scrolls normally and a stage opens only when chosen.
 *
 * Any stage can be chosen at any time (click, tap, Enter, arrow keys, Home,
 * End); with the lock, the page moves to the middle of that stage's band,
 * and the held view does not move. Every open stage takes the height of
 * the longest, so the section never changes height.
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
import { Arrow } from "@/components/Arrow";
import { visitPhotos } from "@/content/firstVisit";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { fill, ui } from "@/content/ui";

export const CARE_JOURNEY = ui.careJourney;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Drawn width of the photograph: the whole screen; on desktop the frame
    fills the screen's height, so a wide photograph is drawn wider still
    (up to about 1.4 screens for these 2.2:1 photographs). */
const PHOTO_SIZES = "(max-width: 1023px) 100vw, 140vw";

/**
 * How each photograph sits in its frame.
 *
 * Desktop: the frame is the whole screen, with the glass pane over its
 * left. Each photograph is drawn at its own shape, the frame's height (or
 * more, where the screen is wider than the photograph), and slid sideways
 * so the point `clear` of the way across it (0 to 1, where its subject
 * begins) falls just right of the pane, as far as it can without leaving
 * an edge of the frame uncovered (index.css, .care-photo). `y`: where the
 * spare height is cropped, if any (0 top, 1 bottom).
 *
 * `x` (the owner, 17 December 2026): where the people are, 0 to 1 across
 * the photograph. On desktop that point is placed a little right of the
 * frame's middle (index.css, .care-photo), as near as the frame allows;
 * this replaces `clear` there. Change `x` to move a photograph.
 *
 * Phones and tablets: `stacked`, the crop (object-position) in the frame
 * there.
 */
type Focus = { clear: number; x: number; y?: number; stacked: string };

// Set for the photographs of 11 December 2026 (public/images/11 dec
// update): Scanning, Discussion and Care moved across so the screen and
// both faces stay in the frame.
const FOCUS: Record<string, Focus> = {
  // The consultant with the scalp camera; the screen on the right.
  Scanning: { clear: 0.31, x: 0.43, stacked: "46% 40%" },
  // The consultant showing the guest her scalp image on a tablet; the palm
  // on the right.
  Imaging: { clear: 0.24, x: 0.53, y: 0.3, stacked: "50% 40%" },
  // The consultant leaning in, the guest writing on the right.
  Discussion: { clear: 0.26, x: 0.5, stacked: "48% 40%" },
  // The guest's face at the basin and the therapist's hands.
  Cleansing: { clear: 0.33, x: 0.55, stacked: "56% 40%" },
  // The gua sha in the therapist's hands, over the eye pillow.
  Massage: { clear: 0.3, x: 0.52, stacked: "52% 40%" },
  // The hand on the bottle and the guest's face.
  Care: { clear: 0.34, x: 0.55, stacked: "58% 40%" },
};
/** The six photographs in order (their captions are words, and change with
    the language; the focus belongs to the photograph). */
const FOCUS_ORDER = ["Scanning", "Imaging", "Discussion", "Cleansing", "Massage", "Care"];
const DEFAULT_FOCUS: Focus = { clear: 0.3, x: 0.5, stacked: "50% 50%" };

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * The scroll lock, where there is one (index.css): the scroll position at
 * which the view is first held and the length of the hold. Null where the
 * section scrolls normally.
 */
function scrollLock(section: HTMLElement | null) {
  const view = section?.querySelector<HTMLElement>(".care-view");
  if (!view) return null;
  const style = getComputedStyle(view);
  if (style.position !== "sticky") return null;
  // The hold: the six stages, then the ease-out (--care-out, in svh).
  const total = parseFloat(getComputedStyle(section!, "::after").height);
  const out =
    (parseFloat(getComputedStyle(section!).getPropertyValue("--care-out")) / 100) *
      window.innerHeight || 0;
  const length = total - out;
  if (!(length > 8)) return null;
  const sectionTop = section!.getBoundingClientRect().top + window.scrollY;
  const start =
    sectionTop + parseFloat(getComputedStyle(section!).paddingTop) - parseFloat(style.top);
  return { start, length, out };
}

export function CareJourney() {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  /** Spoken once a visitor has chosen a stage (never on load, never by the
      scroll). */
  const [announcement, setAnnouncement] = useState("");
  const [still, setStill] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  const count = visitPhotos.length;
  // The stage the scroll last set, so a small scroll within one band never
  // undoes a choice.
  const band = useRef(0);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setStill(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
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

  // The scroll lock: the open stage follows the band the scroll is in, and
  // its line fills across the band. One read per frame, only while
  // scrolling.
  useEffect(() => {
    const section = sectionRef.current;
    if (still || !section) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const lock = scrollLock(section);
      if (!lock) {
        section.style.removeProperty("--care-band");
        section.style.removeProperty("--care-out-y");
        section.style.removeProperty("--care-par");
        section.style.removeProperty("--care-par-s");
        return;
      }
      // Parallax as the section leaves: the scroll past the six stages
      // (index.css). Only while it can be on screen.
      const past = Math.max(
        0,
        Math.min(window.innerHeight * 1.6, window.scrollY - lock.start - lock.length),
      );
      const figureH =
        section.querySelector<HTMLElement>(".care-figure")?.offsetHeight || window.innerHeight;
      section.style.setProperty("--care-par", past.toFixed(1));
      section.style.setProperty("--care-par-s", (1 + (past * 0.3) / figureH).toFixed(4));
      // The ease-out after the last stage: from rest, gathering speed until
      // the view moves with the page as the hold ends (y = d² / 2·out, whose
      // speed runs 0 to 1). Held at its end once the hold has let go.
      const beyond = Math.max(0, Math.min(lock.out, window.scrollY - lock.start - lock.length));
      section.style.setProperty(
        "--care-out-y",
        lock.out ? ((beyond * beyond) / (2 * lock.out)).toFixed(1) : "0",
      );
      const progress = Math.max(0, Math.min(1, (window.scrollY - lock.start) / lock.length));
      const next = Math.min(count - 1, Math.floor(progress * count));
      section.style.setProperty("--care-band", String(Math.min(1, progress * count - next)));
      if (next === band.current) return;
      band.current = next;
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    read();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [still, count]);

  /** A stage chosen by the visitor. With the scroll lock, the page moves to
      the middle of its band (the view is held, so nothing on screen jumps). */
  const select = (index: number) => {
    if (index === active) return;
    band.current = index;
    setActive(index);
    setAnnouncement(`${fill(ui.step, { n: index + 1, total: count })} ${visitPhotos[index].caption}`);
    const lock = scrollLock(sectionRef.current);
    if (lock && !still) {
      window.scrollTo({
        top: Math.round(lock.start + ((index + 0.5) / count) * lock.length),
        behavior: "instant",
      });
    }
  };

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

  return (
    <section
      id="first-visit"
      className="care"
      ref={sectionRef}
      aria-labelledby="care-heading"
      data-still={still || undefined}
    >
      <div className="care-view">
        <div className="care-stage">
          {/* The pane (desktop: linen glass over the photograph's left): the
              eyebrow and heading, then the rail of the six stages and the
              open stage's words. Phones: no pane; the heading leads, above
              the photograph, and the rail follows beneath it. */}
          <div className="care-pane">
            <header className="care-head">
              <p className="care-eyebrow">{CARE_JOURNEY.eyebrow}</p>
              <h2 className="care-heading" id="care-heading">
                {CARE_JOURNEY.title}
              </h2>
            </header>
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
                    {/* The stage's line. With the scroll lock, the open
                      stage's fills as the scroll crosses its band. */}
                    <span className="care-step-line" aria-hidden="true">
                      <span className="care-step-fill" />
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
                            {fill(ui.step, { n: index + 1, total: count })}{" "}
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
          </div>

          {/* One frame; the six photographs lie in it and crossfade. */}
          <div className="care-figure">
            <div
              className="care-photos"
              style={{ backgroundColor: mediaColor(visitPhotos[0].src) }}
            >
              {visitPhotos.map((photo, index) => {
                const entry = mediaEntry(photo.src);
                const focus = FOCUS[FOCUS_ORDER[index]] ?? DEFAULT_FOCUS;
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
                        "--care-ratio": entry ? entry.width / entry.height : 16 / 9,
                        "--care-clear": focus.clear,
                        "--care-x": focus.x,
                        "--care-y": focus.y ?? 0.4,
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
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </section>
  );
}
