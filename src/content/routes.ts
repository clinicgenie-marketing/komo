/**
 * Which destinations exist in this build.
 *
 * The list of pages, and which of them are public in the current launch
 * phase, is src/content/launch.ts: open a page there and its links appear
 * everywhere. A link whose page is not in the build keeps its exact
 * destination in the page data and is not offered to the visitor:
 *   - in a public build it is removed (menus, footer, cards, CTAs);
 *   - in development and the private build, where every built page is
 *     present, a link to a page that does not exist yet is shown as plain,
 *     non-clickable text, so a layout review has no dead ends.
 *
 * Destinations: docs/content/CTA_Destination_Map.csv.
 */
import { launchPages } from "@/content/launch";

/** Development and the private build (`pnpm build:all`): every built page. */
export const SHOW_ALL_PAGES = import.meta.env.DEV || import.meta.env.VITE_SHOW_ALL_PAGES === "true";

const BUILT = new Set(launchPages(SHOW_ALL_PAGES).map((page) => page.path));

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

/** True when `href` leads to a page in this build (query and anchor ignored). */
export function isBuilt(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith("#")) return true;
  return BUILT.has(href.split(/[?#]/)[0]);
}

/**
 * Anchor props: a real link when its page is in the build. Otherwise, in a
 * public build, the anchor is taken off the page (`hidden`, no destination
 * in the markup; index.css, [data-hidden-link], also closes the gap it
 * leaves); in a review build it stays as inert text.
 */
export function linkProps(href: string) {
  if (isBuilt(href)) return { href };
  return SHOW_ALL_PAGES
    ? { "aria-disabled": true, "data-pending": href }
    : { hidden: true, "data-hidden-link": "" };
}

/** A list of links (a menu, a footer column) without the ones whose pages
    are not public. Review builds keep them all. */
export function publicLinks<T extends { href: string }>(links: T[]): T[] {
  return SHOW_ALL_PAGES ? links : links.filter((link) => isBuilt(link.href));
}

/**
 * For the shared header and footer. On the homepage an in-page anchor is
 * left as written. On other pages, an in-page anchor ("#concerns") belongs
 * to the homepage, so it becomes "/#concerns"; a page that is not built yet
 * is rendered inert, as above.
 */
export function sharedLinkProps(href: string | undefined) {
  if (!href) return { href };
  if (window.location.pathname === "/") return href.startsWith("#") ? { href } : linkProps(href);
  return linkProps(href.startsWith("#") ? `/${href}` : href);
}

/**
 * Main menu links, on every page: a homepage section ("#concerns") is
 * reached from other pages as "/#concerns"; a page that is not built yet is
 * inert. The current page is marked for assistive technology.
 */
export function menuLinkProps(href: string) {
  const home = window.location.pathname === "/";
  const props = linkProps(href.startsWith("#") && !home ? `/${href}` : href);
  return href === window.location.pathname ? { ...props, "aria-current": "page" as const } : props;
}
