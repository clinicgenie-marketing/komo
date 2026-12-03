/**
 * Which destinations exist in the current build.
 *
 * The site is built page by page (Phase 02, then Phase 03). A link whose
 * page is not built yet keeps its exact destination in the page data and is
 * rendered as plain, non-clickable text, so a layout preview has no dead
 * ends. Add a path here when its page is built and its links become live.
 *
 * Destinations: docs/content/CTA_Destination_Map.csv.
 */
const BUILT = new Set(["/", "/treatments/"]);

/** True when `href` leads to a page in this build (query and anchor ignored). */
export function isBuilt(href: string) {
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  if (href.startsWith("#")) return true;
  return BUILT.has(href.split(/[?#]/)[0]);
}

/** Anchor props: a real link when its page exists, otherwise inert. */
export function linkProps(href: string) {
  return isBuilt(href) ? { href } : { "aria-disabled": true, "data-pending": href };
}

/**
 * For the shared header and footer. On the homepage their links are left
 * exactly as written. On other pages, an in-page anchor ("#concerns") belongs
 * to the homepage, so it becomes "/#concerns"; a page that is not built yet
 * is rendered inert, as above.
 */
export function sharedLinkProps(href: string | undefined) {
  if (!href || window.location.pathname === "/") return { href };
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
