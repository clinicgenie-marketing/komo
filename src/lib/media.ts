/**
 * Responsive photographs (see docs/reports/KOMO_MEDIA_OPTIMISATION.md).
 *
 * `pnpm media` writes WebP derivatives of the site's photographs to
 * public/media/ and lists them in src/content/media.json, keyed by the
 * original path the content files already use. These helpers turn an
 * original path into `src` / `srcSet` / `sizes`, so components keep using
 * the same image slots. A path that is not in the manifest falls back to
 * the original file.
 */
import manifest from "@/content/media.json";

type Entry = {
  width: number;
  height: number;
  /** Dominant tone, for loading placeholders. */
  color: string;
  hash: string;
  /** [width, url] pairs, ascending. */
  webp: [number, string][];
};

const entries = manifest as unknown as Record<string, Entry>;

/** Content files may hold the path URL-encoded ("%20"); the manifest not. */
const lookup = (src: string): Entry | undefined => {
  if (entries[src]) return entries[src];
  try {
    return entries[decodeURI(src)];
  } catch {
    return undefined;
  }
};

/**
 * `sizes` for each placement: how wide the image is drawn, in CSS pixels.
 * Keep in step with the CSS that sizes each image.
 */
export const SIZES = {
  /** Hero frames: 16:9 box covering the stage (index.css .hero-scene). */
  hero: "(orientation: portrait) and (max-width: 1100px) 107vh, (max-aspect-ratio: 16/9) 178vh, 100vw",
  /** hero-3 is drawn enlarged 1.2x (.hero-photo-close). */
  heroClose:
    "(orientation: portrait) and (max-width: 1100px) 128vh, (max-aspect-ratio: 16/9) 213vh, 120vw",
  /** Full-bleed section photographs. */
  full: "100vw",
  /** Section 02 mirror: the right-hand column from 960px (index.css
      .treatment-mirror), at most about 600px wide. */
  mirror: "min(50vw, 600px)",
  /** Section 02 row thumbnails in the one-column menu (80 x 96). */
  thumb: "80px",
  /** Section 05 photograph: one column of the 1200px two-column layout. */
  column: "(max-width: 760px) 100vw, 640px",
} as const;

export function mediaEntry(src: string): Entry | undefined {
  return lookup(src);
}

/**
 * A failed image never shows a broken-image icon: a derivative that fails
 * is retried once as the original file; if that fails too, the image is
 * hidden and whatever lies behind it (its placeholder tone, the outlet's
 * field, the photograph beneath) shows instead.
 */
function fallbackTo(original: string) {
  return (event: { currentTarget: HTMLImageElement }) => {
    const img = event.currentTarget;
    if (!img.dataset.fallback && img.getAttribute("src") !== original) {
      img.dataset.fallback = "original";
      img.removeAttribute("srcset");
      img.src = original;
    } else {
      img.style.visibility = "hidden";
    }
  };
}

/** Props for an <img>: the original path in, responsive WebP out. */
export function responsive(src: string, sizes: string) {
  const entry = lookup(src);
  if (!entry) return { src, onError: fallbackTo(src) };
  return {
    // A mid-sized candidate as the plain src, for anything ignoring srcset.
    src: (entry.webp.find(([w]) => w >= 1024) ?? entry.webp.at(-1)!)[1],
    srcSet: entry.webp.map(([w, url]) => `${url} ${w}w`).join(", "),
    sizes,
    onError: fallbackTo(src),
  };
}

/**
 * One URL for a given drawn width (CSS px), allowing for the screen's pixel
 * density up to `maxDpr` (2 by default; 1 for blurred or decorative use):
 * for places that take a single URL, such as a video poster or a CSS
 * background.
 */
export function mediaUrl(src: string, cssWidth: number, maxDpr = 2) {
  const entry = lookup(src);
  if (!entry) return src;
  const need = cssWidth * Math.min(maxDpr, window.devicePixelRatio || 1);
  return (entry.webp.find(([w]) => w >= need) ?? entry.webp.at(-1)!)[1];
}

/** Placeholder tone while the photograph loads. */
export function mediaColor(src: string) {
  return lookup(src)?.color;
}
