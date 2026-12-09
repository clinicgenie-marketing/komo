#!/usr/bin/env node
/**
 * KOMO media pipeline (see docs/reports/KOMO_MEDIA_OPTIMISATION.md).
 *
 *   pnpm media            generate missing/changed derivatives, update manifest
 *   pnpm media --force    regenerate everything
 *   pnpm media --report   size report only (no writes)
 *
 * For each source in scripts/media.config.mjs it writes WebP derivatives at
 * the profile's widths to public/media/<slug>-<width>.<hash>.webp, where the
 * hash covers the source bytes and the encoding settings, so a changed photo
 * or setting always gets a new URL (safe for long-lived caching). Unchanged
 * sources are skipped. Derivatives no longer referenced are removed.
 * Originals are only read, never modified.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { profiles, sources } from "./media.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outDir = path.join(publicDir, "media");
const manifestPath = path.join(root, "src/content/media.json");
const indexPath = path.join(root, "index.html");

const args = new Set(process.argv.slice(2));
const force = args.has("--force");
const reportOnly = args.has("--report");

const kb = (bytes) => `${Math.round(bytes / 1024).toLocaleString("en-GB")} KB`;
const slug = (src) =>
  path
    .basename(src, path.extname(src))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
const manifest = {};
const report = [];
const byContent = new Map();

mkdirSync(outDir, { recursive: true });

for (const entry of sources) {
  const profile = profiles[entry.profile];
  if (!profile) throw new Error(`Unknown profile "${entry.profile}" for ${entry.src}`);
  const file = path.join(publicDir, decodeURI(entry.src));
  if (!existsSync(file)) throw new Error(`Missing source: ${entry.src}`);

  const bytes = readFileSync(file);
  const contentHash = createHash("sha1").update(bytes).digest("hex");
  const hash = createHash("sha1")
    .update(contentHash)
    .update(JSON.stringify(profile))
    .digest("hex")
    .slice(0, 8);

  // Duplicate detection: the same image registered twice under two names.
  if (byContent.has(contentHash)) {
    console.warn(`! duplicate content: ${entry.src} = ${byContent.get(contentHash)}`);
  }
  byContent.set(contentHash, entry.src);

  const image = sharp(bytes, { failOn: "none" });
  const meta = await image.metadata();
  const widths = [...new Set([...profile.widths.filter((w) => w < meta.width), Math.min(meta.width, Math.max(...profile.widths))])].sort(
    (a, b) => a - b,
  );
  const name = slug(entry.src);
  const urls = widths.map((w) => [w, `/media/${name}-${w}.${hash}.webp`]);

  const prior = previous[entry.src];
  const unchanged =
    !force && prior?.hash === hash && urls.every(([, url]) => existsSync(path.join(publicDir, url)));

  if (!unchanged && !reportOnly) {
    for (const [w, url] of urls) {
      await sharp(bytes, { failOn: "none" })
        // Keep the photographs' colour: convert to sRGB with the source's
        // profile honoured, and keep an sRGB tag on the output.
        .toColourspace("srgb")
        .withIccProfile("srgb")
        .resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" })
        .webp(profile.webp)
        .toFile(path.join(publicDir, url));
    }
  }

  // A soft placeholder colour (the image's dominant tone) for loading states.
  const { dominant } = await sharp(bytes).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;

  manifest[entry.src] = {
    width: meta.width,
    height: meta.height,
    color,
    hash,
    webp: urls,
    ...(entry.preload ? { preload: entry.preload } : {}),
  };

  const sizes = urls.map(([w, url]) => {
    const p = path.join(publicDir, url);
    return [w, existsSync(p) ? statSync(p).size : 0];
  });
  report.push({ src: entry.src, original: bytes.length, sizes, skipped: unchanged });
}

if (!reportOnly) {
  // Remove derivatives that no source refers to any more.
  const keep = new Set(Object.values(manifest).flatMap((m) => m.webp.map(([, url]) => path.basename(url))));
  for (const f of readdirSync(outDir)) {
    if (f.endsWith(".webp") && !keep.has(f)) {
      unlinkSync(path.join(outDir, f));
      console.log(`- removed stale ${f}`);
    }
  }
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  // First-screen preload, written between markers in index.html.
  const preloads = Object.values(manifest)
    .filter((m) => m.preload)
    .map(
      (m) =>
        `    <link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${m.webp
          .map(([w, url]) => `${url} ${w}w`)
          .join(", ")}" imagesizes="${m.preload.sizes}" />`,
    );
  // The homepage in both languages (the Chinese one: zh/index.html).
  for (const page of [indexPath, path.join(root, "zh/index.html")]) {
    if (!existsSync(page)) continue;
    const html = readFileSync(page, "utf8");
    const start = "<!-- media:preload -->";
    const end = "<!-- /media:preload -->";
    if (html.includes(start) && html.includes(end)) {
      const next = html.replace(
        new RegExp(`${start}[\\s\\S]*?${end}`),
        `${start}\n${preloads.join("\n")}\n    ${end}`,
      );
      if (next !== html) writeFileSync(page, next);
    } else if (preloads.length) {
      console.warn(`! ${path.relative(root, page)} has no <!-- media:preload --> markers; preload not written`);
    }
  }
}

// Size report.
let before = 0;
let after = 0;
console.log("\nsource".padEnd(52) + "original".padStart(12) + "  derivatives (width: size)");
for (const r of report) {
  before += r.original;
  const largest = r.sizes.at(-1)?.[1] ?? 0;
  after += largest;
  console.log(
    `${r.skipped ? "=" : "+"} ${r.src}`.padEnd(52) +
      kb(r.original).padStart(12) +
      "  " +
      r.sizes.map(([w, s]) => `${w}: ${kb(s)}`).join(", "),
  );
}
console.log(
  `\nOriginals ${kb(before)} → largest derivatives ${kb(after)} (${Math.round((1 - after / before) * 100)}% smaller at full size)`,
);
