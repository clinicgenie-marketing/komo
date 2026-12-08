/* ---------------------------------------------------------------------------
 * 08b Orchard Trial Collection (KOMO Harmony Composition, Orchard Trial
 * Collection V1.0)
 *
 * The homepage's close, between Google Reviews and the footer, in place of
 * The Final Ritual: the same frosted botanical ground, shared with the
 * footer and darkening towards the page's foot, under the same ivory curve
 * at its top edge. Three trials as one collection, in the language of the Harmony
 * Composition (src/components/HarmonyComposition.tsx, About KOMO): a centred
 * heading and introduction, three equal photographs, one fine line with a
 * dot for each, and under each dot the trial's duration, name, description,
 * prices and its own action; then one general action and the voucher notes,
 * in full.
 *
 * The Shallow Harmony Arch is drawn in the composition's own pixels from the
 * measured centres of the three photographs: three broad arches, rising
 * 16px per 600px of width, with a dot at each apex. So every dot is exactly
 * on the line and exactly under its photograph at any width. Once the
 * trials stack (phones) the line is left out: each photograph sits directly
 * above its own information.
 *
 * The three trials share the rows of one grid (CSS subgrid), so prices and
 * actions stand level whatever the length of a name or description.
 *
 * Entrance, once, as the section comes into view: `data-reveal` "wait" then
 * "in"; CSS runs the sequence (src/styles/orchard-trials.css). Never set
 * with reduced motion or without IntersectionObserver: the finished
 * composition is the default state.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { ORCHARD_TRIALS, orchardTrials } from "@/content/orchardTrials";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import { createWaterRipple } from "@/lib/waterRipple";
import "@/styles/orchard-trials.css";

/** The one frosted botanical ground shared with the footer
    (public/images/home), served from its optimised copy. */
const GROUND = "/images/home/treatment-bg-3.png";

/** Drawn width of a photograph. */
const PHOTO_SIZES = "(max-width: 719px) 92vw, (max-width: 1280px) 31vw, 380px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** The arch rises 16px for every 600px of the composition's width. */
const RISE_PER_WIDTH = 16 / 600;
/** Room above and below the line, for the dots and their glow. */
const ARCH_PAD = 14;

