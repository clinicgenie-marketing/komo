/* ---------------------------------------------------------------------------
 * The Quiet Sanctuary V2.1, Immersive Interior Gallery: an outlet page's
 * step inside (the owner's brief, 10 December 2026), in place of "Which
 * outlet can I visit today?".
 *
 * The individual treatment pages' immersive section (Care, Personalised:
 * TreatmentPersonalisation.tsx, individual-treatment.css .tt-wide-*): one
 * photograph across the full width and a floating glass card over one
 * side. Here the photograph is the outlet's own interior, one of a few:
 *
 *   The photograph   the space in view, across the whole section. Choosing
 *                    another fades it in over the one in view, which stays
 *                    drawn beneath until it is covered: no empty frame.
 *   The card         eyebrow, heading and the outlet's own words; one word
 *                    per space on a single organic line (the trial
 *                    collection's arch, archFor), the chosen dot travelling
 *                    along it; then, where the outlet offers them, the
 *                    first visit prices and one action. It never moves.
 *   The filmstrip    the same spaces as small photographs, inside the large
 *                    one (its lower corner, away from the card).
 *
 * The words and the filmstrip set one and the same choice. The words are a
 * tab list (arrows, Home and End move the choice); the small photographs
 * are plain buttons that say which is shown. Nothing changes on hover and
 * nothing rotates by itself.
 *
 * Nothing here belongs to one outlet: the words, photographs, their crops,
 * prices and link all come from the outlet's own copy
 * (src/content/outletPages.ts).
 *
 * Photographs are fetched as they are needed: the first when the section
 * nears the screen, the next once that has arrived, any other when its
 * word or small photograph is pointed at, focused or chosen.
 *
 * Phones and upright tablets (the treatment section's own condition): the
 * photograph first with the filmstrip inside it, the card rising a little
 * over its foot.
 *
 * Entrance, once (useTrialReveal: data-reveal "wait", then "in"), CSS only:
 * the photograph, the card, its words in turn with the line drawn across,
 * then the filmstrip. Reduced motion: everything at once.
 * Styles: src/styles/quiet-sanctuary.css.
 * ------------------------------------------------------------------------- */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Arrow } from "@/components/Arrow";
import { archFor, useTrialReveal } from "@/components/TrialCollection";
import type { ImageSlot } from "@/content/images";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { travel, useScrollFrame } from "@/sections/treatment/useScrollFrame";
import "@/styles/quiet-sanctuary.css";

/** One interior space: its word in the card, its photograph. */
export type SanctuarySpace = {
  id: string;
  /** The selector's word ("Reception"). */
  label: string;
  image: ImageSlot;
  /** Where the crop is centred across the full width (CSS object-position). */
  focus?: string;
  /** The same in the phone's frame; `focus` where absent. */
  mobileFocus?: string;
};

/** The first visit prices in the card. Absent where the outlet does not
    offer them. */
export type SanctuaryFirstVisit = {
  eyebrow: string;
  offers: { price: string; label: string }[];
  cta: { label: string; href: string };
};

