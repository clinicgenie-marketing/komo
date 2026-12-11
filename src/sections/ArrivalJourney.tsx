/* ---------------------------------------------------------------------------
 * The Arrival Journey V1.0: an outlet page's "Getting here" as one editorial
 * composition (the owner's brief, 10 December 2026). In place of the four
 * travel cards:
 *
 *   Left   the outlet's street map, large. The outlet's own marker has one
 *          quiet halo. Each way of travelling's arrival points (the MRT
 *          exit, the bus stop, the taxi point, the car park) are on it,
 *          all at once: that way's own icon, the selector's, in cream on a
 *          green circle (the owner, 11 December 2026). The chosen way's
 *          stand out; choosing one on the map chooses that way. A way may
 *          also bring a route, drawn in the map's own pixels.
 *   Right  the eyebrow, the heading, the address and arrival paragraph and
 *          "Get directions"; then "How are you arriving?", one selector per
 *          way of travelling on a single organic line (the trial
 *          collection's arch, archFor), and that way's directions beneath,
 *          frameless.
 *   Phones the words, the map, then the selector and its directions.
 *
 * Nothing here belongs to one outlet: the words, links, map, marker
 * positions and routes all come from the outlet's own copy
 * (src/content/outletPages.ts).
 *
 * THE MAP SHOWS ONLY WHAT IS KNOWN. A marker or a route is drawn only
 * where the outlet's copy supplies its position on that map (for the
 * arrival maps, OpenStreetMap's own position for the place:
 * scripts/arrival-maps.py). Where it supplies none, the directions carry
 * the journey in words: no position is ever guessed here.
 *
 * The selector is a tab list (arrows, Home and End move the choice; nothing
 * changes on hover and nothing rotates by itself). The chosen dot travels
 * along the line itself (CSS offset-path over the same path the line is
 * drawn from). All four panels share one grid cell, so choosing another
 * way never changes the section's height.
 *
 * Entrance, once (useTrialReveal: data-reveal "wait", then "in"), CSS only:
 * the words; the map out of a light frost with its halo; the line drawn
 * across with its selectors; then the arrival points, one after another,
 * and the chosen way's route.
 * Reduced motion: everything at once. Styles: src/styles/arrival-journey.css.
 * ------------------------------------------------------------------------- */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Arrow } from "@/components/Arrow";
import { Pin } from "@/components/Pin";
import { TravelIcon } from "@/components/TravelIcon";
import { archFor, CURVE_DOT, useTrialReveal } from "@/components/TrialCollection";
import type { ImageSlot } from "@/content/images";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import "@/styles/arrival-journey.css";

/** A point on the outlet's map, in the map picture's own pixels. */
export type MapPoint = { x: number; y: number };

/** One way of travelling to the outlet. */
export type ArrivalWay = {
  id: string;
  /** The selector's short word ("MRT"). */
  label: string;
  /** The line above the directions ("By MRT"); it also picks the icon
      (src/components/TravelIcon.tsx). */
  by: string;
  /** Where to head for: the station and exit, the stop, the address. */
  heading: string;
  /** Short facts beneath it, set as one quiet line. */
  facts?: string[];
  /** The directions, a paragraph each. */
  text: string[];
  /** This way's own navigation link, where there is a real destination. */
  nav?: { label: string; href: string };
  /** Known positions only (see the note above): this way's arrival points
      on the map, each with the name it is known by (its tooltip). */
  markers?: (MapPoint & { label: string })[];
  /** VERIFIED geometry only: the route from the arrival point to the
      outlet, as an SVG path in the map picture's own pixels. */
  route?: string;
};

export type ArrivalMap = {
  image: ImageSlot;
  /** The credit the map's source asks for, set small in its corner. */
  credit?: { label: string; href: string };
  /** The outlet's own marker on the picture: where its halo is centred. */
  destination: MapPoint;
  /** Which part of the picture stays in view where its frame is narrower
      or shorter than the picture (0 to 1 across, 0 to 1 down). */
  focus?: MapPoint;
};

/** Drawn width of the map (arrival-journey.css). */
const MAP_SIZES = "(max-width: 860px) 150vw, 70vw";

