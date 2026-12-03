# KOMO website performance report

**Date:** 2 December 2026 · **Branch:** `preview/homepage-updates` (uncommitted, not deployed) · **Scope:** homepage (the site's only route)

All figures below were measured in this session on local production builds (`vite build` + `vite preview`) of the code before and after the changes, unless stated otherwise. Lighthouse 13.6 (Chrome, simulated throttling). Playwright 1.66 (Chromium, WebKit, Firefox). Lab results are not field (CrUX) data.

## 1. Headline results

| Measure | Before | After |
|---|---:|---:|
| First-screen download (Playwright, 1440×900) | **23.2 MB**, 19 requests | **0.69 MB**, 16 requests (includes hero-2/3 prepared after idle) |
| First-screen download (Playwright, 390×844) | **23.2 MB**, 19 requests | **0.41 MB**, 15 requests |
| Full page scrolled (desktop / mobile) | 29.0 MB / 29.4 MB | 7.4 MB / 6.7 MB (of which films ≈ 5.1–6.2 MB, see §8) |
| Lighthouse mobile: score | 42 · 72 (two runs) | **88 · 88** |
| Lighthouse mobile: LCP | 68.4 s · 68.4 s | **3.7 s · 3.7 s** |
| Lighthouse mobile: TBT | 1,210 ms · 60 ms | 80 ms · 30 ms |
| Lighthouse mobile: FCP / Speed Index | 3.5 s / 4.4 s · 2.4 s / 2.9 s | 1.9 s / 2.1–2.2 s |
| Lighthouse mobile: CLS | 0 | 0 |
| Lighthouse mobile: total weight | 23,237 KiB | 603 KiB |
| Lighthouse desktop: score | 75 · 75 | **99 · 100** |
| Lighthouse desktop: LCP | 11.0 s · 11.0 s | **0.9 s · 0.8 s** |
| Lighthouse desktop: TBT / CLS | 10 ms, 0 ms / 0.012 | 0 ms / 0.012 |
| Throttled mobile LCP (Playwright: 1.6 Mbps, 150 ms RTT, 4× CPU, 390×844) | 9.5 s (hero not finished within the window) | **2.0 s** |
| JS bundle | 552.6 KB (186.0 KB gzip) | 480.7 KB (164.3 KB gzip) |
| CSS bundle | 116.5 KB (23.9 KB gzip) + Google Fonts CSS (third-party, render-blocking) | 118.5 KB (24.1 KB gzip), fonts self-hosted |

## 2. Issues found in the initial audit

1. **Every photograph was served as its full-size original, to every device.** PNGs of 2–5.6 MB each (the three hero frames alone were 13.6 MB) with no responsive variants: phones downloaded exactly what desktops did.
2. **The whole hero sequence downloaded up front.** Hero-1, hero-2, hero-3 and hero-3's film (`preload="auto"`, 4.6 MB) all loaded on the first screen, competing with the image that is actually visible.
3. **Far-below-the-fold images loaded eagerly.** The Orchard storefront (2.5 MB, deliberately not lazy) and the full-bleed Section 03 treatment photograph (2.1 MB) loaded with the first screen.
4. **A 5.6 MB PNG behind a 340 px blurred decoration.** The products section's "foliage" sprig used the full hero-1 original as a CSS background.
5. **Content paths URL-encoded (`%20`) versus plain paths:** a latent mismatch that would defeat any lookup-based optimisation (found and handled).
6. **Render-blocking third-party font CSS chained behind the app CSS.** Google Fonts loaded through a CSS `@import`, so page → CSS → Google CSS → fonts ran in sequence (about 780 ms of render-blocking on Lighthouse mobile).
7. **Two animation libraries shipped in full.** GSAP drives every scroll scene; Motion (full `motion.*` build, including drag and layout code that is never used) drives only the header and Section 05.
8. **Decorative films decoded while invisible.** Section 02's wall film played whenever its element intersected the viewport, which includes the stretch where the stage is held hidden under the hero's steam, at the same time as hero-3's film. Neither film paused in a hidden tab.
9. **An endless decorative tween kept the animation ticker running.** The scroll cue's bounce (`repeat: -1`) ran for the whole visit after the cue had faded.
10. **No cache policy for static media.** No `vercel.json`; nothing marked immutable.
11. **Broken-image fallback missing.** A failed request for a photograph with alt text would show the browser's broken-image icon.

Checked and found healthy: the WebGL steam draws only while vapour is on screen; the header's tone sampler caches a 64 px sample per image (and already handles `srcset`); scroll listeners are passive and cleaned up; CLS was already near zero; heap stays about 10 MB.

## 3. Root causes of the freezing and slow loading

- **Payload, not code.** About 23 MB had to arrive before the first screen was complete. On a phone connection that is over a minute (Lighthouse mobile LCP 68 s); meanwhile the network was saturated, so every later request (fonts, the next images) queued behind it, which is what made sections and transitions feel delayed.
- **Decode and memory pressure from oversized images.** Each 2560–2752 px PNG had to be decoded to full size even where it was drawn at 400 px; several of these at once, plus two 1080p films decoding together, is what stalls weaker devices (main-thread long tasks up to 350 ms at 4× CPU in the baseline).
- **Main-thread JS** was a smaller factor (TBT 60–1,210 ms on mobile depending on the run; now 30–80 ms).

## 4. Changes implemented

### Media pipeline (reusable, see `KOMO_MEDIA_OPTIMISATION.md`)
- `scripts/optimize-media.mjs` + `scripts/media.config.mjs`, run with `pnpm media` (`sharp` dev dependency). Batch WebP generation at each placement's widths, per-profile quality, content-hashed names, skip-unchanged, stale clean-up, duplicate detection, size report, first-screen preload written into `index.html`. Originals untouched.
- `src/lib/media.ts`: `responsive()`, `mediaUrl()`, `mediaColor()` and placement `SIZES`; manifest `src/content/media.json`.

### Loading order
- Hero-1: responsive WebP, `fetchpriority="high"`, preloaded with `imagesrcset`/`imagesizes`.
- Hero-2, hero-3 still and the film's poster: deferred until the page is idle after load, or the first scroll/touch/key, whichever is first. Hero-1 shows through meanwhile (no blank frame).
- Hero-3 film: `preload="none"`; buffering starts once hero-2 is on screen (timeline 100 of 245); a fast scroller gets it from `play()` with the poster still showing. Data Saver / 2G / 3G keep the still (connection-based, not screen-size-based).
- Sections 02–06: responsive, `loading="lazy"`, `decoding="async"`; placeholder tones on the outlet and Section 05 photographs.
- Treatment zoom (Section 02 → 03): the full-screen size is prefetched on hover/focus/touch; the zoom overlay shows the already-loaded box size beneath until it arrives.
- Foliage sprig: a 1024 px derivative (it is drawn at most 1020 px wide, blurred).
- Image failures: retry once with the original, then hide (no broken-image icons).

### Playback and animation
- Section 02's film plays only when on screen **and** revealed **and** the tab is visible; buffers one screen ahead; `preload="none"`, WebP poster.
- Hero-3's film pauses in a hidden tab and resumes on return.
- The scroll cue's endless bounce pauses once the cue has faded (resumes if the visitor returns to the top), so the animation ticker can idle.
- Motion switched to `LazyMotion` + `domAnimation` with `m.*` components (same animations; no drag/layout code).

### Fonts, CSS, caching
- DM Sans and Manrope self-hosted (`@fontsource/*`, Latin subset, WOFF2, same weights 300–600 / 200–600), imported in `src/main.tsx`; the Google Fonts `@import` removed.
- `vercel.json`: `/assets/*` and `/media/*` cached one year, immutable (content-hashed); `/videos/*` 7 days and `/images/*` 1 day with background revalidation (not hashed, so replacements still update). Vercel already serves Brotli and range requests.

## 5. Files modified

| File | Change |
|---|---|
| `scripts/optimize-media.mjs`, `scripts/media.config.mjs` | New: media pipeline and its configuration |
| `src/lib/media.ts`, `src/content/media.json` | New: responsive image helpers and generated manifest |
| `public/media/` | New: 47 WebP derivatives (3.3 MB) |
| `src/sections/Hero.tsx` | Responsive hero frames, deferred hero-2/3, deferred film, light-media still, cue bounce pause, film visibility pause |
| `src/sections/Concerns.tsx` | Responsive arches, full-size prefetch, wall film visibility/reveal-aware playback and buffering, WebP poster |
| `src/sections/SessionsAndRange.tsx` | Responsive and lazy stage/range photographs, foliage derivative |
| `src/sections/Outlets.tsx`, `src/sections/FirstVisitJourney.tsx` | Responsive, lazy, placeholder tone |
| `src/lib/reflection.ts` | Responsive zoom overlay with already-loaded fallback beneath |
| `src/App.tsx` | `LazyMotion` (header), `m.*` components |
| `src/main.tsx`, `src/index.css`, `index.html` | Self-hosted fonts; hero preload markers |
| `vercel.json` | New: cache headers |
| `package.json`, `pnpm-lock.yaml` | `sharp` (dev), `@fontsource/dm-sans`, `@fontsource/manrope`; `pnpm media` script |
| `KOMO_MEDIA_OPTIMISATION.md`, `KOMO_PERFORMANCE_REPORT.md` | New: guide and this report |

The same session also replaced the products photograph (`KOMO-series-expand.png`, separate request); its pipeline entry and recalibrated layout are part of these figures.

## 6. Asset sizes (originals untouched)

| Source | Original | Derivatives (width: size) |
|---|---:|---|
| `placeholders/hero-1.png` (2752×1536) | 5,595 KB | 768: 32 · 1024: 46 · 1440: 75 · 1920: 112 · 2560: 169 KB |
| `placeholders/hero-2.png` | 4,117 KB | 768: 36 · 1024: 55 · 1440: 88 · 1920: 135 · 2560: 206 KB |
| `placeholders/hero-3.png` | 3,874 KB | 768: 35 · 1024: 51 · 1440: 81 · 1920: 120 · 2560: 179 KB |
| `KOMO-landmark.png` (Orchard) | 2,528 KB | 480: 26 · 768: 62 · 1024: 109 · 1440: 195 · 1536: 222 KB |
| `KOMO-series-expand.png` (products) | 2,135 KB | 768: 19 · 1024: 30 · 1440: 53 · 1920: 86 · 2560: 133 KB |
| `Treatment Scalp Care.png` | 2,107 KB | 480: 28 · 768: 63 · 1024: 96 · 1122: 113 KB |
| `Luxury KOMO Spa Consultation.png` | 2,074 KB | 480: 19 · 768: 34 · 1024: 52 · 1440: 86 KB |
| `Luxury KOMO Head Massage.png` | 1,995 KB | 480: 15 · 768: 28 · 1024: 41 · 1440: 67 · 1536: 74 KB |
| `videos/treatments-wall.jpg` (poster) | 108 KB | 480: 5 · … · 1920: 27 KB |
| `placeholders/session-advanced.jpg` | 82 KB | 480: 11 · … · 1400: 52 KB |
| **Total** | **24,615 KB** | **1,261 KB at the largest size each (−95%)**; a phone typically receives the 768–1024 px sizes |

Quality was checked on 1:1 crops of the largest derivative against the original in the most demanding areas (hero-1 hair strands and water droplets; product label text). The first settings (WebP 80/84) visibly softened hair, so the final profiles use 88 for hero and product photography and 82 elsewhere; at these settings the crops are practically indistinguishable.

## 7. Scroll, animation and stress testing (Chromium, production build)

| Test | Result |
|---|---|
| Rapid scroll to the end and back to the top | Pass: end reached; hero restored to its opening state |
| Scrolling before media has loaded (400 kbps, 300 ms RTT) | Pass: end reached; no scroll held by loading |
| Failed hero-2, Orchard and film requests | Pass: scrolling unaffected; derivatives fall back to originals; with everything blocked, images hide (no icons) |
| Tab hidden and shown during hero-3 | Pass: film paused while hidden, resumed after |
| Resizing/rotating mid-sequence (1440×900 → 844×390 → 390×844 → 1280×720 → 1440×900) | Pass: no overflow, end reachable |
| Three full scroll passes, heap after GC | 9.5 / 9.5 / 9.5 MB (stable); both films paused back at the top |
| Treatment zoom ×3 and back, hotspot panels ×10 | Pass: no leftover overlays, all panels opened, page stays scrollable |
| Frame timing during a full scroll (unthrottled) | p50 17 ms, p95 33 ms (unchanged from baseline) |
| Scroll holds | The hero's hold releases after the concern cards have been read; the treatments hold releases on choosing a box or "Skip to products" (both work by pointer, touch and keyboard). Neither depends on any media finishing. Large jumps (in-page links) skip both. |

## 8. Responsive and cross-browser testing

- **Overflow and console errors, production build, 11 scroll positions each:** Chromium at 375×812, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080, 2560×1440; WebKit at 390×844, 768×1024, 1440×900; Firefox at 390×844, 1280×800, 1920×1080. **No horizontal overflow and no console errors at any of them.**
- **Not tested:** Edge (same engine as Chromium, not run separately); real iOS Safari and Android Chrome devices (Playwright WebKit and Chromium mobile emulation only; real-device behaviour, thermal throttling and memory limits are unverified).

## 9. Visual regression (baseline vs optimised, same scroll positions)

Pixel comparison of the first screen, Section 05, Section 06 and the footer at 1440×900, 390×844 and 1920×1080 (pixels differing by more than 24/255):

| View | 1440×900 | 390×844 | 1920×1080 |
|---|---:|---:|---:|
| Hero | 0.04% | 0.13% | 0.55% |
| Your first visit | 0.56% | 0.13% | 0.04% |
| Visit KOMO | 0.40% | 1.67% | 0.02% |
| Footer | 0.12% | 6.91% | 0.01% |

Inspected: the differences are WebP re-encoding of fine texture (hair, the storefront's edges), sub-pixel glyph hinting of the self-hosted Manrope (same typeface and weights), and, for the 390 px footer, the footer's scroll-linked parallax caught at a slightly different moment (both page heights identical). No position, crop, colour, spacing or section-height changes.

## 10. Outstanding issues and limitations

1. **Mobile LCP 3.7 s in Lighthouse (target 2.5 s).** Almost all of it is element render delay: the site is rendered on the client, so the hero `<img>` cannot paint until the 164 KB (gzip) bundle has downloaded and run, however early the image itself arrives. (Observed throttled LCP in Playwright is 2.0 s.) The next step that would close this is rendering the hero's first frame in the static HTML (or prerendering the page), which is a structural change, so it is proposed rather than done.
2. **Films not re-encoded.** ffmpeg is not installed and its installation was not permitted in this session; macOS `avconvert` offers no bitrate control (its 1080p output was the same 4.6 MB). Loading and playback are optimised, but hero-3 (4.6 MB, ≈ 6.2 Mbps) and the wall film (1.6 MB) are still the supplied files. Commands for the re-encode are in `KOMO_MEDIA_OPTIMISATION.md` §6.
3. **Two lockfiles.** The project has both `pnpm-lock.yaml` (updated) and an older `package-lock.json`. Vercel should be set to pnpm, or `package-lock.json` removed, so deployments install the new dependencies consistently. Left for your decision.
4. **Caching headers not yet live.** `vercel.json` takes effect on the next deployment (not deployed, as instructed).
5. **Real-device, Edge and field (CrUX) verification not performed** (see §8).
6. **Unused originals in `public/images/`** (stock and earlier assets, roughly 50 MB in the repository but never requested by the page). Not deleted; deletion needs your approval.

## 11. Optimising future KOMO assets

See `KOMO_MEDIA_OPTIMISATION.md`. In short: add the original to `public/images/`, register it in `scripts/media.config.mjs` with a profile, run `pnpm media`, use `responsive(src, SIZES.…)` in the component (lazy unless it is the first screen), check a 1:1 crop, and commit the original with `public/media/` and `src/content/media.json`.
