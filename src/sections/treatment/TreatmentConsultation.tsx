/* ---------------------------------------------------------------------------
 * Individual treatment 02: The Lens of Care V1.1, Interactive Discovery.
 *
 * The reusable consultation section of every individual treatment page
 * (IndividualTreatmentConsultation, conceptually). Words, photographs and
 * hotspots come from the page's data (src/content/individualTreatments.ts).
 *
 * As the homepage's "What brings you to KOMO?" panel (without its bar):
 * one photograph on the left (5:4, up to 600px, KOMO's 24px corners), the
 * eyebrow, heading and paragraphs on the right. No CTA. The data's smaller
 * photographs are not shown.
 *
 * Entrance (The Clarity Reveal, once, useTrialReveal): the main photograph
 * appears under a light cream frost that clears (an overlay's opacity: no
 * full-image blur), the smaller ones follow in turn, then the words, then
 * the hotspot dots. Lines and boxes never open by themselves.
 *
 * Hotspots (the homepage's product hotspots: index.css .range-spot,
 * .range-lines, .range-card). At rest only the dot. Hover or keyboard
 * focus: the dot grows with a soft halo (0–150ms), a fine line draws out
 * from it (0–300ms) and a linen glass box opens at the line's end
 * (200–500ms). Dot, line and box are one region: moving between them keeps
 * it open (a wide invisible copy of the line, and a short grace period);
 * leaving it closes all three, the line drawing back into the dot. Touch:
 * a tap opens, a second tap or a tap outside closes. Escape closes. One
 * open at a time. Each dot is a point of its photograph (0 to 1), mapped
 * through the photograph's crop and object-position; each box is placed
 * beside it (configurable, with a phone override) inside the composition,
 * and the line ends on the box's edge. All measured again on resize.
 * ------------------------------------------------------------------------- */
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import type {
  HotspotPlacement,
  IndividualTreatment,
  TreatmentHotspot,
  TreatmentPhoto,
} from "@/content/individualTreatments";
import type { ImageSlot } from "@/content/images";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

type Slot = "main" | "first" | "second";
type Photos = IndividualTreatment["consultation"]["photos"];

const SIZES: Record<Slot, string> = {
  main: "(max-width: 860px) 88vw, 600px",
  first: "(max-width: 860px) 44vw, 21vw",
  second: "(max-width: 860px) 38vw, 18vw",
};

const MOBILE = "(max-width: 860px)";

/** A variant of the homepage "What brings you to KOMO?" ground
    (Concerns.tsx uses leaf-ground-08): fronds down the right side, toned
    to the greens of the official KOMO leaves (the owner, 11 December 2026). */
export const GROUND = "/images/backgrounds/leaf-ground-07-komo.png";

/** How long the pointer may be between the dot, line and box. */
const CLOSE_DELAY = 200;

type Placed = { dot: [number, number]; box: [number, number]; path: string };

/** "40% 55%" → [0.4, 0.55]. */
const focusOf = (focus = "50% 50%") =>
  focus.split(/\s+/).map((part) => parseFloat(part) / 100) as [number, number];

/** A point of the photograph (0 to 1) inside its frame, through the
    object-fit: cover crop, kept a little inside the frame. */
