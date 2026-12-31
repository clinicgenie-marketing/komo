/* ---------------------------------------------------------------------------
 * 02 Problems & Concerns: KOMO Concern Discovery ("What brings you to
 * KOMO?"), on the Botanical Veil ground.
 *
 * Three zones on a light botanical ground: the eyebrow, heading and
 * supporting line, centred; five concerns on one straight line (tabs); and
 * beneath them the selected concern.
 *
 *   - Concerns 01–04 share the standard layout: one large photograph
 *     (alone: no concern has a close-up at present, concernDiscovery.ts);
 *     beside it the concern in the visitor's words, a question, the explanation, the care
 *     to explore and a link to that care's page. Below 1024px the
 *     photograph comes first and the words follow.
 *   - The fifth, Relaxation, is two Scalp SPA services in the same layout,
 *     with a toggle between them (concerns/RelaxationShowcase.tsx).
 *
 * THE GROUND. Two flat, pre-frosted pictures lie in the section, always
 * mounted: leaf-ground-08 (concerns 01–04) and leaf-ground-03 over it,
 * which fades in for Relaxation and out again (CSS opacity, about 1s), with
 * a faint, still water-light. Between concerns 01–04 the ground does not
 * change. On a mouse the ground drifts a few pixels towards the pointer, as
 * one plane.
 *
 * SELECTING. No hover preview; the rotation (below) runs until a visitor
 * chooses. A concern is selected by its tab (click, tap, arrow keys, Home, End) or a
 * sideways swipe on the photograph. The dot on the line slides to it; the
 * photograph clears from frost over the one before; the point, line,
 * close-up and words follow (CSS, overlapping, never blocking a click).
 *
 * THE CARE TO EXPLORE commits that care's treatment category
 * (src/lib/treatmentChoice.ts) and grows the concern's photograph into
 * Section 03's full-screen scene (src/lib/reflection.ts), exactly as
 * "Explore" did before; "Back to treatments" there returns to the concern
 * it was opened from.
 *
 * After Section 01's scroll sequence the section overlaps the hero's last
 * stretch (see `.hero.is-scrubbed + .concerns` in index.css): its content
 * (.concerns-stage) is held on screen, hidden, until Section 01's steam
 * fully covers the screen, then shown beneath it. As the steam clears the
 * entrance plays.
 *
 * SCROLL LOCK (desktop screens from 1024 x 700; index.css). The section is
 * exactly one screen and, once the steam has cleared, stays on screen while
 * the page scrolls a further --concerns-lock: that distance is five equal
 * bands, one per concern, and the concern follows the band the scroll is
 * in (both ways). Then the page moves on. A concern chosen by its tab,
 * the keyboard or a swipe moves the scroll to the middle of its band, so
 * the two always agree. Nothing is trapped: every key, wheel and touch
 * scrolls as usual. Phones, tablets and short windows have no lock: the
 * section is as tall as its content and scrolls normally.
 *
 * ROTATION (the owner, 28 December 2026: "have the content ... rotate on
 * its own. -its more about the endless scrolling"). The scroll lock above
 * is switched off (index.css, --concerns-lock: 0svh), so the section is one
 * screen of scrolling; while it is on screen the concerns change by
 * themselves every ROTATE_MS, all six and round again, starting from the
 * first once half of the photograph is in view. A mouse resting on the
 * section does not stop it (the owner, 28 December 2026: "should play on
 * its own"; the section fills the screen, so it hardly ever ran). It waits
 * only for keyboard focus, and stops for good once a visitor chooses one.
 *
 * Reduced motion: no rotation, no overlap, steam, entrance, drift or lock; a change
 * switches at once.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { CONCERNS_HEADING_ID } from "@/content/concerns";
import {
  CONCERN_DISCOVERY,
  DEFAULT_CONCERN,
  concerns,
  type Concern,
  type Relaxation,
} from "@/content/concernDiscovery";
import type { TreatmentId } from "@/content/treatments";
import { chooseTreatment } from "@/lib/treatmentChoice";
import { REFLECTION_CANCELLED, REFLECTION_ENTERED, enterReflection } from "@/lib/reflection";
import { Arrow } from "@/components/Arrow";
import { TreatmentIcon } from "@/components/TreatmentIcon";
import { SIZES, mediaColor, mediaEntry, responsive } from "@/lib/media";
import { RelaxationShowcase } from "@/sections/concerns/RelaxationShowcase";
import "@/styles/concerns-row.css";

/** The Botanical Veil grounds (public/images/backgrounds), used as they are. */
// Both toned to the deep greens of the official KOMO leaves (the owner,
// 11 December 2026).
const GROUND = "/images/backgrounds/leaf-ground-08-komo.png";
const GROUND_RELAXATION = "/images/backgrounds/leaf-ground-03-komo.png";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const standard = concerns.filter((item): item is Concern => item.kind === "concern");
const relaxation = concerns.find((item): item is Relaxation => item.kind === "relaxation");
const COUNT = concerns.length;

