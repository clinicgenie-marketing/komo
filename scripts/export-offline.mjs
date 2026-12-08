/**
 * Offline export: the homepage as ONE self-contained, interactive .html file
 * that opens by double-clicking (no server), for sharing with reviewers.
 *
 *   pnpm export:offline
 *   (= a build with preview content, e.g. the placeholder Google reviews,
 *      into dist-offline/, then this script)
 *   → exports/KOMO-homepage-interactive.html
 *
 * How it works:
 *  - The built script and stylesheet are inlined into the page; fonts in the
 *    stylesheet become data URIs (WOFF2 only).
 *  - Images are embedded as data URIs:
 *      · photographs with responsive versions (src/content/media.json): one
 *        version each (up to 1920px; 560px for small thumbnails);
 *      · other images the page uses (icons, line drawings, stand-in photos):
 *        found by name in the built script; large rasters are scaled down.
 *  - Many image paths are built while the page runs, so a small resolver
 *    script, run before the app, maps every /media and /images path to its
 *    embedded copy as it is set (img src/srcset, video posters, inline style
 *    url()s, Image() prefetches).
 *  - Left out to keep the file small: the background films and the
 *    waterfall sound (their places fall back to the still image / silence).
 *
 * Links to other pages (e.g. /first-visit/) do not work offline.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
// The build to export (default dist/; the export script builds its own,
// with preview content, into dist-offline/).
const dist = path.join(root, process.argv[2] ?? "dist");
const pub = path.join(root, "public");
const out = path.join(root, "exports", "KOMO-homepage-interactive.html");

const html = readFileSync(path.join(dist, "index.html"), "utf8");
const jsFile = html.match(/src="\/assets\/([^"]+\.js)"/)[1];
const cssFile = html.match(/href="\/assets\/([^"]+\.css)"/)[1];
let js = readFileSync(path.join(dist, "assets", jsFile), "utf8");
let css = readFileSync(path.join(dist, "assets", cssFile), "utf8");

const mime = (file) =>
  ({ ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
     ".svg": "image/svg+xml", ".woff2": "font/woff2", ".avif": "image/avif" })[path.extname(file).toLowerCase()];
const dataUri = (buffer, type) => `data:${type};base64,${buffer.toString("base64")}`;

// ---- The data table: each embedded file once; many paths may point to it.
const data = [];
const map = {};
const addData = (uri) => data.push(uri) - 1;

// 1. Photographs with responsive versions: one version per photograph.
const manifest = JSON.parse(readFileSync(path.join(root, "src/content/media.json"), "utf8"));
let photoBytes = 0;
for (const [src, entry] of Object.entries(manifest)) {
  const widths = entry.webp.map(([w]) => w);
  const small = Math.max(...widths) <= 1000 || src.includes("/concerns/");
  const limit = small ? 560 : 1920;
  const pick =
    [...entry.webp].reverse().find(([w]) => w <= limit) ?? entry.webp[0];
  const file = path.join(pub, pick[1]);
  const buffer = readFileSync(file);
  photoBytes += buffer.length;
  const index = addData(dataUri(buffer, "image/webp"));
  // Every version of this photograph, and the original path, resolve to it.
  for (const [, url] of entry.webp) map[url] = index;
  map[src] = index;
}

// 2. Other images the page uses, found by name in the built script and
//    stylesheet (paths are often assembled at run time from these names).
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
const haystack = js + css;
let otherBytes = 0;
for (const file of walk(path.join(pub, "images"))) {
  const rel = "/" + path.relative(pub, file).split(path.sep).join("/");
  if (map[rel] !== undefined) continue; // covered by its responsive version
  const type = mime(file);
  if (!type) continue;
  const base = path.basename(file);
  const stem = base.replace(/\.[^.]+$/, "");
  const named =
    haystack.includes(rel) || haystack.includes(base) || haystack.includes(encodeURI(base)) ||
    // assembled as `/images/placeholders/${name}.jpg` or `/images/icons/${name}`
    (stem.length > 5 && haystack.includes("`" + stem + "`")) ||
    (stem.length > 5 && haystack.includes(`"${stem}"`)) ||
    (rel.includes("/KOMO-Botanical-Vectors/") && haystack.includes(`KOMO-Botanical-Vectors`));
  if (!named) continue;
  let buffer = readFileSync(file);
  let outType = type;
  // Large photographs: scaled to at most 1600px wide, as WebP.
  if (type !== "image/svg+xml" && buffer.length > 350 * 1024) {
    buffer = await sharp(buffer).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
    outType = "image/webp";
  }
  otherBytes += buffer.length;
  map[rel] = addData(dataUri(buffer, outType));
}

// 3. Fonts in the stylesheet: WOFF2 as data URIs; the WOFF fallbacks dropped.
const fontCache = {};
css = css.replace(/url\(\/assets\/([^)]+\.woff2)\)/g, (_, file) => {
  fontCache[file] ??= dataUri(readFileSync(path.join(dist, "assets", file)), "font/woff2");
  return `url(${fontCache[file]})`;
});
css = css.replace(/,\s*url\(\/assets\/[^)]+\.woff\)\s*format\("woff"\)/g, "");
// Other url()s in the stylesheet that we embedded (line drawings, wordmark).
css = css.replace(/url\((["']?)(\/(?:images|media)\/[^)"']+)\1\)/g, (match, quote, p) => {
  const i = map[decodeURI(p)] ?? map[p];
  return i === undefined ? match : `url("${data[i]}")`;
});

// ---- The resolver, run before the app.
const resolver = `
(function () {
  var D = __DATA__, M = __MAP__;
  function look(u) {
    if (!u || typeof u !== "string" || u.indexOf("data:") === 0) return null;
    var p = u;
    try { p = decodeURI(new URL(u, "http://offline/").pathname); } catch (e) {}
    var i = M[p];
    return i === undefined ? null : D[i];
  }
  function one(v) { var f = look(v); return f || v; }
  function set(v) {
    if (typeof v !== "string") return v;
    var kept = [];
    v.split(",").forEach(function (part) {
      var bits = part.trim().split(/\\s+/), f = look(bits[0]);
      if (f) kept.push(f + (bits[1] ? " " + bits[1] : ""));
    });
    // Each photograph has one embedded version: keep just one candidate.
    return kept.length ? kept[kept.length - 1].split(" ")[0] + " 1x" : v;
  }
  function cssv(v) {
    if (typeof v !== "string" || v.indexOf("url(") < 0) return v;
    return v.replace(/url\\((['"]?)([^)'"]+)\\1\\)/g, function (m, q, p) {
      var f = look(p); return f ? 'url("' + f + '")' : m;
    });
  }
  var attr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    var n = String(name).toLowerCase();
    if (n === "src" || n === "poster" || n === "href" || n === "xlink:href") value = one(value);
    else if (n === "srcset" || n === "imagesrcset") value = set(value);
    else if (n === "style") value = cssv(value);
    return attr.call(this, name, value);
  };
  // The descriptor may live on a parent prototype (style properties sit on
  // CSSStyleProperties in recent Chrome, CSS2Properties in Firefox).
  function find(proto, prop) {
    for (var o = proto; o; o = Object.getPrototypeOf(o)) {
      var d = Object.getOwnPropertyDescriptor(o, prop);
      if (d) return { owner: o, d: d };
    }
    return null;
  }
  function wrap(proto, prop, fix) {
    var hit = proto && find(proto, prop);
    if (!hit || !hit.d.set) return;
    var d = hit.d;
    proto = hit.owner;
    Object.defineProperty(proto, prop, {
      configurable: true, enumerable: d.enumerable, get: d.get,
      set: function (v) { d.set.call(this, fix(v)); }
    });
  }
  wrap(HTMLImageElement.prototype, "src", one);
  wrap(HTMLImageElement.prototype, "srcset", set);
  wrap(HTMLSourceElement.prototype, "srcset", set);
  wrap(HTMLVideoElement.prototype, "poster", one);
  // Inline style url()s (line drawings, the blurred foliage): in Chrome
  // these are set straight onto each element's style object, which cannot
  // be intercepted, so a MutationObserver rewrites them. Its callback runs
  // before the next style calculation, so the missing file is never
  // requested.
  function fixStyle(el) {
    var v = el.getAttribute && el.getAttribute("style");
    if (!v || v.indexOf("url(") < 0) return;
    var nv = cssv(v);
    if (nv !== v) attr.call(el, "style", nv);
  }
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === "attributes") fixStyle(r.target);
      else r.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        fixStyle(n);
        n.querySelectorAll('[style*="url("]').forEach(fixStyle);
      });
    });
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"] });
  var sp = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function (n, v, p) { return sp.call(this, n, cssv(v), p); };
  // The concrete style object's own prototype (CSSStyleProperties, etc.).
  var styleProto = Object.getPrototypeOf(document.documentElement.style);
  ["backgroundImage", "background", "maskImage", "webkitMaskImage", "WebkitMaskImage", "mask", "webkitMask", "cssText"]
    .forEach(function (prop) { wrap(styleProto, prop, cssv); });
})();
`
  .replace("__DATA__", JSON.stringify(data))
  .replace("__MAP__", JSON.stringify(map));

// ---- Assemble. The page itself: no preloads or icons that point at files.
const safeJs = js.replace(/<\/script/gi, "<\\/script");
const page = html
  .replace(/<!-- media:preload -->[\s\S]*?<!-- \/media:preload -->\s*/, "")
  .replace(/\s*<link rel="(?:icon|apple-touch-icon)"[^>]*>/g, "")
  .replace(/\s*<!-- KOMO brandmark[\s\S]*?-->/, "")
  .replace(
    /<script type="module" crossorigin src="[^"]+"><\/script>\s*<link rel="stylesheet" crossorigin href="[^"]+">/,
    () =>
      `<style>${css}</style>\n    <script>${resolver}</script>\n    <script type="module">${safeJs}</script>`,
  );

mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, page);
const kb = (n) => `${Math.round(n / 1024)} KB`;
console.log(
  `Wrote ${path.relative(root, out)} (${(Buffer.byteLength(page) / 1048576).toFixed(1)} MB): ` +
    `${Object.keys(manifest).length} photographs (${kb(photoBytes)}), ` +
    `${data.length - Object.keys(manifest).length} other images (${kb(otherBytes)}), ` +
    `${Object.keys(fontCache).length} fonts.`,
);
