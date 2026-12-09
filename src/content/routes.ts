/**
 * Which destinations exist in this build.
 *
 * The list of pages, and which of them are public in the current launch
 * phase, is src/content/launch.ts: open a page there and its links appear
 * everywhere. A link whose page is not live (not open at LAUNCH_PHASE)
 * keeps its exact destination in the page data and is still shown, as
 * greyed, non-clickable text (the owner, 9 December 2026), in every build
 * and in development alike. Development still serves every built page at
 * its address, for review.
 *
 * Destinations: docs/content/CTA_Destination_Map.csv.
 */
import { enPath, isZh, isZhPath, zhPath } from "@/content/i18n";
import { launchPages } from "@/content/launch";

/** Development and the private build (`pnpm build:all`): every built page. */
export const SHOW_ALL_PAGES = import.meta.env.DEV || import.meta.env.VITE_SHOW_ALL_PAGES === "true";

const BUILT = new Set(launchPages(SHOW_ALL_PAGES).map((page) => page.path));

/** The live pages: open at LAUNCH_PHASE (src/content/launch.ts), less those
    whose links are off (`linksOff`). */
const LIVE = new Set(
  launchPages(false)
    .filter((page) => !page.linksOff)
    .map((page) => page.path),
);

/**
 * Phase 03 policy pages (/privacy/, /website-terms/, /booking-terms/) are
 * PRIVATE REVIEW DRAFTS on an entire-page hold. They exist only on the
 * local development server (`pnpm dev`): their HTML entries are not build
 * inputs (vite.config.ts), and this flag is false in every build, so the
 * live site has neither the pages nor any link to them.
 */
export const POLICY_PREVIEW = import.meta.env.DEV;
export const POLICY_ROUTES = ["/privacy/", "/website-terms/", "/booking-terms/"] as const;
if (POLICY_PREVIEW) for (const route of POLICY_ROUTES) BUILT.add(route);

/**
 * On the Chinese site (src/content/i18n.ts), an internal link leads to its
 * page's Chinese twin where one is built, and to the English page where
 * there is none yet. On the English site, links are left as written.
 */
export function localHref(href: string) {
  if (!isZh || !href.startsWith("/") || isZhPath(href)) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? "" : href.slice(cut);
  const twin = zhPath(path);
  return LIVE.has(twin) ? twin + rest : href;
}

/** The homepage, in either language. */
const onHome = () => enPath(window.location.pathname) === "/";

/** True when `href` leads to a live page (query and anchor ignored). */
export function isLive(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith("#")) return true;
  return LIVE.has(href.split(/[?#]/)[0]);
}

/** True when `href` leads to a page in this build (query and anchor ignored). */
export function isBuilt(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith("#")) return true;
  return BUILT.has(href.split(/[?#]/)[0]);
}

/**
 * Anchor props: a real link when its page is live; otherwise greyed text
 * with no destination (index.css, [data-pending]), still on the page. On
 * the Chinese site, a page with no Chinese twin yet is treated the same,
 * so a link never drops the reader back into English (the owner,
 * 9 December 2026); the language switch is the only way across.
 */
export function linkProps(href: string) {
  const pending = { "aria-disabled": true, "data-pending": href } as const;
  if (!isLive(href)) return pending;
  const local = localHref(href);
  if (isZh && local.startsWith("/") && !isZhPath(local)) return pending;
  return { href: local };
}

/** A list of links (a menu, a footer column). Every link is kept: one whose
    page is not live is shown disabled by linkProps. */
export function publicLinks<T extends { href: string }>(links: T[]): T[] {
  return links;
}

/**
 * For the shared header and footer. On the homepage an in-page anchor is
 * left as written. On other pages, an in-page anchor ("#concerns") belongs
 * to the homepage, so it becomes "/#concerns"; a page that is not built yet
 * is rendered inert, as above.
 */
export function sharedLinkProps(href: string | undefined) {
  if (!href) return { href };
  if (onHome()) return href.startsWith("#") ? { href } : linkProps(href);
  return linkProps(href.startsWith("#") ? `/${href}` : href);
}

/**
 * Main menu links, on every page: a homepage section ("#concerns") is
 * reached from other pages as "/#concerns"; a page that is not built yet is
 * inert. The current page is marked for assistive technology.
 */
export function menuLinkProps(href: string) {
  const home = onHome();
  const props = linkProps(href.startsWith("#") && !home ? `/${href}` : href);
  return localHref(href) === window.location.pathname
    ? { ...props, "aria-current": "page" as const }
    : props;
}