/** The concern the care to explore was last opened from, so the way back
    from Section 03 lands on the same photograph and tab. */
let lastOpened = DEFAULT_CONCERN;

/** A treatment category's concern: the one it was opened from, else the
    first that recommends it. */
function concernOf(id: string) {
  const opened = concerns[lastOpened];
  if (opened.kind === "concern" && opened.care?.treatment === id) return lastOpened;
  return concerns.findIndex((item) => item.kind === "concern" && item.care?.treatment === id);
}

/** Scroll position of Section 03's scene (the top of the sessions/range journey). */
export function sessionsScrollY() {
  const scene = document.getElementById("sessions");
  return scene ? scene.getBoundingClientRect().top + window.scrollY : window.scrollY;
}

/**
 * The scroll lock, where there is one (index.css): the scroll position at
 * which it begins (the stage in place, the steam cleared) and its length.
 * Null where the section scrolls normally.
 */
function scrollLock() {
  const section = document.getElementById("concerns");
  const stage = section?.querySelector<HTMLElement>(".concerns-stage");
  const overlap = section?.querySelector<HTMLElement>(".concerns-overlap");
  if (!section || !stage || !overlap) return null;
  if (getComputedStyle(stage).position !== "sticky") return null;
  const length = section.offsetHeight - overlap.offsetHeight - stage.offsetHeight;
  if (length < 8) return null;
  return {
    start: section.getBoundingClientRect().top + window.scrollY + overlap.offsetHeight,
    length,
  };
}

/** The middle of a concern's band of the lock. */
const bandY = (lock: { start: number; length: number }, index: number) =>
  Math.round(lock.start + ((index + 0.5) / COUNT) * lock.length);

/**
 * Scroll position where Section 02 is in place: its stage at rest, just
 * after the steam hold. With the scroll lock and a treatment named, the
 * middle of that treatment's concern's band, so the scroll and the concern
 * on show agree.
 */
export function treatmentsScrollY(id?: string) {
  const section = document.getElementById("concerns");
  if (!section) return window.scrollY;
  const lock = scrollLock();
  if (lock) return id ? bandY(lock, Math.max(0, concernOf(id))) : lock.start;
  const overlap = section.querySelector<HTMLElement>(".concerns-overlap");
  const hold = overlap && getComputedStyle(overlap).display !== "none" ? overlap.offsetHeight : 0;
  return section.getBoundingClientRect().top + window.scrollY + hold;
}

/** Everything in Section 02 but the photograph that grows: faded while the
    photograph opens Section 03 (and restored on the way back). */
export function treatmentsRest(_id: string) {
  const section = document.getElementById("concerns");
  if (!section) return [];
  return Array.from(
    section.querySelectorAll<HTMLElement>(
      ".concerns-grounds, .tshow-head, .tshow-nav, .cshow-info, .cshow-closeup, .cshow-note",
    ),
  );
}

/** A treatment's concern tab (focus returns here from Section 03). */
export function treatmentBox(id: string) {
  const index = Math.max(0, concernOf(id));
  return document.querySelectorAll<HTMLButtonElement>("#concerns .cnav-item")[index] ?? null;
}

/** The photograph's frame (one for the four standard concerns). */
const photoFrame = () => document.querySelector<HTMLElement>(".tshow-photo");

