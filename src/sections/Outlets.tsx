/* ---------------------------------------------------------------------------
 * 06 Find your KOMO: the KOMO Viewfinder.
 *
 * "Find your KOMO", the outlets as text tabs, then one large photograph of
 * the selected outlet. The section's ground dips into the photograph's top
 * edge in a shallow curve beneath the selected outlet's name (which settles
 * a little towards it, over a fine underline); choosing another outlet
 * sends the curve flowing along the edge to it. A small frosted glass dock
 * of the outlet's photographs hangs from the photograph's bottom edge (a
 * quarter of it over the photograph); beneath it, the outlet's street map
 * as a small card, with the address, the way by MRT and the actions beside
 * it.
 *
 * The photographs show themselves: the selected outlet's gallery plays on
 * its own, crossfading in place, with a fine line under the dock's current
 * thumbnail filling as each photograph's time runs. The line IS the timer
 * (a CSS animation, its end moves the gallery on), so what it shows is
 * always the truth, waiting or playing.
 *
 * States, kept apart:
 *   - the selected outlet (src/lib/outletChoice.ts): never changes by itself;
 *   - `committed`: the photograph the gallery is on (autoplay, a click, a
 *     swipe, the full-screen gallery);
 *   - `preview`: a thumbnail the pointer rests on. It shows in the frame but
 *     commits nothing; leaving the dock goes back to `committed`;
 * There is no play / pause control: the gallery always plays, and a
 * photograph the visitor picks is simply where it carries on from.
 * The autoplay waits while the pointer is in the dock, while a control
 * has keyboard focus, while the section or the tab is out of sight, and
 * while the full-screen gallery is open. It never moves to a photograph that
 * has not loaded.
 *
 * `only` (the outlet pages, /locations/<outlet>/): one outlet's viewer by
 * itself, just the photographs: no heading, no outlet names or curve, no
 * address beneath (the page has its own). The homepage passes nothing.
 *
 * `words` (the About page, /about/): the same section whole, under that
 * page's own words in place of "Find your KOMO". The branch stays, beneath
 * them; `labelledBy` is the id of the heading among them, `className` is
 * the page's own class for the section, and the children follow the
 * outlet's details. The homepage's anchors are left out.
 *
 * `leadOnly` (the About page): each outlet by its first photograph alone,
 * so there is no dock and nothing plays; and no map, address or actions
 * beneath (the photograph's stage is then the outlets' tab panel).
 *
 * The section scrolls normally (no pinning). Outlets: APG tabs, with arrow
 * keys, Home and End. Reduced motion: no autoplay, no magnification, and
 * every change is immediate.
 * ------------------------------------------------------------------------- */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import "@/styles/outlet-dots.css";
import { Arrow } from "@/components/Arrow";
import { Pin } from "@/components/Pin";
import { Motif } from "@/components/Motif";
import { SIZES, mediaColor, mediaEntry, responsive } from "@/lib/media";
import { crossfadeTo, stopCrossfade } from "@/lib/crossfade";
import { VISIT_ANCHOR } from "@/content/contact";
import { linkProps } from "@/content/routes";
import {
  OUTLETS_HEADING,
  outletGallery,
  outlets as allOutlets,
  type OutletId,
} from "@/content/outlets";

/** The outlets this section shows: all three, Great World marked "Coming
    soon" (back as a tab, the owner, 21 December 2026). */
const outlets = allOutlets;
import type { ImageSlot } from "@/content/images";
import { setActiveOutlet, useActiveOutlet } from "@/lib/outletChoice";
import { fill, ui } from "@/content/ui";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Seconds a photograph stays: the outlet's lead one, then the others. */
const LEAD_S = 6;
const STAY_S = 5.5;
/** Seconds: the crossfade between photographs. */
const FADE_S = 0.9;
/** Milliseconds: a pointer must rest on a thumbnail this long to preview it. */
const HOVER_MS = 150;

