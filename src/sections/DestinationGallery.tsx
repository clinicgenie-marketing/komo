/* ---------------------------------------------------------------------------
 * The Destination Gallery V1.0: the Locations page's outlets as one
 * photography-led composition (the owner's brief, 10 December 2026), in
 * place of the three outlet cards.
 *
 *   The introduction   eyebrow, heading and one paragraph.
 *   The destination    one large photograph of the chosen outlet (3:2) and,
 *                      beside it, that outlet in words: eyebrow, name,
 *                      status, a fine rule, address and level, then its own
 *                      page and "Get directions". An outlet with several
 *                      photographs has small dots at the photograph's lower
 *                      edge to step through them.
 *   The navigator      every destination, always in view: a small
 *                      photograph, its number and name, each with an anchor
 *                      on one organic line (the trial collection's arch,
 *                      archFor) that crosses the page from edge to edge.
 *                      The chosen dot travels along the line.
 *
 * Wide screens: the destination, then the navigator beneath it. Stacked
 * (860px and under): the navigator first, so all the destinations are seen
 * before the first is read; then the photograph, then the words. The
 * navigator is placed in the document where it is seen, so the keyboard
 * follows the page.
 *
 * Nothing here belongs to one outlet: names, words, photographs and links
 * all come from the page's copy (src/content/locationsPage.ts). An outlet
 * with no page and no directions simply has no actions: nothing is shown
 * switched off.
 *
 * The navigator is a tab list (arrows, Home and End move the choice;
 * nothing changes on hover and nothing rotates by itself). Every
 * destination's photograph lies in one cell and every destination's words
 * in another, so choosing changes neither the section's height nor where
 * the words begin.
 *
 * Photographs are fetched as they are needed: the first destination's first
 * photograph with the section; another destination's first photograph when
 * its selector is pointed at, focused or chosen; within a gallery, the next
 * photograph once the one in view has arrived. A photograph that is still
 * arriving never replaces the one in view.
 *
 * Entrance, once each as it comes into view (useTrialReveal: data-reveal
 * "wait", then "in"), CSS only: the introduction; the photograph through a
 * soft mask and the outlet's words in turn; the line drawn across with the
 * destinations. Reduced motion:
 * everything at once. Styles: src/styles/destination-gallery.css.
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
import { Pin } from "@/components/Pin";
import { archFor, CURVE_DOT, useTrialReveal } from "@/components/TrialCollection";
import type { ImageSlot } from "@/content/images";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import "@/styles/destination-gallery.css";

export type DestinationPhoto = {
  image: ImageSlot;
  /** What it shows, in two or three words. */
  label: string;
  /** Where its crop is centred (CSS object-position). */
  focus?: string;
};

export type Destination = {
  id: string;
  name: string;
  /** The navigator's name on phones. */
  short: string;
  /** The navigator's small label: the area, or the status. */
  area: string;
  eyebrow: string;
  status: string;
  /** Not open yet: its status is set without the "open" dot. */
  comingSoon?: boolean;
  description?: string;
  address: string[];
  level?: string;
  hours?: string[];
  note?: string;
  /** This outlet's photographs; the first is also its thumbnail. */
  photos: readonly DestinationPhoto[];
  /** The outlet's own page (the primary action), if it has one. */
  page: { label: string; href: string } | null;
  /** Its map link (the secondary action), if it has one. */
  directions: { label: string; href: string } | null;
};

/** The maidenhair ground (public/images/backgrounds), as the split hero's
    sprig (src/components/SplitHero.tsx). */
const FERN = "/images/backgrounds/leaf-ground-09.png";