/** Selects a treatment's concern at once, without the transition (set by
    the component while it is mounted). */
let showAtOnce: (index: number) => void = () => {};

/** The frame, showing the treatment's concern photograph, brought into view
    first if it is off screen (short screens, phones). */
export function treatmentPhoto(id: TreatmentId) {
  const index = concernOf(id);
  if (index >= 0) showAtOnce(index);
  const photo = photoFrame();
  if (!photo) return null;
  const rect = photo.getBoundingClientRect();
  const top = 80;
  if (rect.top < top || rect.bottom > window.innerHeight) {
    window.scrollTo({
      top: window.scrollY + rect.top - Math.max(top, (window.innerHeight - rect.height) / 2),
      behavior: "instant",
    });
  }
  return photo;
}

/** Full-screen copies already requested (one prefetch per photograph). */
const prefetched = new Set<string>();

/** Fetch the full-screen size of a photograph ahead of its zoom into
    Section 03 (reflection.ts), so it lands on a loaded picture. */
function prefetchFull(src: string) {
  if (prefetched.has(src)) return;
  prefetched.add(src);
  const props = responsive(src, SIZES.full);
  if (!props.srcSet) return;
  const img = new Image();
  img.sizes = props.sizes;
  img.srcset = props.srcSet;
  img.decode().catch(() => {});
}

/** Milliseconds: the photographs' frost-to-clarity change (index.css). */
const CLEAR_MS = 1100;
/** Milliseconds each concern stays before the next takes its place. */
const ROTATE_MS = 2000;
/** Milliseconds: the entrance, start to finish (index.css `tshow-in`). */
const ENTRANCE_MS = 1700;

/** Drawn width of the photograph (css px). */
const PHOTO_SIZES = "(max-width: 1100px) 92vw, 1000px";
/** Drawn width of a close-up (css px). */
const CLOSEUP_SIZES = "(max-width: 1023px) 27vw, 190px";

/** The frame's shape at every width (index.css `.tshow-photo`). */
const FRAME_ASPECT = 5 / 4;
/** The close-up's centre in the frame, per cent (index.css `.cshow-inset`):
    where the line from the point ends. */
const INSET_AT = { x: 18, y: 92.5 };

/** The ground's drift towards the pointer, px each way from rest: one plane
    (the pictures are flat), well inside their 16px overscan (index.css). */
const DRIFT_PX = 7;

/**
 * Where a point on a photograph falls in the cropped frame, per cent. The
 * frame shows the photograph as CSS `object-fit: cover` does, centred on
 * `focus` (object-position).
 */
function spotInFrame(src: string, focus: string, spot: { x: number; y: number }) {
  const entry = mediaEntry(src);
  const [fx, fy] = focus.split(" ").map((value) => parseFloat(value) / 100);
  const aspect = entry ? entry.width / entry.height : FRAME_ASPECT;
  if (aspect < FRAME_ASPECT) {
    // Taller than the frame: cropped above and below.
    const shown = aspect / FRAME_ASPECT;
    return { x: spot.x * 100, y: ((spot.y - (1 - shown) * fy) / shown) * 100 };
  }
  const shown = FRAME_ASPECT / aspect;
  return { x: ((spot.x - (1 - shown) * fx) / shown) * 100, y: spot.y * 100 };
}

