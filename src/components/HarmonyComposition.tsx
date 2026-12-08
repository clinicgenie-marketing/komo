/* ---------------------------------------------------------------------------
 * KOMO Harmony Composition V1.0 (reusable; instructions/components/
 * HARMONY_COMPOSITION.md).
 *
 * Several experiences set as one composition, each given the same weight:
 * a centred eyebrow and heading, equal photographs with a heading and a
 * description beneath each, the Harmony Wave (one fine organic line with a
 * dot under every card), a closing statement and a text link.
 *
 * Everything a page may change comes in as props: words, photographs,
 * focal positions, destinations. Everything else (ground, proportions,
 * type, wave, motion, responsive behaviour) is the component's own and is
 * the same wherever it is used: src/styles/harmony-composition.css.
 *
 * The Harmony Wave is drawn from one function, `waveAt`, in the pixels of
 * the composition itself: the line is that function sampled across the
 * width, and each dot is that function at its card's centre, so a dot is
 * always exactly on the line and exactly under its card, at any width and
 * for any number of cards. Stacked (phones), the same line runs down the
 * left of the cards with a dot beside each card's heading.
 *
 * Entrance (once, as the section comes into view): `data-reveal` "wait",
 * then "in"; CSS runs the sequence. Never set with reduced motion, without
 * IntersectionObserver or with `animationEnabled={false}`, so the finished
 * composition is the default state.
 * ------------------------------------------------------------------------- */
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import "@/styles/harmony-composition.css";

export interface HarmonyCompositionItem {
  id: string;
  image: {
    src: string;
    alt: string;
    /** CSS object-position for the crop; centre by default. */
    focalPosition?: string;
  };
  heading: string;
  description: string;
  /** Only with a real destination: the card's heading becomes its link. */
  href?: string;
}

export interface HarmonyCompositionProps {
  eyebrow?: string;
  heading: string;
  items: HarmonyCompositionItem[];
  supportingText?: string;
  cta?: { label: string; href: string };
  sectionId?: string;
  /** `false` shows the finished composition at once. */
  animationEnabled?: boolean;
}

/** Drawn width of a photograph: a third of the 1200px composition on
    desktop and tablets, the full column once it stacks. */
const PHOTO_SIZES = "(max-width: 700px) 92vw, (max-width: 1280px) 31vw, 380px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Height of the horizontal wave's box, and width of the vertical one. */
const WAVE_BOX = 56;
const WAVE_AMPLITUDE = 9;

/**
 * The Harmony Wave: its offset from the box's centre line at `t` (0 at the
 * start of the line, 1 at its end). One and a half shallow, uneven swells.
 */
function waveAt(t: number) {
  return (
    WAVE_AMPLITUDE *
    (Math.sin(t * Math.PI * 3 - 0.6) * 0.78 + Math.sin(t * Math.PI * 1.3 + 1.1) * 0.22)
  );
}

type Wave = {
  stacked: boolean;
  /** The SVG's size, in the composition's own pixels. */
  width: number;
  height: number;
  path: string;
  /** One per card: position, and how far along the line it sits (0 – 1). */
  dots: { x: number; y: number; at: number }[];
};

/** The line as a smooth path through `count` samples of `waveAt`. */
function wavePath(length: number, point: (along: number, offset: number) => [number, number]) {
  const steps = Math.max(24, Math.round(length / 14));
  const points = Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps;
    return point(t * length, waveAt(t));
  });
  // Midpoint quadratics: a smooth curve through closely spaced samples.
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let index = 1; index < points.length - 1; index++) {
    const [x, y] = points[index];
    const [nx, ny] = points[index + 1];
    d += ` Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx.toFixed(1)} ${ly.toFixed(1)}`;
}