/** Stacked, the navigator first (destination-gallery.css). */
const STACKED = "(max-width: 860px)";
const watchStacked = (notify: () => void) => {
  const query = window.matchMedia(STACKED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const isStacked = () => window.matchMedia(STACKED).matches;

/** Drawn widths (destination-gallery.css). */
const FEATURE_SIZES = "(max-width: 860px) 100vw, min(58vw, 720px)";
const THUMB_SIZES = "(max-width: 600px) 30vw, 240px";
/** The width of the file a thumbnail is drawn from, at most (the smallest
    made: src/content/media.json). */
const THUMB_FILE = 480;

/** How long a destination that has just been left stays drawn beneath the
    one arriving (the photograph's hold in destination-gallery.css), and a
    little more: then its gallery goes back to its first photograph. */
const SETTLED = 1100;

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/* The navigator: a tab for each destination on one organic line. */
function Navigator({
  uid,
  label,
  destinations,
  chosen,
  onChoose,
  onIntent,
}: {
  uid: string;
  label: string;
  destinations: Destination[];
  chosen: number;
  onChoose: (index: number) => void;
  /** A selector is pointed at or focused: its photograph may be fetched. */
  onIntent: (index: number) => void;
}) {
  const navRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  /** The organic line: the trial collection's arch across the whole page,
      edge to edge, an apex (with its anchor) over the middle of each
      selector; and how far the page's left edge lies from the navigator's. */
  const [line, setLine] = useState<{ arch: ReturnType<typeof archFor>; reach: number } | null>(
    null,
  );
  /** How far along the line each anchor lies (px): where the chosen dot
      rests. */
  const [stops, setStops] = useState<number[]>([]);
  useTrialReveal(navRef);

  // Measure the selectors and draw the line to them; again whenever the
  // navigator or the page changes size.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    let drawn = "";
    const measure = () => {
      const box = nav.getBoundingClientRect();
      const page = document.documentElement.clientWidth;
      const centres = buttons.current
        .filter((button): button is HTMLButtonElement => !!button)
        .map((button) => {
          const rect = button.getBoundingClientRect();
          return Math.round((rect.left + rect.width / 2) * 10) / 10;
        });
      if (!box.width || !centres.length) return;
      const reach = Math.round(box.left * 10) / 10;
      const key = `${page}|${reach}|${centres.join(",")}`;
      if (key === drawn) return;
      drawn = key;
      setLine({ arch: archFor(page, centres), reach });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    // The page can widen while the navigator (at its max width) does not.
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Where each anchor lies along the drawn line (the line runs left to
  // right, so its length at a given x is found by halving).
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path || !line) return;
    const total = path.getTotalLength();
    setStops(
      line.arch.parts.map((part) => {
        let from = 0;
        let to = total;
        for (let step = 0; step < 24; step++) {
          const middle = (from + to) / 2;
          if (path.getPointAtLength(middle).x < part.x) from = middle;
          else to = middle;
        }
        return (from + to) / 2;
      }),
    );
  }, [line]);

  const count = destinations.length;
  const arch = line?.arch ?? null;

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
    onChoose(next);
    buttons.current[next]?.focus();
  };

  return (
    <div
      className="dg-nav"
      role="tablist"
      aria-label={label}
      ref={navRef}
      style={
        {
          "--dg-count": count,
          // Room above the photographs for the line and its anchors.
          "--dg-line-h": arch ? `${arch.height}px` : undefined,
        } as CSSProperties
      }
    >
      {destinations.map((destination, index) => {
        const thumb = destination.photos[0];
        const entry = mediaEntry(thumb.image.src);
        return (
          <button
            key={destination.id}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${destination.id}`}
            className="dg-tab"
            // The full name and the status, whatever is drawn.
            aria-label={`${destination.name}: ${destination.status}`}
            aria-selected={index === chosen}
            aria-controls={`${uid}-panel-${destination.id} ${uid}-photo-${destination.id}`}
            tabIndex={index === chosen ? 0 : -1}
            style={{ "--i": index } as CSSProperties}
            onClick={() => onChoose(index)}
            onKeyDown={(event) => onKey(event, index)}
            onPointerEnter={() => onIntent(index)}
            onFocus={() => onIntent(index)}
          >
            <span className="dg-thumb" style={{ backgroundColor: mediaColor(thumb.image.src) }}>
              <img
                {...responsive(thumb.image.src, THUMB_SIZES)}
                width={entry?.width}
                height={entry?.height}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectPosition: thumb.focus }}
              />
            </span>
            <span className="dg-tab-no">{String(index + 1).padStart(2, "0")}</span>
            <span className="dg-tab-name">
              <span className="dg-tab-full">{destination.name}</span>
              <span className="dg-tab-short">{destination.short}</span>
            </span>
            <span
              className="dg-tab-area"
              // On phones the short name already says the area.
              data-same={destination.area === destination.short || undefined}
            >
              {destination.area}
            </span>
          </button>
        );
      })}

      {/* The organic line, an anchor over each destination, and the chosen
          dot, which travels along the line. Decoration. */}
      {arch ? (
        <div
          className="dg-line"
          aria-hidden="true"
          style={{ height: arch.height, left: -(line?.reach ?? 0), width: arch.width }}
        >
          <svg
            viewBox={`0 0 ${arch.width} ${arch.height}`}
            width={arch.width}
            height={arch.height}
            focusable="false"
          >
            <path className="dg-line-path" ref={pathRef} d={arch.path} pathLength={1} />
            {arch.parts.map((part, index) => (
              <circle
                key={destinations[index].id}
                className="dg-line-anchor"
                cx={part.x}
                cy={part.y}
                r={CURVE_DOT}
                style={{ "--i": index } as CSSProperties}
              />
            ))}
          </svg>
          {stops.length ? (
            <span
              className="dg-dot"
              style={
                {
                  offsetPath: `path("${arch.path}")`,
                  offsetDistance: `${stops[chosen]}px`,
                  // Where offset-path is not supported: the apex itself.
                  "--dg-x": `${arch.parts[chosen].x}px`,
                  "--dg-y": `${arch.parts[chosen].y}px`,
                } as CSSProperties
              }
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function DestinationGallery({
  id,
  eyebrow,
  heading,
  lead,
  destinations,
  initial = 0,
  labels,
}: {
  /** The section's id. */
  id: string;
  eyebrow: string;
  heading: string;
  lead: string;
  destinations: Destination[];
  /** The destination chosen at first (its place in `destinations`). */
  initial?: number;
  /** Spoken labels: the navigator's; a gallery's ("{name}"); a photograph's
      ("{n}", "{total}", "{label}"). */
  labels: { navigator: string; photos: string; photo: string };
}) {
  const uid = useId();
  const introRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stacked = useSyncExternalStore(watchStacked, isStacked);
  const [chosen, setChosen] = useState(initial);
  /** Each destination's photograph: the one asked for, and the one drawn
      (the same once it has arrived). */
  const [asked, setAsked] = useState(() => destinations.map(() => 0));
  const [drawn, setDrawn] = useState(() => destinations.map(() => 0));
  /** Photographs given an <img> (so fetched), and those that have arrived:
      "destination:photograph". */
  const [mounted, setMounted] = useState(() => new Set([`${initial}:0`]));
  const [arrived, setArrived] = useState(() => new Set<string>());
  // Three entrances, each as it comes into view itself: the introduction,
  // the destination, and the navigator (its own, in Navigator).
  useTrialReveal(introRef);
  useTrialReveal(stageRef);

  const mount = (key: string) =>
    setMounted((current) => (current.has(key) ? current : new Set(current).add(key)));

  const choose = (index: number) => {
    mount(`${index}:0`);
    setChosen(index);
  };

  const showPhoto = (photo: number) => {
    mount(`${chosen}:${photo}`);
    setAsked((current) => current.map((value, index) => (index === chosen ? photo : value)));
  };

  // The photograph asked for is drawn once it has arrived; until then the
  // one in view stays.
  const wanted = asked[chosen];
  const ready = arrived.has(`${chosen}:${wanted}`);
  useEffect(() => {
    if (!ready) return;
    setDrawn((current) =>
      current[chosen] === wanted
        ? current
        : current.map((value, index) => (index === chosen ? wanted : value)),
    );
    // Then the next photograph of this gallery is fetched, ready to show.
    if (wanted + 1 < destinations[chosen].photos.length) mount(`${chosen}:${wanted + 1}`);
  }, [chosen, wanted, ready, destinations]);

  // A destination that has been left returns to its first photograph, once
  // it is out of sight (it is still drawn beneath the one arriving until
  // then).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const reset = (current: number[]) =>
        current.every((value, index) => index === chosen || value === 0)
          ? current
          : current.map((value, index) => (index === chosen ? value : 0));
      setAsked(reset);
      setDrawn(reset);
    }, SETTLED);
    return () => window.clearTimeout(timer);
  }, [chosen]);

  const headingId = `${id}-heading`;
  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };

  const navigator = (
    <Navigator
      uid={uid}
      label={labels.navigator}
      destinations={destinations}
      chosen={chosen}
      onChoose={choose}
      onIntent={(index) => mount(`${index}:0`)}
    />
  );

  return (
    <section className="dg" id={id} aria-labelledby={headingId} data-stacked={stacked || undefined}>
      {/* The botanical ground (decoration): maidenhair at two outer corners,
          toned, softened and faded in CSS. */}
      <div className="dg-fern dg-fern--top" aria-hidden="true" style={fern} />
      <div className="dg-fern dg-fern--foot" aria-hidden="true" style={fern} />

      <div className="dg-inner">
        <header className="dg-intro" ref={introRef}>
          <p className="hero-eyebrow dg-eyebrow">{eyebrow}</p>
          <h2 className="loc-title" id={headingId}>
            {heading}
          </h2>
          <p className="loc-lead">{lead}</p>
        </header>

        {stacked ? navigator : null}

        <div className="dg-stage" ref={stageRef}>
          {/* The photographs: every destination's in one cell. */}
          <div className="dg-features">
            {destinations.map((destination, index) => {
              const on = index === chosen;
              const first = destination.photos[0];
              const total = destination.photos.length;
              return (
                <figure
                  key={destination.id}
                  id={`${uid}-photo-${destination.id}`}
                  className="dg-feature"
                  data-on={on || undefined}
                  aria-hidden={!on}
                >
                  <div
                    className="dg-frame"
                    style={{
                      backgroundColor: mediaColor(first.image.src),
                      // Behind the first photograph while it arrives: the
                      // navigator's own small file of it, already fetched.
                      backgroundImage: mounted.has(`${index}:0`)
                        ? `url("${mediaUrl(first.image.src, THUMB_FILE, 1)}")`
                        : undefined,
                      backgroundPosition: first.focus,
                    }}
                  >
                    <div className="dg-photos">
                      {destination.photos.map((photo, at) => {
                        const key = `${index}:${at}`;
                        if (!mounted.has(key)) return null;
                        const entry = mediaEntry(photo.image.src);
                        return (
                          <img
                            key={key}
                            className="dg-photo"
                            {...responsive(photo.image.src, FEATURE_SIZES)}
                            width={entry?.width}
                            height={entry?.height}
                            alt={photo.image.alt}
                            // The first of all waits for the section to come
                            // near; the rest are asked for on purpose.
                            loading={index === initial && at === 0 ? "lazy" : undefined}
                            decoding="async"
                            draggable={false}
                            data-on={drawn[index] === at || undefined}
                            data-arrived={arrived.has(key) || undefined}
                            style={{ objectPosition: photo.focus }}
                            onLoad={() =>
                              setArrived((current) =>
                                current.has(key) ? current : new Set(current).add(key),
                              )
                            }
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* This outlet's other photographs: small dots at the
                      photograph's lower edge. None where there is one. */}
                  {total > 1 ? (
                    <div
                      className="dg-dots"
                      role="group"
                      aria-label={fill(labels.photos, { name: destination.name })}
                    >
                      {destination.photos.map((photo, at) => (
                        <button
                          key={photo.image.src}
                          type="button"
                          className="dg-dot-button"
                          aria-label={fill(labels.photo, {
                            n: at + 1,
                            total,
                            label: photo.label,
                          })}
                          aria-pressed={asked[index] === at}
                          tabIndex={on ? 0 : -1}
                          onClick={() => showPhoto(at)}
                        />
                      ))}
                    </div>
                  ) : null}
                </figure>
              );
            })}
          </div>

          {/* The words: every destination's in one cell, so each begins at
              the same place. */}
          <div className="dg-infos">
            {destinations.map((destination, index) => (
              <div
                key={destination.id}
                id={`${uid}-panel-${destination.id}`}
                className="dg-info"
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${destination.id}`}
                data-on={index === chosen || undefined}
              >
                <p className="hero-eyebrow dg-eyebrow">{destination.eyebrow}</p>
                <h3 className="loc-card-name" id={`loc-${destination.id}`}>
                  {destination.name}
                </h3>
                <p className="loc-status" data-open={destination.comingSoon ? undefined : ""}>
                  {destination.status}
                </p>
                <div className="dg-rule" aria-hidden="true" />
                {destination.description ? (
                  <p className="dg-description">{destination.description}</p>
                ) : null}
                <address className="dg-address">
                  {destination.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  {destination.level ? <span>{destination.level}</span> : null}
                </address>
                {destination.hours ? (
                  <p className="dg-hours">
                    {destination.hours.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                ) : null}
                {destination.note ? <p className="dg-note">{destination.note}</p> : null}
                {destination.page || destination.directions ? (
                  <div className="dg-actions">
                    {destination.page ? (
                      <a className="session-request" {...linkProps(destination.page.href)}>
                        {destination.page.label} <Arrow />
                      </a>
                    ) : null}
                    {destination.directions ? (
                      <a
                        className="session-detail-link"
                        href={destination.directions.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Pin />
                        {destination.directions.label} <Arrow />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {stacked ? null : navigator}
      </div>
    </section>
  );
}