/** The treatment section's stacked layout (individual-treatment.css). */
const STACKED = "(max-width: 860px), (orientation: portrait) and (max-width: 1100px)";
const watchStacked = (onChange: () => void) => {
  const query = window.matchMedia(STACKED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const isStacked = () => window.matchMedia(STACKED).matches;

/** Drawn width of a small photograph (quiet-sanctuary.css): its file is the
    smallest of the photograph's set. */
const THUMB_SIZES = "120px";

/** Drawn width of a photograph across the section. Covering a frame less
    wide than itself, it is drawn wider than the screen: stacked, the frame
    is 4:3.4 of the screen's width; otherwise about a screen tall (with the
    room it drifts through). */
const fullSizes = (ratio: number) =>
  `${STACKED.split(", ")
    .map((query) => `${query} max(100vw, ${Math.ceil(85 * ratio)}vw)`)
    .join(", ")}, max(100vw, ${Math.ceil(106 * ratio)}vh)`;

export function QuietSanctuary({
  id,
  eyebrow,
  heading,
  lead,
  spaces,
  initial = 0,
  panel = "left",
  labels,
  firstVisit,
}: {
  /** The section's id. */
  id: string;
  eyebrow: string;
  heading: string;
  /** The outlet's own introduction. */
  lead: string;
  spaces: SanctuarySpace[];
  /** The space in view at first (its place in `spaces`). */
  initial?: number;
  /** The side the card floats on, on wide screens. The filmstrip takes the
      other lower corner. */
  panel?: "left" | "right";
  /** Spoken labels: the selector's, the filmstrip's, and a small
      photograph's ("{label}"). */
  labels: { spaces: string; photos: string; show: string };
  firstVisit?: SanctuaryFirstVisit;
}) {
  const uid = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const driftRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const stacked = useSyncExternalStore(watchStacked, isStacked);
  /** The one choice, set by the words and by the filmstrip alike: the space
      asked for, and the photograph drawn (the same once it has arrived). */
  const [asked, setAsked] = useState(initial);
  const [drawn, setDrawn] = useState(initial);
  /** Photographs given an <img> (so fetched), and those that have arrived. */
  const [mounted, setMounted] = useState(() => new Set([initial]));
  const [arrived, setArrived] = useState(() => new Set<number>());
  /** The selector's width: the organic line is drawn to it. */
  const [width, setWidth] = useState(0);
  useTrialReveal(sectionRef);

  // The treatment section's drift: the photographs move a little inside
  // their frame as the section crosses the screen. The layer is 6% taller
  // than the frame (quiet-sanctuary.css): 2.8% of its own height either
  // way stays just inside that room.
  useScrollFrame(frameRef, (rect, viewport) => {
    const drift = driftRef.current;
    if (drift) drift.style.translate = `0 ${((0.5 - travel(rect, viewport)) * 5.6).toFixed(2)}%`;
  });

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs) return;
    const measure = () => setWidth(Math.round(tabs.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(tabs);
    return () => observer.disconnect();
  }, []);

  const mount = (index: number) =>
    setMounted((current) => (current.has(index) ? current : new Set(current).add(index)));

  const choose = (index: number) => {
    mount(index);
    setAsked(index);
  };

  // The photograph asked for is drawn once it has arrived; until then the
  // one in view stays. Then the next is fetched, ready to show.
  const ready = arrived.has(asked);
  useEffect(() => {
    if (!ready) return;
    setDrawn(asked);
    if (asked + 1 < spaces.length) mount(asked + 1);
  }, [asked, ready, spaces.length]);

  const count = spaces.length;
  // The trial collection's arch at the selector's width: an apex, with its
  // anchor, over the middle of each word.
  const arch = width
    ? archFor(
        width,
        spaces.map((_, index) => ((index + 0.5) * width) / count),
      )
    : null;

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? (index + 1) % count
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? (index - 1 + count) % count
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? count - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    buttons.current[next]?.focus();
  };

  const headingId = `${id}-heading`;
  const frameId = `${uid}-photograph`;
  const tabId = (space: SanctuarySpace) => `${uid}-space-${space.id}`;

  // The same spaces as small photographs. Plain buttons: each says which
  // photograph it shows and whether it is the one in view.
  const filmstrip =
    count > 1 ? (
      <div className="qs-strip" role="group" aria-label={labels.photos}>
        {spaces.map((space, index) => {
          const entry = mediaEntry(space.image.src);
          return (
            <button
              key={space.id}
              type="button"
              className="qs-thumb"
              aria-pressed={index === asked}
              aria-label={labels.show.replace("{label}", space.label)}
              style={
                {
                  "--i": index,
                  backgroundColor: mediaColor(space.image.src),
                } as CSSProperties
              }
              onClick={() => choose(index)}
              onPointerEnter={() => mount(index)}
              onFocus={() => mount(index)}
            >
              <img
                {...responsive(space.image.src, THUMB_SIZES)}
                width={entry?.width}
                height={entry?.height}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                style={
                  {
                    objectPosition: space.mobileFocus ?? space.focus,
                    // Inside the frame on phones, whose own image rule
                    // reads this.
                    "--tt-wide-focus-tall": space.mobileFocus ?? space.focus,
                  } as CSSProperties
                }
              />
            </button>
          );
        })}
      </div>
    ) : null;

  return (
    <section
      ref={sectionRef}
      className="tt-wide-section qs"
      id={id}
      aria-labelledby={headingId}
      data-panel={panel}
    >
      {/* The photographs, one above another in the treatment section's
          frame; only the one in view is described. */}
      <div
        className="tt-wide-photo qs-frame"
        ref={frameRef}
        id={frameId}
        role="tabpanel"
        aria-labelledby={tabId(spaces[asked])}
        style={{ backgroundColor: mediaColor(spaces[drawn].image.src) }}
      >
        <div className="qs-drift" ref={driftRef}>
          {spaces.map((space, index) => {
            if (!mounted.has(index)) return null;
            const entry = mediaEntry(space.image.src);
            const shown = index === drawn;
            return (
              <img
                key={space.id}
                className="qs-layer"
                {...responsive(
                  space.image.src,
                  fullSizes(entry ? entry.width / entry.height : 1.5),
                )}
                width={entry?.width}
                height={entry?.height}
                alt={shown ? space.image.alt : ""}
                aria-hidden={shown ? undefined : true}
                data-on={shown || undefined}
                data-arrived={arrived.has(index) || undefined}
                style={
                  {
                    objectPosition: space.focus,
                    "--tt-wide-focus-tall": space.mobileFocus ?? space.focus,
                  } as CSSProperties
                }
                loading="lazy"
                decoding="async"
                draggable={false}
                onLoad={() =>
                  setArrived((current) =>
                    current.has(index) ? current : new Set(current).add(index),
                  )
                }
              />
            );
          })}
        </div>
        {stacked ? filmstrip : null}
      </div>

      <div className="tt-wide-inner">
        <div className="tt-copy tt-wide-card qs-card">
          <p className="hero-eyebrow tt-eyebrow">{eyebrow}</p>
          <h2 className="tt-title" id={headingId}>
            {heading}
          </h2>
          <p className="tt-body">{lead}</p>

          {/* One word per space on the organic line. */}
          {count > 1 ? (
            <div
              className="qs-spaces"
              role="tablist"
              aria-label={labels.spaces}
              ref={tabsRef}
              style={
                { "--qs-count": count, "--qs-line-h": `${arch?.height ?? 40}px` } as CSSProperties
              }
            >
              {spaces.map((space, index) => (
                <button
                  key={space.id}
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(space)}
                  className="qs-space"
                  aria-selected={index === asked}
                  aria-controls={frameId}
                  tabIndex={index === asked ? 0 : -1}
                  onClick={() => choose(index)}
                  onKeyDown={(event) => onKey(event, index)}
                  onPointerEnter={() => mount(index)}
                  onFocus={() => mount(index)}
                >
                  {space.label}
                </button>
              ))}

              {/* The line, an anchor over each word, and the chosen dot,
                  which travels along the line. Decoration. */}
              {arch ? (
                <div className="qs-line" aria-hidden="true" style={{ height: arch.height }}>
                  <svg
                    viewBox={`0 0 ${arch.width} ${arch.height}`}
                    width={arch.width}
                    height={arch.height}
                    focusable="false"
                  >
                    <path className="qs-line-path" d={arch.path} pathLength={1} />
                    {arch.parts.map((part, index) => (
                      <circle
                        key={spaces[index].id}
                        className="qs-line-anchor"
                        cx={part.x}
                        cy={part.y}
                        r={3}
                        style={{ "--i": index } as CSSProperties}
                      />
                    ))}
                  </svg>
                  <span
                    className="qs-dot"
                    style={
                      {
                        offsetPath: `path("${arch.path}")`,
                        // Every half-arch is the same length, so the apexes
                        // sit at even steps along the line.
                        offsetDistance: `${((asked * 2 + 1) / (count * 2)) * 100}%`,
                        // Where offset-path is not supported: the apex itself.
                        "--qs-x": `${arch.parts[asked].x}px`,
                        "--qs-y": `${arch.parts[asked].y}px`,
                      } as CSSProperties
                    }
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {firstVisit ? (
            <>
              <span className="qs-rule" aria-hidden="true" />
              <div className="qs-first">
                <p className="hero-eyebrow tt-eyebrow qs-first-eyebrow">{firstVisit.eyebrow}</p>
                <ul className="qs-offers">
                  {firstVisit.offers.map((offer) => (
                    <li className="qs-offer" key={offer.label}>
                      <strong className="qs-offer-price">{offer.price}</strong>
                      <span className="qs-offer-label">{offer.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* In a wrapper: the entrance's transition stays off the
                  button, whose own (the Water Ritual) must not be replaced. */}
              <div className="qs-action">
                <a className="session-request" {...linkProps(firstVisit.cta.href)}>
                  {firstVisit.cta.label} <Arrow />
                </a>
              </div>
            </>
          ) : null}
        </div>
      </div>

      {stacked ? null : filmstrip}
    </section>
  );
}