export function HarmonyComposition({
  eyebrow,
  heading,
  items,
  supportingText,
  cta,
  sectionId,
  animationEnabled = true,
}: HarmonyCompositionProps) {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [wave, setWave] = useState<Wave | null>(null);
  /** The card under the pointer or holding focus: its dot answers. */
  const [active, setActive] = useState<number | null>(null);

  // Measure the cards and draw the wave to them; again whenever the
  // composition changes size.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const box = grid.getBoundingClientRect();
      const cards = Array.from(grid.children) as HTMLElement[];
      if (!cards.length || !box.width) return;
      const rects = cards.map((card) => card.getBoundingClientRect());
      const stacked = rects.length > 1 && rects[1].top >= rects[0].bottom - 1;
      if (stacked) {
        // Down the left of the cards; a dot beside each card's heading.
        const height = box.height;
        const centre = WAVE_BOX / 2;
        setWave({
          stacked,
          width: WAVE_BOX,
          height,
          path: wavePath(height, (along, offset) => [centre + offset, along]),
          dots: cards.map((card) => {
            const title = card.querySelector(".harmony-card-heading")?.getBoundingClientRect();
            const y = (title ? title.top + title.height / 2 : rects[0].top) - box.top;
            const at = y / height;
            return { x: centre + waveAt(at), y, at };
          }),
        });
        return;
      }
      const width = box.width;
      const centre = WAVE_BOX / 2;
      setWave({
        stacked,
        width,
        height: WAVE_BOX,
        path: wavePath(width, (along, offset) => [along, centre + offset]),
        dots: rects.map((rect) => {
          const x = rect.left + rect.width / 2 - box.left;
          const at = x / width;
          return { x, y: centre + waveAt(at), at };
        }),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [items.length]);

  // Entrance, once.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !animationEnabled) return;
    if (window.matchMedia(REDUCED_MOTION).matches || !("IntersectionObserver" in window)) return;
    section.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        section.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -16% 0px", threshold: 0 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, [animationEnabled]);

  return (
    <section
      className="harmony"
      id={sectionId}
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      style={{ "--harmony-count": items.length } as CSSProperties}
    >
      <div className="harmony-inner">
        <header className="harmony-head">
          {eyebrow ? <p className="harmony-eyebrow">{eyebrow}</p> : null}
          <h2 className="harmony-heading" id={`${id}-heading`}>
            {heading}
          </h2>
        </header>

        <div className="harmony-body" data-stacked={wave?.stacked || undefined}>
          <ul className="harmony-grid" ref={gridRef}>
            {items.map((item, index) => {
              const entry = mediaEntry(item.image.src);
              const link = item.href ? linkProps(item.href) : null;
              return (
                <li
                  key={item.id}
                  className="harmony-card"
                  style={{ "--card": index } as CSSProperties}
                  onPointerEnter={() => setActive(index)}
                  onPointerLeave={() => setActive((current) => (current === index ? null : current))}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive((current) => (current === index ? null : current))}
                >
                  <div
                    className="harmony-photo"
                    style={{ backgroundColor: mediaColor(item.image.src) }}
                  >
                    <img
                      {...responsive(item.image.src, PHOTO_SIZES)}
                      width={entry?.width}
                      height={entry?.height}
                      alt={item.image.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      style={{ objectPosition: item.image.focalPosition }}
                    />
                  </div>
                  <div className="harmony-card-text">
                    <h3 className="harmony-card-heading">
                      {link && "href" in link ? (
                        <a className="harmony-card-link" {...link}>
                          {item.heading}
                        </a>
                      ) : (
                        item.heading
                      )}
                    </h3>
                    <p className="harmony-card-description">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* The Harmony Wave: decoration, hidden from assistive technology. */}
          {wave ? (
            <svg
              className="harmony-wave"
              viewBox={`0 0 ${wave.width} ${wave.height}`}
              width={wave.width}
              height={wave.height}
              aria-hidden="true"
              focusable="false"
            >
              <path d={wave.path} pathLength={1} />
              {wave.dots.map((dot, index) => (
                <circle
                  key={items[index]?.id ?? index}
                  cx={dot.x}
                  cy={dot.y}
                  r={3.5}
                  data-on={active === index || undefined}
                  style={{ "--at": dot.at.toFixed(3) } as CSSProperties}
                />
              ))}
            </svg>
          ) : null}
        </div>

        {supportingText || cta ? (
          <div className="harmony-closing">
            {supportingText ? <p className="harmony-supporting">{supportingText}</p> : null}
            {cta ? (
              <a className="session-detail-link harmony-cta" {...linkProps(cta.href)}>
                {cta.label} <Arrow />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
