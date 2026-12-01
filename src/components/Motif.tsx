/**
 * A KOMO botanical motif (public/images/KOMO-Botanical-Vectors), drawn in
 * the current text colour: the SVG is a mask over `currentColor`, so a
 * placement sets `color` (and `opacity`) and nothing else.
 *
 * Each SVG is a 512 × 512 canvas with the drawing somewhere inside it. The
 * mask is cropped to the drawing's bounds (measured from the rendered
 * artwork, plus a few units for the line width), so the element is exactly
 * the drawing's shape and centres and aligns by it. Size a motif by its
 * width (or height); the aspect ratio follows.
 */
import type { CSSProperties } from "react";

/** [left, top, width, height] of each drawing within its 512 canvas. */
const BOUNDS = {
  bloom: [105, 28, 168, 454],
  branch: [50, 260, 420, 150],
  corner: [66, 86, 373, 398],
  leaves: [228, 40, 203, 434],
  sprig: [214, 28, 197, 454],
  twins: [116, 30, 236, 436],
} as const;

export type MotifName = keyof typeof BOUNDS;

const CANVAS = 512;

export function Motif({
  name,
  className = "",
  flip = false,
}: {
  name: MotifName;
  className?: string;
  /** Mirror left to right. */
  flip?: boolean;
}) {
  const [left, top, width, height] = BOUNDS[name];
  const url = `url("/images/KOMO-Botanical-Vectors/${name}.svg")`;
  // Scale the canvas so the drawing fills the element, then slide it so the
  // drawing's corner meets the element's corner (as background-position %).
  const size = `${(CANVAS / width) * 100}% auto`;
  const position = `${(left / (CANVAS - width)) * 100}% ${(top / (CANVAS - height)) * 100}%`;
  const style: CSSProperties = {
    aspectRatio: `${width} / ${height}`,
    maskImage: url,
    maskSize: size,
    maskPosition: position,
    WebkitMaskImage: url,
    WebkitMaskSize: size,
    WebkitMaskPosition: position,
    transform: flip ? "scaleX(-1)" : undefined,
  };
  return <span className={`motif ${className}`.trim()} style={style} aria-hidden="true" />;
}
