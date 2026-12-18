/* ---------------------------------------------------------------------------
 * The trial collection: three trials as one composition, in the language of
 * the Harmony Composition (src/components/HarmonyComposition.tsx).
 *
 * Three equal, circular photographs; one fine line beneath them with a dot
 * for each; and under each dot that trial's words, which the section using
 * it supplies (duration, heading, description, price, action).
 *
 * Used by:
 *   - the homepage's close, on the botanical green
 *     (src/sections/OrchardTrials.tsx, src/styles/orchard-trials.css);
 *   - /first-visit/ 02.02, The Ritual Selector, on warm cream
 *     (src/pages/FirstVisit.tsx, src/styles/first-visit-page.css).
 * Each gives its section the class `trials-host` and sets the colours there
 * (src/styles/trial-collection.css).
 *
 * The Shallow Harmony Arch is drawn in the composition's own pixels from the
 * measured centres of the three photographs: three broad arches, rising
 * as the site's main curve does (curveRise, below), with a dot at each
 * apex. So every dot is exactly
 * on the line and exactly under its photograph at any width. Once the
 * trials stack the line is left out: each photograph sits directly above
 * its own information.
 *
 * The three trials share the rows of one grid (CSS subgrid), so prices and
 * actions stand level whatever the length of a heading or description.
 * ------------------------------------------------------------------------- */
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import type { ImageSlot } from "@/content/images";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import "@/styles/trial-collection.css";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * The site's main curve with its dots (the owner, 11 December 2026: the
 * wave under the four pillars on /about/ is the model, and every curve
 * with dots on the site follows it):
 *
 *   the line   shallow, 1px, in the ground's line colour at full strength,
 *              from edge to edge of the page wherever it stands alone; a
 *              smaller curve inside its own block fades out at both ends
 *              instead (--curve-fade; the two circles on /about/ are its
 *              model)
 *   a dot      10px across, in the line's colour
 *   its answer under the pointer, or when chosen: the deep green, 15px
 *              across, in a 24px halo of the line's colour
 *
 * The colours and sizes for CSS are the --curve-* properties
 * (trial-collection.css, loaded by everything that draws the curve).
 */
/** How far the curve rises, in px: 7px for every 600px of its width, never
    less than 5px nor more than 16px. */
export const curveRise = (width: number) => Math.min(16, Math.max(5, (width * 7) / 600));
/** A dot's radius on the curve, and its halo's, in px (SVG). */
export const CURVE_DOT = 5;
export const CURVE_HALO = 12;
/** Room above and below the line, for the dots and their glow. */
const ARCH_PAD = 14;

type Arch = {
  width: number;
  height: number;
  /** The whole line, left to right. */
  path: string;
  /** Where the line starts and ends (0 and `width`, unless it bleeds). */
  from: number;
  to: number;
  /** One per trial: its dot, how far along the line it sits (0 – 1), and
      its own stretch of the line (valley, apex, valley). */
  parts: { x: number; y: number; at: number; path: string }[];
};

/** One smooth half-arch between two points (the reference path's handles:
    45% and 55% of the span). */
