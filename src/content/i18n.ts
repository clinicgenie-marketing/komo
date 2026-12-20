/**
 * LANGUAGES: English (the site's own copy) and Simplified Chinese, served
 * at the same paths under /zh/ (/contact/ → /zh/contact/). Which Chinese
 * pages exist is src/content/launch.ts (ZH_PAGE_KEYS).
 *
 * The language is read once, from the address. Every content file keeps
 * its English as written and ends by handing its exports to `localise`.
 * On a Chinese page that swaps each English phrase for its Chinese one,
 * from the phrase book in src/content/zh/phrases.ts (English → Chinese),
 * which only Chinese pages download. Components are unchanged: they read
 * the same exports either way. A phrase the book lacks stays English.
 *
 * Translation rules and the shared glossary: src/content/zh/GLOSSARY.md.
 */
export type Lang = "en" | "zh-Hans";

export const ZH_PREFIX = "/zh";

/** True for a path on the Chinese site ("/zh/", "/zh/contact/"). */
export const isZhPath = (path: string) => path === ZH_PREFIX || path.startsWith(`${ZH_PREFIX}/`);

export const LANG: Lang =
  typeof window !== "undefined" && isZhPath(window.location.pathname) ? "zh-Hans" : "en";

export const isZh = LANG === "zh-Hans";

/** The English path of any page ("/zh/contact/" → "/contact/"). */
export const enPath = (path: string) => (isZhPath(path) ? path.slice(ZH_PREFIX.length) || "/" : path);

/** The Chinese path of any page ("/contact/" → "/zh/contact/"). */
export const zhPath = (path: string) => (isZhPath(path) ? path : `${ZH_PREFIX}${path}`);

/** English phrase → Chinese phrase; empty on English pages. */
const phrases: Record<string, string> = isZh
  ? (await import("@/content/zh/phrases")).default
  : {};

/** One phrase in the page's language. */
export const tr = (english: string) => phrases[english] ?? english;

type Tree = Record<string, unknown> | unknown[];

const isTree = (value: unknown): value is Tree =>
  typeof value === "object" && value !== null && !(value instanceof RegExp);

/**
 * Puts a content file's exports into the page's language, in place: every
 * string inside them (objects and arrays followed all the way down) that
 * the phrase book knows becomes its Chinese. Does nothing on English pages.
 */
export function localise(exports: Record<string, unknown>) {
  if (!isZh) return;
  const seen = new WeakSet<object>();
  const walk = (node: Tree) => {
    if (seen.has(node)) return;
    seen.add(node);
    for (const key of Object.keys(node)) {
      const value = (node as Record<string, unknown>)[key];
      if (typeof value === "string") {
        const chinese = phrases[value];
        if (chinese !== undefined) (node as Record<string, unknown>)[key] = chinese;
        // In development, phrases the book lacks are kept for checking a
        // newly translated page (window.__zhMissing).
        else if (import.meta.env.DEV && /[A-Za-z]{3}/.test(value) && !/^[/#.]|^https?:|\.(webp|png|jpe?g|mp4|svg)$/.test(value))
          ((window as unknown as { __zhMissing?: Set<string> }).__zhMissing ??= new Set()).add(value);
      } else if (isTree(value)) walk(value);
    }
  };
  walk(exports);
}

/**
 * Writes a Chinese twin over English, in place, on Chinese pages only:
 * objects by key, arrays by index, a string replacing a string. Used for
 * the interface words (src/content/ui.ts); content files use `localise`.
 */
export function translate(english: Record<string, unknown>, chinese: Record<string, unknown>) {
  if (!isZh) return;
  const walk = (target: Tree, source: Tree, where: string) => {
    for (const [key, value] of Object.entries(source)) {
      if (value === null || value === undefined) continue;
      const here = `${where}.${key}`;
      const current = (target as Record<string, unknown>)[key];
      if (current === undefined) {
        if (import.meta.env.DEV) console.warn(`[zh] no English for ${here}`);
        continue;
      }
      if (isTree(value) && isTree(current)) walk(current, value, here);
      else if (typeof value === "string" && typeof current === "string")
        (target as Record<string, unknown>)[key] = value;
      else if (import.meta.env.DEV) console.warn(`[zh] shape differs at ${here}`);
    }
  };
  walk(english, chinese, "zh");
}
