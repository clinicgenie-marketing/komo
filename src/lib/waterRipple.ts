/**
 * Interactive water ripples for the closing sections (OrchardTrials.tsx on
 * the homepage, FinalRitual.tsx on the policy pages).
 *
 * A small height-field water simulation (two buffers, damped wave equation)
 * on a coarse grid, about 200 cells across. Each frame the surface's slope
 * is turned into light and shade (soft highlights where a ripple faces the
 * light, a little botanical shadow where it turns away) and drawn onto a
 * transparent canvas the grid's size; CSS stretches it over the section
 * with smoothing, so the rings stay soft.
 *
 * A sweep of the pointer draws a light wake; a click or tap drops a
 * slightly larger ripple. The
 * loop runs only while the water is moving and the section is on screen,
 * and stops entirely once the surface is still. No WebGL, no library.
 */

export type WaterRipple = { destroy: () => void };

/** Cells across the grid (rows follow the section's aspect ratio). */
const COLS = 180;
/** A touch of viscosity: each cell eases towards its neighbours' mean,
    which removes the two-cell "checkerboard" ripple that reads as fine
    stripes, leaving only soft rings. */
const SMOOTH = 0.05;
/** How quickly ripples die away (closer to 1 = longer). */
const DAMPING = 0.982;
/** Largest surface movement below which the water counts as still and
    the loop stops. */
const STILL = 0.03;
/** How far the pointer travels (css px) between one drop of its trail and
    the next. Wide enough that small movements (reading, reaching for a
    button) leave the water still and only a deliberate sweep draws a wake. */
const TRAIL_STEP = 28;
/** And the least time (ms) between two drops of the trail, so a fast sweep
    leaves a few separate rings, not a solid streak. */
const TRAIL_EVERY = 60;
/** The drops: radius (grid cells) and strength (height units). The trail
    is light; a click or tap, and the one hint on arrival, a little more. */
const TRAIL_DROP = { radius: 3, strength: 1.2 };
const PRESS_DROP = { radius: 5, strength: 4.5 };

/** Head office (24 December 2026) asked for no water ripple; the owner's
    boss decided the same day to keep it. Set to false to switch it off. */
const WATER_RIPPLE = false;

export function createWaterRipple(
  section: HTMLElement,
  canvas: HTMLCanvasElement,
  options: { hint?: boolean } = {},
): WaterRipple {
  const context = canvas.getContext("2d");
  if (!context) return { destroy() {} };

  let cols = COLS;
  let rows = 1;
  let current = new Float32Array(0);
  let previous = new Float32Array(0);
  let image: ImageData | null = null;
  let frame = 0;
  let visible = false;
  let hinted = !options.hint;
  let last: { x: number; y: number } | null = null;
  let lastAt = 0;

  const size = () => {
    const rect = section.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    cols = COLS;
    rows = Math.max(40, Math.round((COLS * rect.height) / rect.width));
    canvas.width = cols;
    canvas.height = rows;
    current = new Float32Array(cols * rows);
    previous = new Float32Array(cols * rows);
    image = context.createImageData(cols, rows);
  };

  /** A drop at a point (section px), strength in height units. */
  const drop = (px: number, py: number, radius: number, strength: number) => {
    const rect = section.getBoundingClientRect();
    const cx = (px / rect.width) * cols;
    const cy = (py / rect.height) * rows;
    const r = Math.ceil(radius);
    for (let y = Math.max(1, Math.floor(cy - r)); y < Math.min(rows - 1, cy + r); y++) {
      for (let x = Math.max(1, Math.floor(cx - r)); x < Math.min(cols - 1, cx + r); x++) {
        const d = Math.hypot(x - cx, y - cy) / radius;
        if (d < 1) current[y * cols + x] += strength * (0.5 + 0.5 * Math.cos(d * Math.PI));
      }
    }
    wake();
  };

  const step = () => {
    // Damped wave: next = (sum of neighbours / 2 - previous) * damping.
    let peak = 0;
    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const i = y * cols + x;
        const around = current[i - 1] + current[i + 1] + current[i - cols] + current[i + cols];
        const wave = around / 2 - previous[i];
        const value = (wave * (1 - SMOOTH) + (around / 4) * SMOOTH) * DAMPING;
        previous[i] = value;
        const height = value < 0 ? -value : value;
        if (height > peak) peak = height;
      }
    }
    const swap = current;
    current = previous;
    previous = swap;
    return peak;
  };

  const draw = () => {
    if (!image) return;
    const data = image.data;
    const two = cols * 2;
    for (let y = 2; y < rows - 2; y++) {
      for (let x = 2; x < cols - 2; x++) {
        const i = y * cols + x;
        // Slope towards the light (upper left), over two cells either side
        // so the shading follows the rings, not the grid.
        const light =
          (current[i - 2] - current[i + 2] + current[i - two] - current[i + two]) * 0.5 +
          (current[i - 1] - current[i + 1] + current[i - cols] - current[i + cols]) * 0.5;
        const p = i * 4;
        if (light > 0) {
          // Soft linen highlight.
          data[p] = 250;
          data[p + 1] = 245;
          data[p + 2] = 235;
          data[p + 3] = Math.min(120, light * 40);
        } else {
          // Deep botanical shade.
          data[p] = 24;
          data[p + 1] = 34;
          data[p + 2] = 27;
          data[p + 3] = Math.min(85, -light * 30);
        }
      }
    }
    context.putImageData(image, 0, 0);
  };

  const tick = () => {
    frame = 0;
    const energy = step();
    draw();
    if (energy > STILL && visible) frame = requestAnimationFrame(tick);
    else if (energy <= STILL) {
      // Settled: clear any faint residue and stop.
      current.fill(0);
      previous.fill(0);
      context.clearRect(0, 0, cols, rows);
    }
  };

  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  }

  const local = (event: PointerEvent) => {
    const rect = section.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  // A trail of small, light drops as the pointer moves (mouse and pen),
  // one every TRAIL_STEP of travel and no more often than TRAIL_EVERY. Arriving over the section draws
  // nothing: the trail starts from where the pointer came in.
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const point = local(event);
    if (!last) {
      last = point;
      return;
    }
    if (Math.hypot(point.x - last.x, point.y - last.y) < TRAIL_STEP) return;
    if (event.timeStamp - lastAt < TRAIL_EVERY) return;
    last = point;
    lastAt = event.timeStamp;
    drop(point.x, point.y, TRAIL_DROP.radius, TRAIL_DROP.strength);
  };
  const onLeave = () => {
    last = null;
  };
  // A click or tap: one larger drop.
  const onDown = (event: PointerEvent) => {
    const point = local(event);
    drop(point.x, point.y, PRESS_DROP.radius, PRESS_DROP.strength);
  };

  size();
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = 0;
    size();
  });
  resize.observe(section);

  const seen = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      // Once, a gentle drop as the section arrives: a hint that the surface
      // responds.
      if (!hinted) {
        hinted = true;
        const rect = section.getBoundingClientRect();
        window.setTimeout(
          () => drop(rect.width * 0.5, rect.height * 0.62, PRESS_DROP.radius, PRESS_DROP.strength),
          900,
        );
      }
      wake();
    },
    { threshold: 0.35 },
  );
  seen.observe(section);

  section.addEventListener("pointermove", onMove, { passive: true });
  section.addEventListener("pointerleave", onLeave);
  section.addEventListener("pointerdown", onDown, { passive: true });

  return {
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("pointerdown", onDown);
    },
  };
}
