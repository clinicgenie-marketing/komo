# KOMO media optimisation guide

How photographs and films reach the KOMO website, and what to do when you add or replace one. Measurements and the history of these changes are in `KOMO_PERFORMANCE_REPORT.md`.

## 1. The short version

1. Put the original, full-quality file in `public/images/` (or `public/videos/`). Never compress or crop the original; keep it as the master.
2. Point the content file at it as usual (`src/content/images.ts`, `treatments.ts`, `productRange.ts`, …).
3. If it is a photograph shown on the homepage, add it to `scripts/media.config.mjs` with the right profile (see §3).
4. Run `pnpm media`.
5. Commit the original, `public/media/*` and `src/content/media.json` together.

Components never reference `public/media/` directly. They pass the original path to `responsive()` / `mediaUrl()` from `src/lib/media.ts`, which looks it up in `src/content/media.json`. A path that is not in the manifest still works: it falls back to the original file, just without the size savings.

## 2. What `pnpm media` does

`scripts/optimize-media.mjs` (uses `sharp`, a dev dependency):

- Reads each source listed in `scripts/media.config.mjs`. **Originals are only read, never modified.**
- Writes WebP derivatives at the profile's widths to `public/media/<name>-<width>.<hash>.webp`. Widths larger than the original are skipped; the original width is the top candidate.
- The `<hash>` covers the source bytes **and** the encoding settings, so a changed photograph or a changed setting always produces a new URL. That is what makes `/media/*` safe to cache for a year (`vercel.json`).
- Skips sources whose hash is unchanged and whose files exist (fast re-runs). `pnpm media --force` regenerates everything.
- Removes derivatives no source refers to any more.
- Warns about duplicate sources (the same image registered twice under different names).
- Records each image's size and a dominant colour (used as a loading placeholder) in `src/content/media.json`.
- Writes the first-screen preload (`<link rel="preload" imagesrcset=…>`) for any source with `preload` between the `<!-- media:preload -->` markers in `index.html`. Only the opening hero frame should have it.
- Prints a size report. `pnpm media --report` prints it without writing anything.

## 3. Quality profiles

Compression is tuned per kind of photograph (WebP, `effort: 6`, sharp-YUV chroma), not one setting for everything:

| Profile | Use | WebP quality | Widths (px) |
|---|---|---:|---|
| `hero` | Full-bleed hero frames: skin, hair strands, water and foam | 88 | 768, 1024, 1440, 1920, 2560 |
| `product` | Product photography: labels must stay readable | 88 | 768, 1024, 1440, 1920, 2560 |
| `scene` | Full-bleed section photographs (treatments, outlets, film posters) | 82 | 480, 768, 1024, 1440, 1920 |
| `card` | Photographs shown at column/card size | 82 | 480, 768, 1024, 1440 |

These settings were chosen by comparing 1:1 crops of the original and the derivative in the most demanding areas (hair strands and water droplets in hero-1; small label text in the product range). At lower settings (80/78) the hair visibly softened, so the higher values are deliberate. If a new photograph shows banding in soft gradients or softness in fine detail, raise its profile's quality (or give it its own profile) rather than lowering everything.

Indicative budgets (targets, not limits): desktop hero 250–500 KB, mobile hero 120–250 KB, section photography 100–250 KB, cards 60–150 KB. The current hero frames are 169–206 KB at 2560 px and 32–55 KB at phone sizes.

## 4. Choosing widths and `sizes`

The browser picks a width from `srcset` using the `sizes` the component passes. The shared values are in `SIZES` in `src/lib/media.ts`. Keep them in step with the CSS that sizes each image:

- `hero`: the 16:9 scene covering the stage, i.e. `100vw`, or `178vh` when the window is narrower than 16:9, or `107vh` on portrait phones (the scene is 60svh tall there).
- `heroClose`: hero-3, drawn enlarged 1.2×.
- `full`: full-bleed photographs (`100vw`).
- `arch`: Section 02's arches.
- `column`: Section 05's photograph.

For a new placement, add a `SIZES` entry describing how wide the image is drawn, rather than guessing a fixed width. `mediaUrl(src, cssWidth, maxDpr)` returns one URL for places that take a single URL (video posters, CSS backgrounds). Use `maxDpr = 1` for blurred or decorative use.

## 5. Loading rules (keep these when building new sections)

