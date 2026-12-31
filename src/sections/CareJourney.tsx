/* ---------------------------------------------------------------------------
 * 05 The KOMO experience: six steps, moved by the scroll.
 *
 * Two columns (the owner, 31 December 2026: "split the scrolling texts on
 * the left, and the images [mostly vertical] on the right"): the heading and
 * the six steps (src/content/firstVisit.ts) on the left, each with its
 * number and a fine line; one upright photograph on the right, which
 * changes with the step. The open step shows its words. On phones the
 * heading comes first, then the photograph, then the open step. No timer.
 *
 * THE SCROLL LOCK (screens tall enough, index.css; not with reduced
 * motion): the section is held on screen while the page scrolls a further
 * --care-lock. That distance is six equal bands, one per step: the open
 * step follows the band the scroll is in, and its line fills as the scroll
 * crosses its band (--care-band). Elsewhere the page scrolls normally and a
 * step opens only when chosen.
 *
 * Any step can be chosen at any time (click, tap, Enter, arrow keys, Home,
 * End); with the lock, the page moves to the middle of that step's band,
 * and the held view does not move. Every open step takes the height of the
 * longest, so the section never changes height.
 * ------------------------------------------------------------------------- */
import { linkProps } from "@/content/routes";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Arrow } from "@/components/Arrow";
import { visitPhotos } from "@/content/firstVisit";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { fill, ui } from "@/content/ui";

export const CARE_JOURNEY = ui.careJourney;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Drawn width of the photograph (index.css, .care-figure). */
const PHOTO_SIZES = "(max-width: 767px) 100vw, max(60vw, 80vh)";

/** The point each photograph keeps in its frame (object-position), in the
    order of the steps. */
const FOCUS = ["50% 50%", "38% 50%", "50% 35%", "50% 45%", "50% 35%", "50% 46%"];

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
  const length = parseFloat(getComputedStyle(section!, "::after").height);
  if (!(length > 8)) return null;
  const sectionTop = section!.getBoundingClientRect().top + window.scrollY;
  const start =
    sectionTop + parseFloat(getComputedStyle(section!).paddingTop) - parseFloat(style.top);
  return { start, length };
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
        return;
      }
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
          {/* The heading and the six steps. On phones the photograph lies
              between them (index.css). */}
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
                    style={{ objectPosition: FOCUS[index] }}
                  />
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
