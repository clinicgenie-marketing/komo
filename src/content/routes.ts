/**
 * Which destinations exist in this build.
 *
 * The list of pages, and which of them are public in the current launch
 * phase, is src/content/launch.ts: open a page there and its links appear
 * everywhere. A link whose page is not live (not open at LAUNCH_PHASE)
 * keeps its exact destination in the page data and is still shown, as
 * greyed, non-clickable text (the owner, 9 December 2026) in the public
 * build. In the private preview (development and `pnpm build:all`) every
 * link is a real link, for review (PREVIEW_LINKS below).
 *
 * Destinations: docs/content/CTA_Destination_Map.csv.
 */
import { enPath, isZh, isZhPath, zhPath } from "@/content/i18n";
import { BACKGROUND_PATHS, RETIRED_PATHS, launchPages } from "@/content/launch";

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
 * PRIVATE PREVIEW ONLY (`pnpm dev` and `pnpm build:all`): every link is a
 * real link, so a reviewer can follow each one and see it as it will look
 * (the owner, 14 December 2026). That takes in the pages in review (a later
 * launch phase than LAUNCH_PHASE, src/content/launch.ts), the pages whose
 * links are off (`linksOff`), the menu and footer entries marked
 * `disabled`, and a Chinese page's links to pages with no Chinese twin.
 * A link to a page that has not been built yet opens the server's "not
 * found" page. False in the public build, where nothing changes: a link
 * whose page is not live is greyed text, as before.
 */
export const PREVIEW_LINKS = SHOW_ALL_PAGES;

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

/** Retired pages (src/content/launch.ts, RETIRED): the Treatment pages and
    Products & Ingredients. A link to one is taken off the page in every
    build: linkProps hides the element ([data-retired], index.css), menus
    and footer columns drop the entry (publicLinks). */
const RETIRED_SET = new Set(RETIRED_PATHS);
/** Pages kept in the background (launch.ts, `background`): live at their
    addresses, with every link to them removed in the same way, except on
    a background page itself, where they still lead to one another. */
const BACKGROUND_SET = new Set(BACKGROUND_PATHS);
const onBackgroundPage = () =>
  typeof window !== "undefined" && BACKGROUND_SET.has(window.location.pathname);
export function isRetired(href: string | undefined) {
  if (!href || !href.startsWith("/")) return false;
  const path = href.split(/[?#]/)[0];
  if (RETIRED_SET.has(enPathOf(href)) || RETIRED_SET.has(path)) return true;
  return (BACKGROUND_SET.has(enPathOf(href)) || BACKGROUND_SET.has(path)) && !onBackgroundPage();
}
const enPathOf = (href: string) => enPath(href.split(/[?#]/)[0]);

/** The homepage, in either language. */
const onHome = () => enPath(window.location.pathname) === "/";

/** True when `href` leads to a live page (query and anchor ignored). In
    the private preview every link counts as live (PREVIEW_LINKS). */
export function isLive(href: string) {
  if (isRetired(href)) return false;
  if (PREVIEW_LINKS) return true;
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
  if (isRetired(href)) return { hidden: true, "aria-hidden": true, "data-retired": href } as const;
  const pending = { "aria-disabled": true, "data-pending": href } as const;
  if (!isLive(href)) return pending;
  const local = localHref(href);
  if (!PREVIEW_LINKS && isZh && local.startsWith("/") && !isZhPath(local)) return pending;
  return { href: local };
}

/** A link in a menu or a footer column. `review`: its page is in private
    review, so the entry is shown only where the page is linked (the
    private preview, and the public site once the page is opened in
    src/content/launch.ts); the public navigation is unchanged until then. */
type ListedLink = { href: string; review?: boolean; hidden?: boolean; children?: ListedLink[] };

/** A list of links (a menu, a footer column). Every link is kept: one whose
    page is not live is shown disabled by linkProps. The exception is an
    entry marked `review`, left out until its page is linked. */
export function publicLinks<T extends ListedLink>(links: T[]): T[] {
  const shown = (link: ListedLink) =>
    !link.hidden && !isRetired(link.href) && (!link.review || isLive(link.href));
  return links
    .filter(shown)
    .map((link) => (link.children ? { ...link, children: link.children.filter(shown) } : link));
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