/** Drawn width of the main photograph, and of a dock thumbnail (css px). */
const PHOTO_SIZES = "(min-width: 1500px) 1400px, 94vw";
const THUMB_SIZES = "(max-width: 639px) 30vw, 132px";

/** "Great World · Coming soon" → the name, and its quieter note. */
const nameParts = (name: string) => name.split(" · ") as [string, string?];

/** A mostly horizontal swipe: -1 (to the next), 1 (to the previous) or 0. */
function swipeOf(from: { x: number; y: number }, event: ReactPointerEvent) {
  const dx = event.clientX - from.x;
  const dy = event.clientY - from.y;
  if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return 0;
  return dx < 0 ? -1 : 1;
}

/** Drawn width of an outlet's map card (css px). */
const MAP_SIZES = "(max-width: 639px) 92vw, 380px";

/** An outlet's street map: a small card; a link to its directions where
    the outlet has them. */
function OutletMap({
  map,
  name,
  href,
}: {
  map: ImageSlot;
  name: string;
  href?: string;
}) {
  const entry = mediaEntry(map.src);
  const picture = (
    <img
      {...responsive(map.src, MAP_SIZES)}
      width={entry?.width}
      height={entry?.height}
      alt={map.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
  const style = { backgroundColor: mediaColor(map.src) };
  return href ? (
    <a
      className="outlet-map"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={fill(ui.outlets.map, { name })}
      style={style}
    >
      {picture}
    </a>
  ) : (
    <div className="outlet-map" style={style}>
      {picture}
    </div>
  );
}

export function Outlets({
  only,
  words,
  labelledBy,
  className,
  leadOnly,
  addresses,
  branchAbove,
  bare,
  start,
  children,
}: {
  /** An outlet's own page: the photographs of `start` alone, with no names,
      curve, heading, address or map (the owner, 28 December 2026). They
      stand close under the page's own words. */
  bare?: boolean;
  /** The outlet shown first; with `bare`, the only one. */
  start?: OutletId;
  only?: OutletId;
  /** A short address under each outlet's name in the tabs (the homepage,
      the owner, 18 December 2026), keyed by outlet id. */
  addresses?: Partial<Record<string, string>>;
  /** With `words`: the branch above them rather than beneath. */
  branchAbove?: boolean;
  leadOnly?: boolean;
  words?: ReactNode;
  labelledBy?: string;
  className?: string;
  children?: ReactNode;
} = {}) {
  const id = useId();
  const panelId = `${id}-panel`;
  const tabsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  // Shared with Section 08, which shows the selected outlet's own action.
  const shared = useActiveOutlet();
  useLayoutEffect(() => {
    if (start) setActiveOutlet(start);
  }, [start]);
  const alone = only ?? (bare ? start : undefined);
  const selected = alone ?? shared;
  // The outlets in the frame: all three, or the one page's outlet.
  const shownOutlets = alone
    ? outlets.filter((item) => item.id === alone)
    : outlets;
  const tabRefs = useRef<Partial<Record<OutletId, HTMLElement | null>>>({});
  // An outlet chosen elsewhere that is not shown here: the first instead.
  const index = Math.max(
    0,
    outlets.findIndex((outlet) => outlet.id === selected),
  );
  const outlet = outlets[index];
  // An outlet's photographs here: its gallery, or its first alone.
  const galleryOf = (item: (typeof outlets)[number]) =>
    leadOnly ? outletGallery(item).slice(0, 1) : outletGallery(item);
  const gallery = galleryOf(outlet);
  const count = gallery.length;
  const labelOf = (at: number) => outlet.labels?.[at] ?? `Photograph ${at + 1}`;

  const [still, setStill] = useState(
    () => window.matchMedia(REDUCED_MOTION).matches,
  );
  // The photograph the gallery is on, and one the pointer rests on.
  const [committed, setCommitted] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  // What makes it wait: the pointer in the dock, keyboard focus on a
  // control, the section or tab out of sight, the full-screen gallery.
  const [inDock, setInDock] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [full, setFull] = useState(false);
  // Photographs that have loaded (or failed), by source.
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  // The photograph in the frame: the wanted one, once it has loaded.
  const [shown, setShown] = useState(0);
  // The line under the current thumbnail has run out: time to move on.
  const [due, setDue] = useState(false);
  // Restarts the line from empty (after the visitor's own choice).
  const [run, setRun] = useState(0);
  // Photographs reached so far stay mounted, so going back is immediate.
  const seen = useRef(new Set<string>());
  const level = useRef(1);
  const hoverTimer = useRef(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);

  const wanted = Math.min(preview ?? committed, Math.max(0, count - 1));

  // Phones: the dock scrolls sideways (index.css), so the photograph the
  // gallery moves on to is brought into view in it, centred where it can
  // be. Only the dock scrolls, never the page.
  useEffect(() => {
    const list = thumbsRef.current;
    if (!list || list.scrollWidth <= list.clientWidth + 1) return;
    const item = list.children[committed] as HTMLElement | undefined;
    if (!item) return;
    const left = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2;
    list.scrollTo({
      left: Math.max(0, left),
      behavior: still ? "auto" : "smooth",
    });
  }, [committed, selected, still]);
  const next = (() => {
    // The next photograph that has not failed (itself, if none other).
    for (let by = 1; by <= count; by += 1) {
      const at = (committed + by) % count;
      if (!failed.has(gallery[at].src)) return at;
    }
    return committed;
  })();

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setStill(query.matches);
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      window.clearTimeout(hoverTimer.current);
    };
  }, []);

  // Another outlet: its lead photograph, nothing previewed, and the gallery
  // playing from the start.
  const selectOutlet = (outletId: OutletId) => {
    if (outletId === selected) return;
    window.clearTimeout(hoverTimer.current);
    setCommitted(0);
    setShown(0);
    setPreview(null);
    setDue(false);
    setActiveOutlet(outletId);
  };

  /** The visitor picks a photograph: the autoplay carries on from it, its
      line starting again from empty. */
  const pick = (at: number) => {
    window.clearTimeout(hoverTimer.current);
    setPreview(null);
    setDue(false);
    setRun((value) => value + 1);
    setCommitted(((at % count) + count) % count);
  };

  // The frame shows the wanted photograph as soon as it has loaded; until
  // then it keeps the one it has (never an empty frame).
  useEffect(() => {
    const src = gallery[wanted]?.src;
    if (src && loaded.has(src)) setShown(wanted);
  }, [wanted, loaded, gallery]);

  useLayoutEffect(() => {
    const view = frameRef.current?.querySelector<HTMLElement>(
      ".outlet-view[data-active]",
    );
    if (!view) return;
    const shots = Array.from(
      view.querySelectorAll<HTMLElement>(".outlet-slide"),
    );
    const target = shots.find((shot) => shot.dataset.at === String(shown));
    if (!target) return;
    const first = shots.every((shot) => !shot.style.opacity);
    crossfadeTo(shots, target, level, {
      seconds: FADE_S,
      instant: still || first,
    });
  }, [shown, selected, still]);

  useEffect(() => {
    const frame = frameRef.current;
    return () => {
      if (frame) stopCrossfade(frame.querySelectorAll(".outlet-slide"));
    };
  }, []);

  // In sight: enough of the photograph on screen, and the tab showing.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const watch = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.4 },
    );
    watch.observe(frame);
    document.addEventListener("visibilitychange", sync);
    return () => {
      watch.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // Autoplay. `counting`: the line under the current thumbnail is a timer
  // (otherwise it is simply drawn full). `playing`: the timer is running.
  const counting = !still && count > 1;
  const playing =
    counting &&
    !inDock &&
    !focused &&
    !full &&
    visible &&
    preview === null &&
    loaded.has(gallery[committed]?.src ?? "");

  // The line has run out: move on, once the next photograph has loaded.
  useEffect(() => {
    if (!due || !playing || next === committed) return;
    if (!loaded.has(gallery[next].src)) return;
    setDue(false);
    setCommitted(next);
  }, [due, playing, next, committed, loaded, gallery]);

  // The underline beneath the selected outlet's name: measured, so it
  // slides between names of any length.
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    if (!tabs) return;
    const place = () => {
      const tab = tabRefs.current[selected];
      const name = tab?.querySelector<HTMLElement>(".outlet-tab-name");
      const stage = stageRef.current;
      if (!tab || !name || !stage) return;
      // Layout positions (offsets), so the name's own descent towards the
      // curve, mid-transition or not, never skews the measurement.
      const centre = tab.offsetLeft + name.offsetLeft + name.offsetWidth / 2;
      tabs.style.setProperty("--line-x", `${centre}px`);
      // Beneath the address, where the name has one.
      const foot =
        tab.querySelector<HTMLElement>(".outlet-tab-address") ?? name;
      tabs.style.setProperty(
        "--line-y",
        `${tab.offsetTop + foot.offsetTop + foot.offsetHeight}px`,
      );
      // The curve dips into the photograph beneath the selected name.
      const offset =
        tabs.getBoundingClientRect().left - stage.getBoundingClientRect().left;
      stage.style.setProperty("--curve-x", `${centre + offset}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(tabs);
    document.fonts?.ready.then(place).catch(() => {});
    return () => observer.disconnect();
  }, [selected]);

  // The full-screen gallery: a modal dialog (the browser holds the focus in
  // it, closes it on Escape and returns the focus to the button that opened
  // it).
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (full && !dialog.open) dialog.showModal();
    if (!full && dialog.open) dialog.close();
  }, [full]);

  // APG tabs (horizontal): arrows, Home and End move and select.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = outlets.length - 1;
    let to: number | null = null;
    if (event.key === "ArrowRight") to = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") to = index === 0 ? last : index - 1;
    if (event.key === "Home") to = 0;
    if (event.key === "End") to = last;
    if (to === null) return;
    event.preventDefault();
    const outletId = outlets[to].id;
    selectOutlet(outletId);
    tabRefs.current[outletId]?.focus();
  };

  const markLoaded = (src: string) =>
    setLoaded((current) =>
      current.has(src) ? current : new Set(current).add(src),
    );
  const markFailed = (src: string) =>
    setFailed((current) =>
      current.has(src) ? current : new Set(current).add(src),
    );

  /** Which of the selected outlet's photographs are in the page: the lead
      one, those on show or wanted, the next in line, and any already seen. */
  const mounted = (outletId: OutletId, at: number, src: string) => {
    if (at === 0) return true;
    if (outletId !== selected) return seen.current.has(src);
    if (at === shown || at === wanted || at === committed || at === next)
      seen.current.add(src);
    return seen.current.has(src);
  };

  return (
    <section
      id={only || words || bare ? undefined : "visit"}
      className={[
        only ? "outlets outlets--single" : "outlets",
        bare && "outlets--bare",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(only || bare
        ? { "aria-label": `${nameParts(outlet.name)[0]} photographs` }
        : { "aria-labelledby": labelledBy ?? `${id}-heading` })}
    >
      {only ? null : (
        <>
          {bare ? null : words ? (
            <>
              {/* Another page's own words, then the same branch (or the
                  branch first, above them). */}
              {branchAbove ? (
                <Motif
                  name="branch"
                  className="motif-divider outlets-branch-above"
                />
              ) : null}
              {words}
              {branchAbove ? null : (
                <Motif name="branch" className="motif-divider" />
              )}
            </>
          ) : (
            <>
              {/* The header's booking links land here: each outlet carries its
                  own booking or enquiry action. */}
              <span
                id={VISIT_ANCHOR}
                className="outlets-anchor"
                aria-hidden="true"
              />
              <h2 id={`${id}-heading`} className="outlets-heading">
                {OUTLETS_HEADING}
                <Motif name="branch" className="motif-divider" />
              </h2>
            </>
          )}

          {alone ? null : (
            <div
              className="outlet-tabs"
              role="tablist"
              aria-label={ui.outlets.tabs}
              ref={tabsRef}
            >
              {outlets.map((item) => {
                const [name, note] = nameParts(item.name);
                // With addresses under the names, "Coming soon" takes the
                // address's place, under the name (the owner, 21 December 2026).
                const below = addresses
                  ? (addresses[item.id] ?? note)
                  : undefined;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[item.id] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${item.id}`}
                    className="outlet-tab"
                    data-soon={note ? "" : undefined}
                    aria-selected={selected === item.id}
                    aria-controls={panelId}
                    tabIndex={selected === item.id ? 0 : -1}
                    onClick={() => selectOutlet(item.id)}
                    onKeyDown={onTabKey}
                  >
                    {/* The note sits above the name (index.css), so every
                      outlet's name lies on one line. */}
                    <span className="outlet-tab-name">
                      {note && !below ? (
                        <span className="outlet-tab-note">{note}</span>
                      ) : null}
                      {name}
                    </span>
                    {below ? (
                      <span className="outlet-tab-address">{below}</span>
                    ) : null}
                  </button>
                );
              })}
              <span className="outlet-tab-line" aria-hidden="true" />
            </div>
          )}
        </>
      )}

      <div
        className="outlet-stage"
        ref={stageRef}
        // With no details beneath, the photograph is what the outlets' tabs
        // control.
        {...((leadOnly || bare) && !alone
          ? {
              id: panelId,
              role: "tabpanel",
              "aria-labelledby": `${id}-tab-${selected}`,
            }
          : {})}
        // Keyboard focus on a gallery control holds the autoplay (a mouse
        // click's focus does not).
        onFocus={(event) => {
          const target = event.target as HTMLElement;
          setFocused(target.matches(":focus-visible"));
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setFocused(false);
        }}
      >
        {/* One frame; every outlet's photographs (or its field) lie in it.
            The selected outlet fades in over the others, and within it the
            photograph on show crossfades in place. */}
        <div
          className="outlet-frame"
          ref={frameRef}
          // The curve sits under the selected name: under the last, it can
          // reach the top right corner (index.css, .outlet-expand).
          data-curve-end={(!alone && index === outlets.length - 1) || undefined}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" || count < 2) return;
            swipe.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={(event) => {
            const from = swipe.current;
            swipe.current = null;
            const by = from ? swipeOf(from, event) : 0;
            if (by) pick(committed - by);
          }}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          {shownOutlets.map((item) => {
            const active = item.id === selected;
            const photos = galleryOf(item);
            return (
              <div
                key={item.id}
                className={`outlet-view outlet-view--${item.id}`}
                data-active={active || undefined}
                aria-hidden={!active}
              >
                {photos.length ? (
                  photos.map((photo, at) => {
                    if (!mounted(item.id, at, photo.src)) return null;
                    const current = active && at === shown;
                    const entry = mediaEntry(photo.src);
                    return (
                      <img
                        key={photo.src}
                        className="outlet-slide"
                        data-at={at}
                        {...responsive(photo.src, PHOTO_SIZES)}
                        width={entry?.width}
                        height={entry?.height}
                        alt={current ? photo.alt : ""}
                        aria-hidden={!current || undefined}
                        // The selected outlet's photographs are fetched ahead
                        // of their turn; another outlet's only when needed.
                        loading={active ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                        ref={(node) => {
                          if (node?.complete && node.naturalWidth)
                            markLoaded(photo.src);
                        }}
                        onLoad={() => markLoaded(photo.src)}
                        onError={() => markFailed(photo.src)}
                        style={
                          {
                            // Its own tone while it loads (no white flash).
                            backgroundColor: mediaColor(photo.src),
                            // Where this photograph's crop is centred.
                            "--focus": item.focus?.[at]?.wide,
                            "--focus-tall": item.focus?.[at]?.tall,
                          } as CSSProperties
                        }
                      />
                    );
                  })
                ) : (
                  <span className="outlet-view-name">
                    {nameParts(item.name)[0]}
                    <small>{nameParts(item.name)[1]}</small>
                  </span>
                )}
              </div>
            );
          })}

          {count ? (
            <>
              <button
                type="button"
                className="outlet-expand"
                aria-label={fill(ui.outlets.viewPhotos, { name: outlet.name })}
                onClick={() => {
                  setPreview(null);
                  setFull(true);
                }}
              >
                <Maximize2 aria-hidden="true" />
              </button>
              {/* Dots in place of the thumbnail dock (the owner, 24 December
                  2026; outlet-dots.css): arrows at the sides to step
                  through, and what the photograph shows at the lower right. */}
              {count > 1 ? (
                <>
                  <button
                    type="button"
                    className="outlet-step outlet-step--prev"
                    aria-label={ui.outlets.previousPhoto}
                    onClick={() => pick(committed - 1)}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="outlet-step outlet-step--next"
                    aria-label={ui.outlets.nextPhoto}
                    onClick={() => pick(committed + 1)}
                  >
                    <ChevronRight aria-hidden="true" />
                  </button>
                </>
              ) : null}
              {outlet.labels?.[wanted] ? (
                <p
                  className="outlet-caption"
                  aria-hidden="true"
                  key={`${selected}:${wanted}`}
                >
                  {labelOf(wanted)}
                </p>
              ) : null}
            </>
          ) : null}
        </div>

        {/* The organic curve: the section's ground dipping into the top of
            the photograph beneath the selected outlet's name. It belongs to
            the outlet, not the photograph: it travels, as one shape, only
            when the outlet changes. */}
        {alone ? null : <span className="outlet-curve" aria-hidden="true" />}

        {/* The dock: the selected outlet's photographs, directly. Resting
            on one previews it; choosing one keeps it. */}
        {count > 1 ? (
          <div
            key={selected}
            className="outlet-dock"
            data-dots
            // How many thumbnails share its width (index.css --thumb-w).
            style={{ "--thumbs": count } as React.CSSProperties}
            role="group"
            aria-label={`${outlet.name} photographs`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setInDock(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse") return;
              window.clearTimeout(hoverTimer.current);
              setInDock(false);
              setPreview(null);
            }}
          >
            <ul className="outlet-thumbs" ref={thumbsRef}>
              {gallery.map((photo, at) => {
                const current = at === committed;
                return (
                  <li key={photo.src}>
                    <button
                      type="button"
                      className="outlet-thumb"
                      data-shown={at === wanted || undefined}
                      aria-current={current ? "true" : undefined}
                      aria-label={fill(ui.photograph, {
                        label: labelOf(at),
                        n: at + 1,
                        total: count,
                      })}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== "mouse") return;
                        window.clearTimeout(hoverTimer.current);
                        hoverTimer.current = window.setTimeout(
                          () => setPreview(at === committed ? null : at),
                          HOVER_MS,
                        );
                      }}
                      onClick={() => pick(at)}
                    >
                      <span className="outlet-thumb-photo">
                        <img
                          {...responsive(photo.src, THUMB_SIZES)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          style={{ backgroundColor: mediaColor(photo.src) }}
                        />
                      </span>
                      <span className="outlet-thumb-label" aria-hidden="true">
                        {labelOf(at)}
                      </span>
                      {/* The fine line: this photograph's time, running out
                          (autoplay), or simply drawn (the visitor's choice). */}
                      {current ? (
                        <span className="outlet-thumb-line" aria-hidden="true">
                          <span
                            key={`${selected}:${at}:${run}:${counting}`}
                            data-counting={counting || undefined}
                            style={
                              counting
                                ? ({
                                    animationDuration: `${at === 0 ? LEAD_S : STAY_S}s`,
                                    animationPlayState: playing
                                      ? "running"
                                      : "paused",
                                  } as CSSProperties)
                                : undefined
                            }
                            onAnimationEnd={() => setDue(true)}
                          />
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>

      {/* All three share one cell sized by the tallest, so a change never
          moves the page; only the selected one is shown and exposed. */}
      {only || leadOnly || bare ? null : (
        <div className="outlet-details">
          {outlets.map((item) => {
            const active = item.id === selected;
            return (
              <div
                key={item.id}
                className="outlet-detail"
                data-active={active || undefined}
                {...(active
                  ? {
                      id: panelId,
                      role: "tabpanel",
                      "aria-labelledby": `${id}-tab-${item.id}`,
                    }
                  : { "aria-hidden": true, inert: true })}
              >
                {/* The outlet's street map: a small card beside the address.
                  Where there are directions, it opens them too. */}
                {item.map ? (
                  <OutletMap
                    map={item.map}
                    name={nameParts(item.name)[0]}
                    href={item.actions.find((action) => action.pin)?.href}
                  />
                ) : null}
                <div className="outlet-where">
                  <p className="outlet-address">{item.text}</p>
                  {item.routes[0]?.summary ? (
                    <p className="outlet-route">
                      <span>{item.routes[0].by}</span> {item.routes[0].summary}
                    </p>
                  ) : null}
                  {item.actions.length ? (
                    <ul className="outlet-actions">
                      {item.actions.map((action) => (
                        <li key={action.label}>
                          <a
                            className={
                              action.primary
                                ? "session-request"
                                : "session-detail-link"
                            }
                            {...(action.external
                              ? {
                                  href: action.href,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                }
                              : linkProps(action.href))}
                          >
                            {action.pin ? <Pin /> : null}
                            {action.label} <Arrow />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {children}

      {/* Full screen: the same outlet's photographs, large. Arrow keys and a
          swipe step through them; Escape or Close returns. */}
      <dialog
        className="outlet-lightbox"
        ref={lightboxRef}
        aria-label={`${outlet.name} photographs`}
        onClose={() => setFull(false)}
        onKeyDown={(event) => {
          if (count < 2) return;
          if (event.key === "ArrowRight") pick(committed + 1);
          if (event.key === "ArrowLeft") pick(committed - 1);
        }}
      >
        {full && count ? (
          <>
            <button
              type="button"
              className="outlet-lightbox-close"
              aria-label={ui.outlets.closePhotos}
              onClick={() => setFull(false)}
            >
              <X aria-hidden="true" />
            </button>
            <figure
              className="outlet-lightbox-figure"
              onPointerDown={(event) => {
                if (event.pointerType === "mouse" || count < 2) return;
                swipe.current = { x: event.clientX, y: event.clientY };
              }}
              onPointerUp={(event) => {
                const from = swipe.current;
                swipe.current = null;
                const by = from ? swipeOf(from, event) : 0;
                if (by) pick(committed - by);
              }}
              onPointerCancel={() => {
                swipe.current = null;
              }}
            >
              <img
                key={gallery[committed].src}
                {...responsive(gallery[committed].src, SIZES.full)}
                alt={gallery[committed].alt}
                decoding="async"
                draggable={false}
              />
              <figcaption>
                {labelOf(committed)}
                {count > 1 ? (
                  <span>
                    {committed + 1} of {count}
                  </span>
                ) : null}
              </figcaption>
            </figure>
            {count > 1 ? (
              <ul className="outlet-lightbox-thumbs">
                {gallery.map((photo, at) => (
                  <li key={photo.src}>
                    <button
                      type="button"
                      aria-current={at === committed ? "true" : undefined}
                      aria-label={fill(ui.photograph, {
                        label: labelOf(at),
                        n: at + 1,
                        total: count,
                      })}
                      onClick={() => pick(at)}
                    >
                      <img
                        {...responsive(photo.src, THUMB_SIZES)}
                        alt=""
                        decoding="async"
                        draggable={false}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        ) : null}
      </dialog>
    </section>
  );
}