- **First screen only** is eager: hero-1 has `fetchpriority="high"` and is preloaded from `index.html`. Nothing else should be.
- **Hero-2, hero-3 and the film's poster** wait until the page has loaded and the browser is idle, or the visitor's first scroll or touch (`useAfterFirstScreen` in `Hero.tsx`). Until then hero-1 beneath shows through, so there is never a blank frame.
- **Everything below the hero** uses `loading="lazy"` and `decoding="async"`. The browser starts fetching well before the image reaches the screen.
- **The full-screen treatment photograph** is prefetched when a box is hovered, focused or touched, so the zoom into Section 03 lands on a loaded picture. The zoom overlay also shows the box's own (already loaded) size beneath until the full size arrives.
- **Placeholders**: lazy photographs can take `style={{ backgroundColor: mediaColor(src) }}` (their dominant tone), so a slow load never flashes white.
- **Failures**: `responsive()` adds an `onError` that retries once with the original file, then hides the image (no broken-image icons).
- **Reserve space**: keep images inside boxes whose size comes from CSS (`aspect-ratio`, absolute frames) or give `width`/`height`, so nothing shifts as they load.

## 6. Films

Current films: `public/videos/hero-3.mp4` (hero-3's loop) and `public/videos/treatments-wall.mp4` (Section 02's backdrop). Both are 1920×1080, 6 s, H.264, no audio track. The waterfall ambience (`src/lib/Mountain Audio - Garden Waterfall.mp3`) is the only intended audio, loaded only when the visitor turns the sound on.

Playback rules already in place:

- `preload="none"`. The hero film starts buffering once hero-2 is on screen; the wall film one screen before it is reached.
- Each plays only while it can actually be seen (on screen, revealed, tab visible) and pauses otherwise, including in a hidden tab.
- The poster (an optimised WebP still) shows until the film plays, and stays if the film fails or is slow.
- With Data Saver or a 2G/3G connection, hero-3 stays a still (as with reduced motion). This is decided by the connection, never by screen size.

**Re-encoding (pending; needs ffmpeg).** The films are still the supplied files (hero-3 4.6 MB, about 6.2 Mbps). When ffmpeg is available (`brew install ffmpeg`), generate web versions **alongside** the originals:

```sh
# Desktop: 1080p, silent, progressive start
ffmpeg -i public/videos/hero-3.mp4 -an -c:v libx264 -preset slow -crf 23 \
  -pix_fmt yuv420p -movflags +faststart public/videos/hero-3-1080.mp4
# Phones and small windows: 720p
ffmpeg -i public/videos/hero-3.mp4 -an -c:v libx264 -preset slow -crf 24 \
  -vf "scale=1280:-2" -pix_fmt yuv420p -movflags +faststart public/videos/hero-3-720.mp4
```

Repeat for `treatments-wall.mp4`. Check the results frame by frame against the original (water and foam detail first), then point `images.hero.third.video` / `TREATMENTS_VIDEO` at them. A small-screen source can be offered with `<source media="(max-width: 1100px)" …>` inside the `<video>`. Keep the originals.

## 7. Fonts, illustrations and icons

- **Typefaces** (DM Sans, Manrope) are self-hosted from `@fontsource/*` (Latin subset, WOFF2), imported in `src/main.tsx`. Add a weight there only if the design adds one.
- **Botanical illustrations, the wordmark and icons stay SVG** (`public/images/KOMO-Botanical-Vectors/`, `komo-wordmark.svg`, `icons/`). Never convert them to raster images.

## 8. Caching (Vercel)

`vercel.json` sets:

| Path | Cache | Why |
|---|---|---|
| `/assets/*` | 1 year, immutable | Vite build output, content-hashed |
| `/media/*` | 1 year, immutable | Pipeline output, content-hashed |
| `/videos/*` | 7 days, revalidate in the background | Not hashed: a replaced film still updates |
| `/images/*` | 1 day, revalidate in the background | Originals, not hashed |

Because originals in `/images/` and `/videos/` are not hashed, **replace a file under a new name** if it must update everywhere immediately.

## 9. Checklist for a new or replaced photograph

- [ ] Original in `public/images/`, full quality, sRGB.
- [ ] Content file points at it.
- [ ] Added to `scripts/media.config.mjs` with the right profile.
- [ ] `pnpm media` run; size report looks sensible (no derivative larger than its budget without a reason).
- [ ] 1:1 crop of the largest derivative checked against the original in its most detailed area.
- [ ] Component uses `responsive(src, SIZES.…)` (or `mediaUrl`), `loading="lazy"` unless it is the first screen.
- [ ] Original, `public/media/*` and `src/content/media.json` committed together.