function pointIn(frame: DOMRect, photo: TreatmentPhoto, x: number, y: number): [number, number] {
  const entry = mediaEntry(photo.image.src);
  const natural = entry ? [entry.width, entry.height] : [frame.width, frame.height];
  const scale = Math.max(frame.width / natural[0], frame.height / natural[1]);
  const [fx, fy] = focusOf(photo.focus);
  const drawn = [natural[0] * scale, natural[1] * scale];
  const px = (frame.width - drawn[0]) * fx + x * drawn[0];
  const py = (frame.height - drawn[1]) * fy + y * drawn[1];
  const keep = 14;
  return [
    Math.min(frame.width - keep, Math.max(keep, px)),
    Math.min(frame.height - keep, Math.max(keep, py)),
  ];
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

type Side = Exclude<HotspotPlacement, "auto">;
type Candidate = Placed & { moved: number; rect: [number, number, number, number] };

/**
 * The box on one side of its dot (beside it, or over or under it), kept
 * inside the composition; the line leaves the dot in that direction and
 * bends gently into the middle part of the box's facing edge.
 */
function placeOn(
  side: Side,
  dot: [number, number],
  size: [number, number],
  area: [number, number],
): Candidate {
  const [dx, dy] = dot;
  const [bw, bh] = size;
  const [aw, ah] = area;
  // Far enough that the line reads as a line, near enough to belong.
  const reach = clamp(aw * 0.12, 36, 88);
  const inset = 18;
  const f = (n: number) => n.toFixed(1);

  if (side === "left" || side === "right") {
    const rx = side === "right" ? dx + reach : dx - reach - bw;
    // A little above the dot where there is room, so the line rises.
    const ry = dy - bh * 0.7;
    const bx = clamp(rx, 0, aw - bw);
    const by = clamp(ry, 0, ah - bh);
    const ex = side === "right" ? bx : bx + bw;
    const ey = clamp(dy, by + inset, by + bh - inset);
    return {
      dot,
      box: [bx, by],
      path: `M${f(dx)} ${f(dy)} Q${f(dx + (ex - dx) * 0.6)} ${f(dy)} ${f(ex)} ${f(ey)}`,
      moved: Math.abs(rx - bx),
      rect: [bx, by, bx + bw, by + bh],
    };
  }

  const ry = side === "below" ? dy + reach : dy - reach - bh;
  const rx = dx - bw * 0.35;
  const bx = clamp(rx, 0, aw - bw);
  const by = clamp(ry, 0, ah - bh);
  const ey = side === "below" ? by : by + bh;
  const ex = clamp(dx, bx + inset * 1.5, bx + bw - inset * 1.5);
  return {
    dot,
    box: [bx, by],
    path: `M${f(dx)} ${f(dy)} Q${f(dx)} ${f(dy + (ey - dy) * 0.6)} ${f(ex)} ${f(ey)}`,
    moved: Math.abs(ry - by),
    rect: [bx, by, bx + bw, by + bh],
  };
}

/** Is a point inside a box grown by `margin`? */
const covers = (rect: Candidate["rect"], [x, y]: [number, number], margin: number) =>
  x > rect[0] - margin && x < rect[2] + margin && y > rect[1] - margin && y < rect[3] + margin;

/**
 * The box's side: the configured one where it fits; otherwise the side
 * that keeps the box clear of its own dot and every other dot, with a line
 * long enough to read, moving it least.
 */
function place(
  dot: [number, number],
  others: [number, number][],
  size: [number, number],
  area: [number, number],
  placement: HotspotPlacement,
): Placed {
  const across: Side = dot[0] > area[0] / 2 ? "left" : "right";
  const first: Side = placement === "auto" ? across : placement;
  const order: Side[] = [
    first,
    ...(["right", "left", "above", "below"] as Side[]).filter((s) => s !== first),
  ];
  let best: Candidate | null = null;
  let bestScore = Infinity;
  order.forEach((side, rank) => {
    const candidate = placeOn(side, dot, size, area);
    let score = candidate.moved + rank * 30;
    if (covers(candidate.rect, dot, 20)) score += 1000;
    others.forEach((other) => {
      if (covers(candidate.rect, other, 24)) score += 800;
    });
    if (score < bestScore) {
      best = candidate;
      bestScore = score;
    }
  });
  const { moved: _moved, rect: _rect, ...placed } = best!;
  return placed;
}

function Photo({ slot, photo }: { slot: Slot; photo: TreatmentPhoto }) {
  const entry = mediaEntry(photo.image.src);
  return (
    <figure
      className={`tt-lens-photo tt-lens-photo--${slot}`}
      data-photo={slot}
      style={{ backgroundColor: mediaColor(photo.image.src) }}
    >
      <img
        {...responsive(photo.image.src, SIZES[slot])}
        width={entry?.width}
        height={entry?.height}
        alt={photo.image.alt}
        style={{ objectPosition: photo.focus }}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function Hotspots({ spots, photos }: { spots: TreatmentHotspot[]; photos: Photos }) {
  // The composition is this layer's parent (its own ref is attached
  // before this component's layout effect runs; the parent's is not).
  const layerRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);
  const [placed, setPlaced] = useState<(Placed | null)[]>([]);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimer = useRef(0);
  const pointer = useRef("");

  // Place every dot, box and line; again whenever the composition or a
  // box changes size.
  useLayoutEffect(() => {
    const area = layerRef.current?.parentElement;
    if (!area) return;
    const measure = () => {
      const box = area.getBoundingClientRect();
      if (!box.width) return;
      const mobile = window.matchMedia(MOBILE).matches;
      const settings = spots.map((spot) => (mobile ? { ...spot, ...spot.mobile } : spot));
      // Every dot first, so each box can keep clear of the others.
      const dots = settings.map((spot) => {
        const photo = photos[spot.on];
        const frame = area.querySelector<HTMLElement>(`[data-photo="${spot.on}"]`);
        if (!photo || !frame) return null;
        const rect = frame.getBoundingClientRect();
        const [x, y] = pointIn(rect, photo, spot.x, spot.y);
        return [rect.left - box.left + x, rect.top - box.top + y] as [number, number];
      });
      setPlaced(
        settings.map((spot, index) => {
          const dot = dots[index];
          const card = boxRefs.current[index];
          if (!dot || !card) return null;
          const others = dots.filter((other, at) => other && at !== index) as [number, number][];
          return place(
            dot,
            others,
            [card.offsetWidth, card.offsetHeight],
            [box.width, box.height],
            spot.placement ?? "auto",
          );
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    boxRefs.current.forEach((card) => card && observer.observe(card));
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [photos, spots]);

  const show = useCallback((index: number) => {
    window.clearTimeout(closeTimer.current);
    setOpen(index);
  }, []);
  const hide = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  }, []);
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Open: a tap outside, or Escape, closes it.
  useEffect(() => {
    if (open === null) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Element;
      if (!target.closest?.(`[data-hotspot="${id}-${open}"]`)) setOpen(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const dot = dotRefs.current[open];
      setOpen(null);
      if (dot && document.activeElement !== dot) dot.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [id, open]);

  /** The region's pointer handling: the dot, the box and the open line. */
  const region = (index: number) => ({
    "data-hotspot": `${id}-${index}`,
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType !== "touch") show(index);
    },
    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType !== "touch") hide();
    },
  });

  return (
    <div className="tt-spots" ref={layerRef}>
      <svg className="tt-spot-lines" aria-hidden="true" focusable="false">
        {spots.map((spot, index) =>
          placed[index] ? (
            <g key={spot.id} data-on={open === index || undefined}>
              <path className="tt-spot-line" d={placed[index]!.path} pathLength={1} />
              {/* A wider, invisible line: the pointer can follow it. */}
              <path
                className="tt-spot-bridge"
                d={placed[index]!.path}
                {...(open === index ? region(index) : {})}
              />
            </g>
          ) : null,
        )}
      </svg>
      {spots.map((spot, index) => {
        const at = placed[index];
        const boxId = `${id}-box-${index}`;
        const thumb = spot.photo;
        return (
          <div key={spot.id}>
            <div
              id={boxId}
              ref={(element) => {
                boxRefs.current[index] = element;
              }}
              className="tt-spot-box"
              data-on={open === index || undefined}
              data-photo={thumb ? "" : undefined}
              style={at ? { left: at.box[0], top: at.box[1] } : undefined}
              {...region(index)}
            >
              {thumb ? (
                <span
                  className="tt-spot-thumb"
                  style={{ backgroundColor: mediaColor(thumb.image.src) }}
                >
                  <img
                    {...responsive(thumb.image.src, "72px")}
                    alt={thumb.image.alt}
                    style={{ objectPosition: thumb.focus }}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              ) : null}
              <span className="tt-spot-words">
                <span className="tt-spot-heading">{spot.heading}</span>
                <span className="tt-spot-body">{spot.body}</span>
              </span>
            </div>
            <button
              type="button"
              ref={(element) => {
                dotRefs.current[index] = element;
              }}
              className="tt-spot"
              data-on={open === index || undefined}
              hidden={!at}
              style={at ? { left: at.dot[0], top: at.dot[1] } : undefined}
              aria-expanded={open === index}
              aria-controls={boxId}
              aria-label={spot.heading}
              aria-describedby={boxId}
              {...region(index)}
              onPointerDown={(event) => {
                pointer.current = event.pointerType;
              }}
              onClick={() => {
                // A mouse has already opened it on hover: a click keeps it
                // open. A tap or a key press opens or closes it.
                if (pointer.current === "mouse") {
                  show(index);
                } else {
                  setOpen((current) => (current === index ? null : index));
                }
                pointer.current = "";
              }}
              onFocus={() => {
                // Focus from the keyboard opens it (a tap's focus is left
                // to the tap itself).
                if (!pointer.current) show(index);
              }}
              onBlur={() => setOpen((current) => (current === index ? null : current))}
            >
              <span aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function TreatmentConsultation({
  section,
  time,
}: {
  section: IndividualTreatment["consultation"];
  /** How much time should I allow?, as a second row: the words left, the
      photograph right, the ground's fronds again at the lower left
      (Signature, the owner, 22 December 2026). */
  time?: { heading: string; paragraphs: readonly string[]; photo: ImageSlot };
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef, { repeat: true });
  const headingId = useId();
  const { photos } = section;
  // As the homepage's "What brings you to KOMO?" panel: one photograph,
  // the words beside it. Only the main photograph's hotspots apply.
  const spots = section.hotspots?.filter((spot) => spot.on === "main") ?? [];

  return (
    <section ref={sectionRef} className="tt-section tt-lens-section" aria-labelledby={headingId}>
      {/* The homepage concern section's ground: warm ivory, the botanical
          picture at half strength and a light veil (index.css
          .concerns-ivory). */}
      <div className="tt-lens-ground" aria-hidden="true">
        <img {...responsive(GROUND, "100vw")} alt="" decoding="async" draggable={false} />
        {/* With the time row: the same fronds again, turned round, reaching
            in from the lower left (the owner, 22 December 2026). */}
        {time ? (
          <img
            className="tt-lens-ground-low"
            {...responsive(GROUND, "100vw")}
            alt=""
            decoding="async"
            draggable={false}
          />
        ) : null}
      </div>
      <div className="tt-wrap tt-split">
        <div className="tt-lens" data-supports={0}>
          <Photo slot="main" photo={photos.main} />
          {spots.length ? <Hotspots spots={spots} photos={photos} /> : null}
        </div>
        <div className="tt-copy tt-lens-copy">
          {section.eyebrow ? <p className="hero-eyebrow tt-eyebrow">{section.eyebrow}</p> : null}
          <h2 className="tt-title" id={headingId}>
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="tt-body">
              {paragraph}
            </p>
          ))}
          {section.more?.map((part) => (
            <div key={part.heading} className="tt-lens-more">
              <h3 className="tt-lens-more-title">{part.heading}</h3>
              {part.paragraphs.map((paragraph) => (
                <p key={paragraph} className="tt-body">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
      {time ? (
        <div className="tt-wrap tt-split tt-lens-time">
          <div className="tt-copy tt-lens-copy tt-lens-time-copy">
            <h2 className="tt-title">{time.heading}</h2>
            {time.paragraphs.map((paragraph) => (
              <p key={paragraph} className="tt-body">
                {paragraph}
              </p>
            ))}
          </div>
          <figure className="tt-lens-photo tt-lens-time-photo">
            <img
              {...responsive(time.photo.src, "(max-width: 860px) 88vw, 600px")}
              alt={time.photo.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      ) : null}
    </section>
  );
}