export function Concerns() {
  const id = useId();
  const tabId = (index: number) => `${id}-tab-${index}`;
  const panelId = `${id}-panel`;
  const stageRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [still, setStill] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  // The selected concern, and the standard concern whose photograph and
  // words were last on show (kept under Relaxation, so coming back to the
  // standard layout never shows an empty frame).
  const [active, setActive] = useState(DEFAULT_CONCERN);
  const [shown, setShown] = useState(DEFAULT_CONCERN);
  // The photograph beneath the one clearing in, until that one covers it.
  const [under, setUnder] = useState<number | null>(null);
  // A change made at once (the way back from Section 03).
  const [instant, setInstant] = useState(false);
  const [seen, setSeen] = useState(false);
  // The rotation: on until a visitor chooses a concern; resting while
  // the keyboard focus is on the concerns.
  const [auto, setAuto] = useState(true);
  const resting = useRef(false);
  // The section has properly arrived (half of it in view): the rotation
  // begins here, so a visitor sees it from the first concern.
  const [arrived, setArrived] = useState(false);
  const underTimer = useRef(0);
  // True from the care to explore until Section 03 has taken over: nothing
  // may change the photograph mid-zoom.
  const opening = useRef(false);
  // The band of the scroll lock the page was last in.
  const band = useRef(DEFAULT_CONCERN);

  const isRelaxation = concerns[active].kind === "relaxation";

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setStill(query.matches);
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      window.clearTimeout(underTimer.current);
    };
  }, []);

  /** Select a concern. `atOnce`: no transition. */
  const select = (index: number, atOnce = false) => {
    if (opening.current && !atOnce) return;
    const next = ((index % COUNT) + COUNT) % COUNT;
    band.current = next;
    window.clearTimeout(underTimer.current);
    setInstant(atOnce);
    setActive(next);
    if (concerns[next].kind !== "concern") return;
    // The photograph before stays beneath the new one until it is clear.
    const keep = !atOnce && !still && shown !== next;
    setUnder(keep ? shown : null);
    setShown(next);
    if (keep) underTimer.current = window.setTimeout(() => setUnder(null), CLEAR_MS);
  };

  /** A concern chosen by hand (tab, keyboard, swipe): with the scroll lock,
      the page moves to the middle of its band. The stage is held, so
      nothing on screen moves. */
  const choose = (index: number) => {
    if (opening.current) return;
    setAuto(false);
    const next = ((index % COUNT) + COUNT) % COUNT;
    select(next);
    const lock = scrollLock();
    if (lock) window.scrollTo({ top: bandY(lock, next), behavior: "instant" });
  };

  // The scroll lock: the concern follows the band the scroll is in. One
  // read per frame, only while scrolling; a concern changes only when the
  // band does, so a choice made by hand is never undone by a small scroll.
  const selectRef = useRef(select);
  selectRef.current = select;
  useEffect(() => {
    if (still) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const lock = scrollLock();
      if (!lock) return;
      const progress = (window.scrollY - lock.start) / lock.length;
      const next = Math.max(0, Math.min(COUNT - 1, Math.floor(progress * COUNT)));
      if (next === band.current || opening.current) return;
      selectRef.current(next);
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
  }, [still]);

  // The rotation: the next concern every ROTATE_MS while the section can
  // be seen, waiting while the keyboard focus is on it.
  useEffect(() => {
    if (still || !seen || !arrived || !auto) return;
    const timer = window.setInterval(() => {
      if (resting.current || opening.current || scrollLock()) return;
      selectRef.current(band.current + 1);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [still, seen, arrived, auto]);

  // The zoom into Section 03 and back (reflection.ts).
  useEffect(() => {
    let fallback = 0;
    showAtOnce = (index) => flushSync(() => select(index, true));
    const settled = () => {
      opening.current = false;
      window.clearTimeout(fallback);
    };
    armFallback = () => {
      window.clearTimeout(fallback);
      fallback = window.setTimeout(settled, 4000);
    };
    window.addEventListener(REFLECTION_ENTERED, settled);
    window.addEventListener(REFLECTION_CANCELLED, settled);
    return () => {
      showAtOnce = () => {};
      armFallback = () => {};
      window.clearTimeout(fallback);
      window.removeEventListener(REFLECTION_ENTERED, settled);
      window.removeEventListener(REFLECTION_CANCELLED, settled);
    };
    // `select` reads only state setters and refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** The care to explore: commit its treatment category, then enter the
      concern's photograph (Section 03). */
  const openCare = (index: number) => {
    const concern = concerns[index];
    if (opening.current || concern.kind !== "concern" || !concern.care) return;
    const care = concern.care;
    lastOpened = index;
    // The photograph that grows is the one on show: finish any change.
    showAtOnce(index);
    // Section 03 is put into the page now, before anything moves.
    flushSync(() => chooseTreatment(care.treatment, concern.id));
    const photo = photoRef.current;
    if (!photo || !document.getElementById("sessions")) return;
    opening.current = true;
    armFallback();
    const img = photo.querySelector<HTMLImageElement>(`.tshow-shot[data-concern="${concern.id}"]`);
    const poster = img && img.complete && img.naturalWidth >= 480 ? img.currentSrc : undefined;
    enterReflection({
      photo,
      src: concern.image.src,
      focus: concern.focus,
      poster,
      fade: treatmentsRest(care.treatment),
      targetY: sessionsScrollY,
      focusTarget: () => document.getElementById("sessions-heading"),
    });
  };

  // What can be seen: the section on screen, the stage revealed (it waits
  // hidden under the hero's steam until Hero.tsx fades it in) and the tab
  // visible. Drives the ground's drift and, as the steam clears, the
  // entrance (index.css, `data-enter`).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let inView = false;
    let entered = 0;
    let revealedBefore: boolean | null = null;

    const revealed = () => getComputedStyle(stage).visibility !== "hidden";

    /** The ground, the heading and its lines, the line of concerns, the
        photograph, then the words. */
    const playEntrance = () => {
      window.clearTimeout(entered);
      delete stage.dataset.enter;
      void stage.offsetWidth;
      stage.dataset.enter = "";
      entered = window.setTimeout(() => delete stage.dataset.enter, ENTRANCE_MS + 100);
    };

    const sync = () => {
      const isRevealed = revealed();
      if (!still && revealedBefore === false && isRevealed) playEntrance();
      revealedBefore = isRevealed;
      setSeen(inView && isRevealed && !document.hidden);
    };

    const watch = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.15;
        if (entry.intersectionRatio >= 0.5) setArrived(true);
        sync();
      },
      { threshold: [0.15, 0.5] },
    );
    watch.observe(stage.querySelector(".cshow-main") ?? stage);
    // GSAP reveals the stage through its inline style.
    const reveal = new MutationObserver(sync);
    reveal.observe(stage, { attributes: true, attributeFilter: ["style"] });
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      watch.disconnect();
      reveal.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.clearTimeout(entered);
      delete stage.dataset.enter;
    };
  }, [still]);

  // The ground drifts a few pixels towards a mouse pointer and eases back
  // to rest when it leaves (about 1.8s). One frame loop, running only while
  // there is something to move; no React state. Not on touch, not with
  // reduced motion, not while the section is out of sight.
  useEffect(() => {
    const stage = stageRef.current;
    const ground = groundRef.current;
    if (!stage || !ground || still || !seen) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    let toX = 0;
    let toY = 0;
    // Share of the remaining distance covered each frame: following, and
    // (slower) returning.
    let ease = 0.06;
    const step = () => {
      x += (toX - x) * ease;
      y += (toY - y) * ease;
      if (Math.abs(toX - x) < 0.02 && Math.abs(toY - y) < 0.02) {
        x = toX;
        y = toY;
        frame = 0;
      } else {
        frame = requestAnimationFrame(step);
      }
      ground.style.transform = x || y ? `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)` : "";
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = stage.getBoundingClientRect();
      // Away from the pointer, as something far behind glass would.
      toX = -((event.clientX - rect.left) / rect.width - 0.5) * 2 * DRIFT_PX;
      toY = -((event.clientY - rect.top) / rect.height - 0.5) * 2 * DRIFT_PX;
      ease = 0.06;
      run();
    };
    const onLeave = () => {
      toX = 0;
      toY = 0;
      ease = 0.035;
      run();
    };
    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
      ground.style.transform = "";
    };
  }, [still, seen]);

  // The stage's height, so a stage taller than the screen (phones) is held
  // by its top edge rather than its foot (index.css).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      stage.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Tabs (horizontal): arrows, Home and End move the focus and select.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === COUNT - 1 ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? COUNT - 1 : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = COUNT - 1;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  // Touch: a mostly horizontal swipe on the photograph selects the next or
  // previous concern. Vertical movement stays the page's (touch-action:
  // pan-y in index.css).
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const ground = responsive(GROUND, SIZES.full);
  const groundRelaxation = responsive(GROUND_RELAXATION, SIZES.full);

  return (
    <section
      id="concerns"
      className="concerns"
      aria-labelledby={CONCERNS_HEADING_ID}
      // The header stays a solid bar over the section.
      data-header-solid
    >
      {/* After the hero's sequence: scroll room over the hero's last stretch,
          while the stage below is held on screen beneath the steam. */}
      <div className="concerns-overlap" aria-hidden="true" />
      {/* The section's content. In normal flow this box has no effect
          (display: contents); after the hero's sequence it is held on
          screen and revealed through the steam (Hero.tsx, index.css). */}
      <div
        className="concerns-stage"
        ref={stageRef}
        data-hero-stage
        data-ground={isRelaxation ? "relaxation" : "standard"}
        data-instant={instant || undefined}
      >
        {/* The Botanical Veil: warm ivory, the two flat botanical pictures
            (both always in the page, so neither loads at the moment it is
            wanted) and a faint water-light for Relaxation (index.css). */}
        <div className="concerns-ivory" aria-hidden="true">
          <div className="concerns-grounds" ref={groundRef}>
            <img
              {...ground}
              className="concerns-botanical"
              alt=""
              decoding="async"
              draggable={false}
            />
            <img
              {...groundRelaxation}
              className="concerns-botanical concerns-botanical--relaxation"
              alt=""
              decoding="async"
              draggable={false}
            />
          </div>
          <span className="concerns-water" />
        </div>

        {/* data-row (the owner, 31 December 2026: "desktop to follow tablet
            version, image to be as big as the 6 keypoints, keypoints faded,
            only the mentioned is highlighted, also the text to be above the
            image"): one arrangement at every width, set in concerns-row.css. */}
        <div
          className="tshow cshow"
          data-row
          onFocus={(event) => {
            resting.current = event.target.matches(":focus-visible");
          }}
          onBlur={() => {
            resting.current = false;
          }}
        >
          {/* Zone A: heading and supporting line. */}
          <header className="tshow-head">
            <h2 className="concerns-heading" id={CONCERNS_HEADING_ID}>
              {CONCERN_DISCOVERY.heading}
            </h2>
            {CONCERN_DISCOVERY.lead ? <p className="concerns-lead">{CONCERN_DISCOVERY.lead}</p> : null}
          </header>

          {/* Zone B: the five concerns on one straight line. The dot is one
              element: it slides along the line to the selected concern. */}
          <div className="tshow-nav">
            <div
              className="cnav"
              role="tablist"
              aria-labelledby={CONCERNS_HEADING_ID}
              style={{ "--at": active, "--cnav-count": COUNT } as CSSProperties}
            >
              <span className="cnav-line" aria-hidden="true" />
              <span className="cnav-marker" aria-hidden="true" />
              {concerns.map((concern, index) => (
                <button
                  key={concern.id}
                  type="button"
                  role="tab"
                  id={tabId(index)}
                  className="cnav-item"
                  aria-selected={index === active}
                  aria-controls={panelId}
                  tabIndex={index === active ? 0 : -1}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onTabKey(event, index)}
                >
                  <span className="cnav-dot" aria-hidden="true" />
                  <span className="cnav-words">
                    {concern.kind === "concern" && concern.icon ? (
                      <span
                        className="cnav-icon"
                        style={{ "--icon": `url("${concern.icon}")` } as CSSProperties}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="cnav-name" data-name={concern.label}>
                      {concern.label}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Zone C: the selected concern. The standard layout and the
              Relaxation showcase are separate; only the selected one can be
              seen or reached. */}
          <div className="cshow-main" role="tabpanel" id={panelId} aria-labelledby={tabId(active)}>
            <div
              className="cshow-standard"
              data-active={!isRelaxation || undefined}
              inert={isRelaxation}
            >
              <div className="cshow-figure">
                <div className="cshow-frame">
                  {/* One frame for the four photographs. It never moves or
                    changes size; the selected photograph clears from frost
                    over the one before (index.css). */}
                  <div
                    className="tshow-photo"
                    ref={photoRef}
                    style={{ backgroundColor: mediaColor(standard[0].image.src) }}
                    onPointerDown={(event) => {
                      if (event.pointerType === "mouse") return;
                      swipe.current = { x: event.clientX, y: event.clientY };
                    }}
                    onPointerUp={(event) => {
                      const from = swipe.current;
                      swipe.current = null;
                      if (!from) return;
                      const dx = event.clientX - from.x;
                      const dy = event.clientY - from.y;
                      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
                      choose(active + (dx < 0 ? 1 : -1));
                    }}
                    onPointerCancel={() => {
                      swipe.current = null;
                    }}
                  >
                    {standard.map((concern, index) => {
                      const entry = mediaEntry(concern.image.src);
                      return (
                        <img
                          key={concern.id}
                          {...responsive(concern.image.src, PHOTO_SIZES)}
                          className="tshow-shot"
                          data-concern={concern.id}
                          data-state={
                            index === shown ? "on" : index === under ? "under" : undefined
                          }
                          width={entry?.width}
                          height={entry?.height}
                          alt={concern.image.alt}
                          aria-hidden={index === shown ? undefined : true}
                          style={{ objectPosition: concern.focus }}
                          // The first photograph is wanted at once; the rest
                          // are fetched behind it, ready before their turn.
                          fetchPriority={index === 0 ? "high" : "low"}
                          decoding="async"
                          draggable={false}
                        />
                      );
                    })}
                  </div>

                  {/* The point on the photograph, the fine straight line and
                    the close-up it leads to: the selected concern's only,
                    drawn afresh each time (keyed). */}
                  {standard.map((concern, index) => {
                    if (index !== shown || !concern.closeUp) return null;
                    const at = spotInFrame(concern.image.src, concern.focus, concern.closeUp.spot);
                    // The line, from the point to the close-up's centre: its
                    // length (per cent of the frame's width) and its angle.
                    const dx = INSET_AT.x - at.x;
                    const dy = (INSET_AT.y - at.y) / FRAME_ASPECT;
                    return (
                      <div key={concern.id} className="cshow-closeup" aria-hidden="true">
                        <span
                          className="cshow-link"
                          style={{
                            left: `${at.x}%`,
                            top: `${at.y}%`,
                            width: `${Math.hypot(dx, dy)}%`,
                            rotate: `${Math.atan2(dy, dx)}rad`,
                          }}
                        />
                        <span
                          className="cshow-spot"
                          style={{ left: `${at.x}%`, top: `${at.y}%` }}
                        />
                        <span className="cshow-inset">
                          <img
                            {...responsive(concern.closeUp.image.src, CLOSEUP_SIZES)}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                          />
                        </span>
                      </div>
                    );
                  })}
                </div>
                {/* The AI illustration note, beside the close-up it is
                    about. The room is kept for a concern without one, so
                    nothing moves. */}
                <p className="cshow-note" key={standard[shown].id}>
                  {/* The close-up note is not shown (text kept in
                      concernDiscovery.ts, CLOSE_UP_NOTE). */}
                </p>
              </div>

              {/* The words. All four lie in one cell, so the tallest sets
                  the height and nothing moves as they change. Only the one
                  on show can be reached. */}
              <div className="cshow-info">
                {standard.map((concern, index) => (
                  <div
                    key={concern.id}
                    className="cshow-panel"
                    data-active={index === shown || undefined}
                    inert={index !== shown}
                  >
                    {/* Not when it only repeats the name chosen above. */}
                    {concern.heading !== concern.label ? (
                      <h3 className="cshow-title">{concern.heading}</h3>
                    ) : null}
                    {concern.question ? <p className="cshow-question">{concern.question}</p> : null}
                    <div className="cshow-body">
                      {concern.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
{concern.care ? (
                    <button
                      type="button"
                      className="session-request cshow-care"
                      onPointerEnter={() => prefetchFull(concern.image.src)}
                      onClick={() => openCare(index)}
                    >
                      <TreatmentIcon id={concern.care.treatment} />
                      <span className="cshow-care-words">
                        <span className="cshow-care-name">{concern.care.label}</span>
                      </span>
                      <Arrow down />
                    </button>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            {relaxation ? <RelaxationShowcase relaxation={relaxation} active={isRelaxation} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Starts the safety timeout that ends an opening (set by the component). */
let armFallback: () => void = () => {};