const ease = (x0: number, y0: number, x1: number, y1: number) => {
  const d = x1 - x0;
  return `C${(x0 + d * 0.45).toFixed(1)} ${y0.toFixed(1)} ${(x0 + d * 0.55).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

/** The arch for a composition `width` wide with a dot above each of
    `centres`. Also drawn, at a smaller scale, under the voucher on
    /first-visit/ (src/sections/first-visit/VoucherRitual.tsx). */
export function archFor(
  width: number,
  centres: number[],
  /** How far the arch rises, in px: the main curve's, unless given. */
  rise = curveRise(width),
  /** How far the line runs on past the composition's own edges, in px,
      keeping its rhythm (/about/ takes its pillars' wave to the edges of
      the page). It ends on the first valley or apex at or beyond that. */
  bleed: { left: number; right: number } = { left: 0, right: 0 },
): Arch {
  const top = ARCH_PAD;
  const foot = ARCH_PAD + rise;
  // Valley, apex, valley, apex … ending in a valley at the right edge.
  const stops: [number, number][] = [[0, foot]];
  centres.forEach((centre, index) => {
    stops.push([centre, top]);
    const next = centres[index + 1];
    stops.push([next === undefined ? width : (centre + next) / 2, foot]);
  });
  // Past the edges: the same half-wave, apex then valley, as far as asked.
  const half = centres.length > 1 ? (centres[1] - centres[0]) / 2 : width / 2;
  let lead = 0;
  if (half > 0) {
    while (stops[0][0] > -bleed.left) {
      stops.unshift([stops[0][0] - half, lead % 2 ? foot : top]);
      lead++;
    }
    for (let step = 0; stops[stops.length - 1][0] < width + bleed.right; step++) {
      stops.push([stops[stops.length - 1][0] + half, step % 2 ? foot : top]);
    }
  }
  const run = (from: number, to: number) => {
    let d = `M${stops[from][0].toFixed(1)} ${stops[from][1].toFixed(1)}`;
    for (let index = from; index < to; index++) {
      d += ` ${ease(stops[index][0], stops[index][1], stops[index + 1][0], stops[index + 1][1])}`;
    }
    return d;
  };
  const from = stops[0][0];
  const to = stops[stops.length - 1][0];
  return {
    width,
    height: rise + ARCH_PAD * 2,
    path: run(0, stops.length - 1),
    from,
    to,
    parts: centres.map((centre, index) => ({
      x: centre,
      y: top,
      at: (centre - from) / (to - from),
      path: run(lead + index * 2, lead + index * 2 + 2),
    })),
  };
}

/**
 * The Organic Reveal, once, as the section comes into view: `data-reveal`
 * "wait" then "in" on the section; CSS runs the sequence
 * (src/styles/trial-collection.css and the section's own). Never set with
 * reduced motion or without IntersectionObserver: the finished composition
 * is the default state.
 */
export function useTrialReveal(
  sectionRef: RefObject<HTMLElement | null>,
  /** Play the entrance every time the section comes into view, not once:
      once it is wholly off screen it is set back to "wait", out of sight
      (the individual treatment pages, the owner, 8 December 2026). */
  {
    repeat = false,
    held,
  }: {
    repeat?: boolean;
    /** A stage that may be held hidden on screen (position: sticky) until
        another section reveals it (the homepage's first visits, under the
        hero's steam): there the entrance waits until it is shown. */
    held?: RefObject<HTMLElement | null>;
  } = {},
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia(REDUCED_MOTION).matches || !("IntersectionObserver" in window)) return;
    const stage = held?.current;
    if (stage && getComputedStyle(stage).position === "sticky") {
      const shown = () => {
        const style = getComputedStyle(stage);
        return style.visibility !== "hidden" && Number(style.opacity) > 0.5;
      };
      // Already shown (a reload part-way down): no entrance.
      if (shown()) return;
      section.dataset.reveal = "wait";
      // The reveal is scrubbed with easing, so it can finish after the
      // last scroll event: keep looking for a moment after each one.
      let frame = 0;
      let until = 0;
      const check = () => {
        frame = 0;
        if (shown()) {
          section.dataset.reveal = "in";
          window.removeEventListener("scroll", onScroll);
          return;
        }
        if (performance.now() < until) frame = requestAnimationFrame(check);
      };
      const onScroll = () => {
        until = performance.now() + 2000;
        if (!frame) frame = requestAnimationFrame(check);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onScroll);
        delete section.dataset.reveal;
      };
    }
    // Already on screen (a reload part-way down): no entrance, so nothing
    // visible ever disappears.
    const rect = section.getBoundingClientRect();
    if (!(rect.top < window.innerHeight * 0.84 && rect.bottom > 0)) section.dataset.reveal = "wait";
    else if (!repeat) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        if (section.dataset.reveal !== "wait") return;
        section.dataset.reveal = "in";
        if (!repeat) observer.disconnect();
      },
      { rootMargin: "0px 0px -16% 0px", threshold: 0 },
    );
    observer.observe(section);
    // Repeat: wholly off screen, it waits again for its next entrance.
    const away = repeat
      ? new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) return;
          section.dataset.reveal = "wait";
        })
      : null;
    away?.observe(section);
    return () => {
      observer.disconnect();
      away?.disconnect();
      delete section.dataset.reveal;
    };
  }, [sectionRef, repeat, held]);
}

export type TrialCollectionItem = {
  id: string;
  image: ImageSlot;
  /** Where the photograph's crop is centred (CSS object-position). */
  focus: string;
};

export function TrialCollection<Item extends TrialCollectionItem>({
  items,
  sizes,
  chosen,
  children,
}: {
  items: Item[];
  /** Drawn width of a photograph (the `sizes` attribute). */
  sizes: string;
  /** The trial the visitor has chosen, where the section keeps a choice:
      its card and its dot are marked `data-chosen`. */
  chosen?: string | null;
  /** A trial's words, beneath its dot: duration, heading, description,
      price and action (rows 3 to 7 of the shared grid). */
  children: (item: Item, index: number) => ReactNode;
}) {
  const gridRef = useRef<HTMLUListElement>(null);
  const [arch, setArch] = useState<Arch | null>(null);
  /** The arch runs the full width of the page, edge to edge, its dots
      still under the photographs: how far it reaches left of the grid. */
  const [reach, setReach] = useState(0);
  /** The trial under the pointer or holding focus: its dot and its stretch
      of the line answer. */
  const [active, setActive] = useState<number | null>(null);

  // Measure the photographs and draw the arch to them; again whenever the
  // composition changes size.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const box = grid.getBoundingClientRect();
      const cards = Array.from(grid.querySelectorAll<HTMLElement>(".trials-card"));
      if (!cards.length || !box.width) return;
      const rects = cards.map((card) => card.getBoundingClientRect());
      const stacked = rects.length > 1 && rects[1].left < rects[0].right;
      // The arch's own span: the page, edge to edge (scrollbar aside).
      const width = document.documentElement.clientWidth;
      setReach(box.left);
      setArch(
        stacked
          ? null
          : archFor(
              width,
              rects.map((rect) => rect.left + rect.width / 2),
            ),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    // The page can widen while the grid (at its max width) does not.
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <ul className="trials-grid" ref={gridRef} data-arch={arch ? "" : undefined}>
      {items.map((item, index) => {
        const entry = mediaEntry(item.image.src);
        return (
          <li
            key={item.id}
            className="trials-card"
            data-on={active === index || undefined}
            data-chosen={chosen === item.id || undefined}
            style={{ "--card": index } as CSSProperties}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive((current) => (current === index ? null : current))}
            onFocus={() => setActive(index)}
            onBlur={() => setActive((current) => (current === index ? null : current))}
          >
            <div className="trials-photo" style={{ backgroundColor: mediaColor(item.image.src) }}>
              <img
                {...responsive(item.image.src, sizes)}
                width={entry?.width}
                height={entry?.height}
                alt={item.image.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                style={{ objectPosition: item.focus }}
              />
            </div>
            {children(item, index)}
          </li>
        );
      })}

      {/* The Shallow Harmony Arch: decoration, hidden from assistive
          technology. */}
      {arch ? (
        <li
          className="trials-arch"
          aria-hidden="true"
          role="presentation"
          style={{ marginLeft: -reach, width: arch.width }}
        >
          <svg
            viewBox={`0 0 ${arch.width} ${arch.height}`}
            width={arch.width}
            height={arch.height}
            focusable="false"
          >
            <path className="trials-arch-line" d={arch.path} pathLength={1} />
            {arch.parts.map((part, index) => (
              <g
                key={items[index].id}
                data-on={active === index || undefined}
                data-chosen={chosen === items[index].id || undefined}
                style={{ "--at": part.at.toFixed(3) } as CSSProperties}
              >
                <path className="trials-arch-part" d={part.path} />
                <circle className="trials-arch-glow" cx={part.x} cy={part.y} r={CURVE_HALO} />
                <circle className="trials-arch-dot" cx={part.x} cy={part.y} r={CURVE_DOT} />
              </g>
            ))}
          </svg>
        </li>
      ) : null}
    </ul>
  );
}