type Arch = {
  width: number;
  height: number;
  /** The whole line, left to right. */
  path: string;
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

function archFor(width: number, centres: number[]): Arch {
  const rise = width * RISE_PER_WIDTH;
  const top = ARCH_PAD;
  const foot = ARCH_PAD + rise;
  // Valley, apex, valley, apex … ending in a valley at the right edge.
  const stops: [number, number][] = [[0, foot]];
  centres.forEach((centre, index) => {
    stops.push([centre, top]);
    const next = centres[index + 1];
    stops.push([next === undefined ? width : (centre + next) / 2, foot]);
  });
  const run = (from: number, to: number) => {
    let d = `M${stops[from][0].toFixed(1)} ${stops[from][1].toFixed(1)}`;
    for (let index = from; index < to; index++) {
      d += ` ${ease(stops[index][0], stops[index][1], stops[index + 1][0], stops[index + 1][1])}`;
    }
    return d;
  };
  return {
    width,
    height: rise + ARCH_PAD * 2,
    path: run(0, stops.length - 1),
    parts: centres.map((centre, index) => ({
      x: centre,
      y: top,
      at: centre / width,
      path: run(index * 2, index * 2 + 2),
    })),
  };
}

export function OrchardTrials() {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const waterRef = useRef<HTMLCanvasElement>(null);
  const [arch, setArch] = useState<Arch | null>(null);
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
      setArch(
        stacked
          ? null
          : archFor(
              box.width,
              rects.map((rect) => rect.left + rect.width / 2 - box.left),
            ),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  // One background for this section and the footer beneath it, drawn once
  // across both (as The Final Ritual did): each paints its own part of the
  // same picture and the same top-to-bottom shade (CSS, .trials and
  // html[data-closing] .site-footer). Here the pair is measured so the two
  // parts meet exactly. Set on <html>, on this page only.
  useEffect(() => {
    const section = sectionRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!section || !footer) return;
    const root = document.documentElement;
    root.style.setProperty("--closing-image", `url("${mediaUrl(GROUND, 1672, 1)}")`);
    const size = () => {
      const top = section.getBoundingClientRect().top;
      const foot = footer.getBoundingClientRect();
      root.style.setProperty("--closing-h", `${Math.ceil(foot.bottom - top)}px`);
      root.style.setProperty("--closing-offset", `${foot.top - top}px`);
    };
    size();
    root.dataset.closing = "";
    const observer = new ResizeObserver(size);
    observer.observe(section, { box: "border-box" });
    observer.observe(footer, { box: "border-box" });
    return () => {
      observer.disconnect();
      delete root.dataset.closing;
      ["--closing-image", "--closing-h", "--closing-offset"].forEach((name) =>
        root.style.removeProperty(name),
      );
    };
  }, []);

  // The Final Ritual's interactive water, over the green
  // (src/lib/waterRipple.ts): pointer movement draws ripples, a click or
  // tap drops a larger one. Off entirely for reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = waterRef.current;
    if (!section || !canvas || window.matchMedia(REDUCED_MOTION).matches) return;
    const water = createWaterRipple(section, canvas, { hint: true });
    return () => water.destroy();
  }, []);

  // Entrance, once.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia(REDUCED_MOTION).matches || !("IntersectionObserver" in window)) return;
    // Already on screen (a reload part-way down): no entrance, so nothing
    // visible ever disappears.
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.84 && rect.bottom > 0) return;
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
  }, []);

  return (
    <section
      className="trials"
      id="orchard-trials"
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      // Light header controls over the green.
      data-header-tone="light"
    >
      <canvas className="trials-water" ref={waterRef} aria-hidden="true" />
      <div className="trials-inner">
        <header className="trials-head">
          <h2 className="trials-heading" id={`${id}-heading`}>
            {ORCHARD_TRIALS.heading}
          </h2>
          <p className="trials-intro">{ORCHARD_TRIALS.intro}</p>
        </header>

        <ul className="trials-grid" ref={gridRef} data-arch={arch ? "" : undefined}>
          {orchardTrials.map((trial, index) => {
            const entry = mediaEntry(trial.image.src);
            return (
              <li
                key={trial.id}
                className="trials-card"
                data-on={active === index || undefined}
                style={{ "--card": index } as CSSProperties}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive((current) => (current === index ? null : current))}
                onFocus={() => setActive(index)}
                onBlur={() => setActive((current) => (current === index ? null : current))}
              >
                <div
                  className="trials-photo"
                  style={{ backgroundColor: mediaColor(trial.image.src) }}
                >
                  <img
                    {...responsive(trial.image.src, PHOTO_SIZES)}
                    width={entry?.width}
                    height={entry?.height}
                    alt={trial.image.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ objectPosition: trial.focus }}
                  />
                </div>
                <p className="trials-duration">{trial.duration}</p>
                <h3 className="trials-name">
                  {trial.nameLines[0]}
                  <br />
                  {trial.nameLines[1]}
                </h3>
                <p className="trials-description">{trial.description}</p>
                <p className="trials-price">
                  <strong>{trial.trialPrice}</strong>
                  <span>{trial.usualPrice}</span>
                </p>
                <div className="trials-action">
                  <a
                    className="arrange-button arrange-button--outline trials-choose"
                    href={trial.cta.href}
                  >
                    {trial.cta.label}
                    <Arrow />
                  </a>
                </div>
              </li>
            );
          })}

          {/* The Shallow Harmony Arch: decoration, hidden from assistive
              technology. */}
          {arch ? (
            <li className="trials-arch" aria-hidden="true" role="presentation">
              <svg
                viewBox={`0 0 ${arch.width} ${arch.height}`}
                width={arch.width}
                height={arch.height}
                focusable="false"
              >
                <path className="trials-arch-line" d={arch.path} pathLength={1} />
                {arch.parts.map((part, index) => (
                  <g
                    key={orchardTrials[index].id}
                    data-on={active === index || undefined}
                    style={{ "--at": part.at.toFixed(3) } as CSSProperties}
                  >
                    <path className="trials-arch-part" d={part.path} />
                    <circle className="trials-arch-glow" cx={part.x} cy={part.y} r={10} />
                    <circle className="trials-arch-dot" cx={part.x} cy={part.y} r={3.5} />
                  </g>
                ))}
              </svg>
            </li>
          ) : null}
        </ul>

        <div className="trials-closing">
          {/* The first note as the pane's heading, the rest beneath it,
              then the action at the foot. */}
          <Motif name="leaves" className="trials-motif" />
          <div className="trials-notes">
            {ORCHARD_TRIALS.notes.map((note, index) =>
              index === 0 ? (
                <h3 key={note} className="trials-note-title">
                  {note}
                </h3>
              ) : (
                <p key={note}>{note}</p>
              ),
            )}
          </div>
          <a className="session-request trials-cta" href={ORCHARD_TRIALS.cta.href}>
            {ORCHARD_TRIALS.cta.label} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