export function ArrivalJourney({
  id,
  eyebrow,
  heading,
  lead,
  directions,
  question,
  ways,
  initial = 0,
  map,
}: {
  /** The section's id (the page's "getting-here" anchor). */
  id: string;
  eyebrow: string;
  heading: string;
  /** The full address and how to arrive. */
  lead: string;
  /** "Get directions": the outlet's own map link. */
  directions: { label: string; href: string };
  /** "How are you arriving?" */
  question: string;
  ways: ArrivalWay[];
  /** The way chosen at first (its place in `ways`). */
  initial?: number;
  map: ArrivalMap;
}) {
  const uid = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [chosen, setChosen] = useState(initial);
  /** The selector's width: the organic line is drawn to it. */
  const [width, setWidth] = useState(0);
  useTrialReveal(sectionRef);

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs) return;
    const measure = () => setWidth(Math.round(tabs.getBoundingClientRect().width));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(tabs);
    return () => observer.disconnect();
  }, []);

  // The trial collection's arch at this selector's width: an apex, with its
  // anchor dot, under the middle of each selector.
  const count = ways.length;
  const arch = width
    ? archFor(
        width,
        ways.map((_, index) => ((index + 0.5) * width) / count),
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
    setChosen(next);
    buttons.current[next]?.focus();
  };

  const entry = mediaEntry(map.image.src);
  const mapWidth = entry?.width ?? 4;
  const mapHeight = entry?.height ?? 3;
  const headingId = `${id}-heading`;
  const questionId = `${uid}-question`;
  /** For the routes' masks: an id safe inside url(#…). */
  const maskId = `aj-route-${uid.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <section
      ref={sectionRef}
      className="op-section aj"
      id={id}
      aria-labelledby={headingId}
      style={{ "--aj-count": count } as CSSProperties}
    >
      <div className="aj-grid">
        <div className="aj-intro">
          <p className="hero-eyebrow aj-eyebrow">{eyebrow}</p>
          <h2 className="loc-title" id={headingId}>
            {heading}
          </h2>
          <p className="loc-lead aj-lead">{lead}</p>
          <div className="op-actions aj-directions">
            <a
              className="session-detail-link"
              href={directions.href}
              target="_blank"
              rel="noreferrer"
            >
              <Pin />
              {directions.label} <Arrow />
            </a>
          </div>
        </div>

        {/* The map: one picture and, over it in its own pixels, the outlet's
            halo, each way's route and every way's arrival points.
            Decoration for assistive technology: the directions say
            everything in words. */}
        <figure className="aj-map">
          <div
            className="aj-map-frame"
            style={
              {
                backgroundColor: mediaColor(map.image.src),
                "--aj-ratio": (mapWidth / mapHeight).toFixed(4),
                "--aj-fx": map.focus?.x ?? 0.5,
                "--aj-fy": map.focus?.y ?? 0.5,
              } as CSSProperties
            }
          >
            <div className="aj-map-canvas">
              <img
                {...responsive(map.image.src, MAP_SIZES)}
                width={entry?.width}
                height={entry?.height}
                alt={map.image.alt}
                loading="lazy"
                decoding="async"
              />
              <svg
                className="aj-map-layer"
                viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                aria-hidden="true"
                focusable="false"
              >
                <circle
                  className="aj-map-halo"
                  cx={map.destination.x}
                  cy={map.destination.y}
                  r={mapWidth * 0.022}
                />
                {ways.map((way, index) =>
                  way.route ? (
                    <g key={way.id} className="aj-map-way" data-on={index === chosen || undefined}>
                      {/* The dashed route, uncovered from its start by a
                          solid copy of itself, so it is drawn towards
                          the outlet. */}
                      <mask
                        id={`${maskId}-${way.id}`}
                        maskUnits="userSpaceOnUse"
                        x={0}
                        y={0}
                        width={mapWidth}
                        height={mapHeight}
                      >
                        <path
                          className="aj-map-reveal"
                          d={way.route}
                          pathLength={1}
                          strokeWidth={mapWidth * 0.012}
                        />
                      </mask>
                      <path
                        className="aj-map-route"
                        d={way.route}
                        mask={`url(#${maskId}-${way.id})`}
                      />
                    </g>
                  ) : null,
                )}
              </svg>
              {/* Every way's arrival points, each the way's own icon on a
                  green circle: a fixed size on the screen, whatever size
                  the map is drawn. For pointers, choosing one chooses its
                  way, as its selector does for everyone. */}
              {ways.flatMap((way, index) =>
                (way.markers ?? []).map((marker, place) => (
                  <span
                    key={`${way.id}-${marker.label}`}
                    className="aj-map-pin"
                    data-on={index === chosen || undefined}
                    title={marker.label}
                    aria-hidden="true"
                    style={
                      {
                        left: `${(marker.x / mapWidth) * 100}%`,
                        top: `${(marker.y / mapHeight) * 100}%`,
                        "--i": index + place * 0.5,
                      } as CSSProperties
                    }
                    onClick={() => setChosen(index)}
                  >
                    <TravelIcon label={way.by} />
                  </span>
                )),
              )}
            </div>
            {map.credit ? (
              <a className="aj-map-credit" href={map.credit.href} target="_blank" rel="noreferrer">
                {map.credit.label}
              </a>
            ) : null}
          </div>
          {/* Which way the map and the directions are set to. The same
              words as the directions' own heading, so not read twice. */}
          <figcaption className="aj-map-note" aria-hidden="true">
            {ways.map((way, index) => (
              <span key={way.id} data-on={index === chosen || undefined}>
                <TravelIcon label={way.by} />
                {way.heading}
              </span>
            ))}
          </figcaption>
        </figure>

        <div className="aj-ways">
          <h3 className="aj-question" id={questionId}>
            {question}
          </h3>

          <div className="aj-tabs" role="tablist" aria-labelledby={questionId} ref={tabsRef}>
            {ways.map((way, index) => (
              <button
                key={way.id}
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${way.id}`}
                className="aj-tab"
                aria-selected={index === chosen}
                aria-controls={`${uid}-panel-${way.id}`}
                tabIndex={index === chosen ? 0 : -1}
                style={{ "--i": index } as CSSProperties}
                onClick={() => setChosen(index)}
                onKeyDown={(event) => onKey(event, index)}
              >
                <TravelIcon label={way.by} />
                <span className="aj-tab-word">{way.label}</span>
              </button>
            ))}

            {/* The organic line, an anchor under each selector, and the
                chosen dot, which travels along the line. Decoration. */}
            {arch ? (
              <div className="aj-line" aria-hidden="true" style={{ height: arch.height }}>
                <svg
                  viewBox={`0 0 ${arch.width} ${arch.height}`}
                  width={arch.width}
                  height={arch.height}
                  focusable="false"
                >
                  <path className="aj-line-path" d={arch.path} pathLength={1} />
                  {arch.parts.map((part, index) => (
                    <circle
                      key={ways[index].id}
                      className="aj-line-anchor"
                      cx={part.x}
                      cy={part.y}
                      r={CURVE_DOT}
                      style={{ "--i": index } as CSSProperties}
                    />
                  ))}
                </svg>
                <span
                  className="aj-dot"
                  style={
                    {
                      offsetPath: `path("${arch.path}")`,
                      // Every half-arch is the same length, so the apexes
                      // sit at even steps along the line.
                      offsetDistance: `${((chosen * 2 + 1) / (count * 2)) * 100}%`,
                      // Where offset-path is not supported: the apex itself.
                      "--aj-x": `${arch.parts[chosen].x}px`,
                      "--aj-y": `${arch.parts[chosen].y}px`,
                    } as CSSProperties
                  }
                />
              </div>
            ) : null}
          </div>

          <div className="aj-panels">
            {ways.map((way, index) => (
              <div
                key={way.id}
                id={`${uid}-panel-${way.id}`}
                className="aj-panel"
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${way.id}`}
                data-on={index === chosen || undefined}
              >
                <p className="aj-by">{way.by}</p>
                <h4 className="aj-key">{way.heading}</h4>
                {way.facts?.length ? <p className="aj-facts">{way.facts.join(" · ")}</p> : null}
                {way.text.map((paragraph) => (
                  <p className="aj-text" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {way.nav ? (
                  <a
                    className="session-detail-link aj-nav"
                    href={way.nav.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {way.nav.label} <Arrow />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
