/**
 * LAUNCH VISIBILITY: the one place that decides which pages are public.
 *
 * Every page of the site is listed here with the launch phase it opens in.
 * A public build (`pnpm build`, what Vercel deploys) contains only the
 * pages whose `launch` is at or below LAUNCH_PHASE and whose `entry`
 * exists. From this list follow:
 *
 *   - the build's HTML entries (vite.config.ts): a page that is not public
 *     is not built, so its URL answers with the host's normal 404;
 *   - every link on the site (src/content/routes.ts): a link to a page that
 *     is not public is removed from menus, the footer, cards and CTAs;
 *   - sitemap.xml (vite.config.ts): public pages only.
 *
 * Nothing else is moved or deleted: later pages keep their routes,
 * components, content and assets, and are all served by `pnpm dev`. A
 * private build of everything: `pnpm build:all` (VITE_SHOW_ALL_PAGES=true).
 *
 * TO OPEN A PAGE IN A LATER PHASE: raise LAUNCH_PHASE, or change that
 * page's `launch` to the current phase. For a page that is not built yet,
 * also set its `entry` to its new HTML file. Nothing else needs editing.
 *
 * Visibility is per page: a child page (a trial page under /treatments/…)
 * is public on its own `launch`, whatever its parent's.
 *
 * Not listed: /privacy/, /website-terms/ and /booking-terms/. They are
 * unapproved drafts on an entire-page hold, served by `pnpm dev` only
 * (POLICY_PREVIEW, src/content/routes.ts) and in no build at all.
 */
export const LAUNCH_PHASE = 2;

/**
 * RETIRED PAGES (head office's review, "新加坡新建官网优化意见", applied 24
 * December 2026): Products & Ingredients. The Treatment pages were retired
 * with it and REOPENED the same day (the owner: "bring back the treatment
 * pages, without them, it would impossible to rank in terms of seo"), then
 * put IN THE BACKGROUND (`background: true` below): live, but unlinked. A page
 * with `launch: RETIRED` is in no public build and not in the sitemap, and
 * every link to it is REMOVED from the page in every build, the private
 * preview included (src/content/routes.ts, isRetired): menus, footer,
 * cards and buttons. The files stay; `pnpm dev` still serves the address
 * for reference. To bring a page back, give it a launch phase again.
 */
export const RETIRED = 99;

export type SitePage = {
  /** Launch page code (Phase 1), or the page's brief number. */
  code: string;
  name: string;
  /** Its URL, with the site's trailing slash. */
  path: string;
  /** Its HTML entry from the project root; null until the page is built. */
  entry: string | null;
  /** The entry's name in the build. */
  key: string;
  /** The launch phase in which it becomes public. */
  launch: number;
  /** Built and reachable by its URL, but every link to it is shown
      greyed and unclickable (routes.ts linkProps). */
  linksOff?: boolean;
  /** IN THE BACKGROUND: built, public at its URL and in the sitemap, but
      every link to it from the rest of the site is removed, as for a
      retired page (routes.ts, isRetired). Only another background page
      still links to it. Remove the flag to link the page again. */
  background?: boolean;
};

export const SITE_PAGES: SitePage[] = [
  // Phase 1 allowlist.
  { code: "P1-01", name: "Home", path: "/", entry: "index.html", key: "main", launch: 1 },
  {
    code: "P1-02",
    name: "Your First Visit",
    path: "/first-visit/",
    entry: "first-visit/index.html",
    key: "firstVisit",
    launch: 1,
  },
  {
    code: "P1-09",
    name: "Contact",
    path: "/contact/",
    entry: "contact/index.html",
    key: "contact",
    launch: 1,
  },
  // The three Orchard trial pages: the Individual Treatment template
  // (src/pages/IndividualTreatment.tsx, copy in
  // src/content/individualTreatments.ts).
  {
    code: "P1-03",
    name: "Signature Scalp Care",
    path: "/treatments/scalp-care/signature/",
    entry: "treatments/scalp-care/signature/index.html",
    key: "trialSignature",
    launch: 1,
    background: true,
  },
  // Opened by the owner, 9 December 2026, while its copy is still a
  // placeholder (Signature's) until Advanced's own is approved.
  {
    code: "P003a-2",
    name: "Advanced Scalp Care",
    path: "/treatments/scalp-care/advanced/",
    entry: "treatments/scalp-care/advanced/index.html",
    key: "treatmentAdvanced",
    launch: 1,
    background: true,
  },
  {
    code: "P1-04",
    name: "Aromatic Waterfall Relaxing Scalp SPA",
    path: "/treatments/head-spa/waterfall/",
    entry: "treatments/head-spa/waterfall/index.html",
    key: "trialWaterfall",
    launch: 1,
    background: true,
  },
  {
    code: "P1-05",
    name: "Moisturising Cuticle Hair Care",
    path: "/treatments/hair-care/moisturising-cuticle/",
    entry: "treatments/hair-care/moisturising-cuticle/index.html",
    key: "trialMoisturisingCuticle",
    launch: 1,
    background: true,
  },
  {
    code: "P1-06",
    name: "Locations overview",
    path: "/locations/",
    entry: "locations/index.html",
    key: "locations",
    launch: 1,
  },
  {
    code: "P1-07",
    name: "LANDMARK Orchard",
    path: "/locations/landmark-orchard/",
    entry: "locations/landmark-orchard/index.html",
    key: "locationLandmarkOrchard",
    launch: 1,
  },
  {
    code: "P1-08",
    name: "One Holland Village",
    path: "/locations/one-holland-village/",
    entry: "locations/one-holland-village/index.html",
    key: "locationOneHollandVillage",
    launch: 1,
  },

  // Later phases: built, kept, not public yet.
  {
    code: "P003",
    name: "Treatments",
    path: "/treatments/",
    entry: "treatments/index.html",
    key: "treatments",
    launch: 2,
    background: true,
  },
  {
    code: "P003a",
    name: "Scalp Care",
    path: "/treatments/scalp-care/",
    entry: "treatments/scalp-care/index.html",
    key: "treatmentsScalpCare",
    launch: 2,
    background: true,
  },
  {
    code: "P003b",
    name: "Deep Scalp Care",
    path: "/treatments/deep-scalp-care/",
    entry: "treatments/deep-scalp-care/index.html",
    key: "treatmentsDeepScalpCare",
    launch: 2,
    background: true,
  },
  // The site plan's name and address (the owner, 11 December 2026): the
  // menu's Scalp SPA category, at /treatments/scalp-spa/ until then
  // (redirected: vercel.json).
  {
    code: "P003c",
    name: "Head Spa",
    path: "/treatments/head-spa/",
    entry: "treatments/head-spa/index.html",
    key: "treatmentsHeadSpa",
    launch: 2,
    background: true,
  },
  {
    code: "P003d",
    name: "Hair Care",
    path: "/treatments/hair-care/",
    entry: "treatments/hair-care/index.html",
    key: "treatmentsHairCare",
    launch: 2,
    background: true,
  },
  // The menu's Featured Treatment category, as its own page: RETIRED. The
  // Phase 1 field guide (W09, 18 December 2026) folds its three sessions
  // into the treatment menu (/treatments/#featured-treatment, each with its
  // own anchor); vercel.json sends the old address there (the owner, 20
  // December 2026). `launch: 99` keeps it out of the public build, its
  // links and the sitemap; the files stay in case it returns.
  {
    code: "P003e",
    name: "Featured Treatments",
    path: "/treatments/featured-treatments/",
    entry: "treatments/featured-treatments/index.html",
    key: "treatmentsFeaturedTreatments",
    launch: 99,
  },
  {
    code: "P002",
    name: "About KOMO",
    path: "/about/",
    entry: "about/index.html",
    key: "about",
    launch: 2,
    // Links on with the About page brief of 11 December 2026 ("connect
    // the About KOMO navigation entry"); they were off from 9 December
    // (`linksOff: true`). To grey them again, set that back.
  },
  {
    code: "P00x",
    name: "Products & Ingredients",
    path: "/products-and-ingredients/",
    entry: "products-and-ingredients/index.html",
    key: "productsAndIngredients",
    launch: RETIRED,
    // Built to the field guide's W18 and linked again (the owner, 21
    // December 2026); it was links off from 9 December. The guide lists it
    // in the footer, not the main menu (header.ts keeps it hidden there).
  },

  // Phase 2 build pack (docs/KOMO_Phase_2_Build_Pack): in private review.
  // `launch: 3` keeps each one out of the public build, its links and the
  // sitemap while LAUNCH_PHASE is 2; `pnpm dev` and `pnpm build:all` have
  // them. To publish one after approval, set its `launch` to the current
  // phase. In the private preview alone, links to them work
  // (src/content/routes.ts, PREVIEW_LINKS).
  {
    code: "P2-07",
    name: "Scalp & Hair Concerns",
    path: "/scalp-hair-concerns/",
    entry: "scalp-hair-concerns/index.html",
    key: "scalpHairConcerns",
    launch: 3,
  },
  {
    code: "P2-08",
    name: "Oily Scalp & Buildup",
    path: "/scalp-hair-concerns/oily-scalp/",
    entry: "scalp-hair-concerns/oily-scalp/index.html",
    key: "concernOilyScalp",
    launch: 3,
  },
  {
    code: "P2-09",
    name: "Dry, Flaky or Itchy Scalp",
    path: "/scalp-hair-concerns/flaky-itchy-scalp/",
    entry: "scalp-hair-concerns/flaky-itchy-scalp/index.html",
    key: "concernFlakyItchyScalp",
    launch: 3,
  },
  {
    code: "P2-11",
    name: "How Scalp Imaging Works",
    path: "/about/scalp-imaging/",
    entry: "about/scalp-imaging/index.html",
    key: "aboutScalpImaging",
    launch: 3,
  },
];

/**
 * THE CHINESE SITE (src/content/i18n.ts): the pages with a Simplified
 * Chinese twin under /zh/, by their `key` above. Each twin has its own
 * HTML entry (zh/<the English entry>, lang="zh-Hans") running the same
 * script, and opens with its English page (same `launch`). To translate
 * another page: add its key here, add its zh/ HTML entry, and give the
 * content files it reads their twins in src/content/zh/.
 */
/**
 * The Chinese site's on/off switch. On, on this branch (language;
 * the owner, 10 December 2026): the /zh/ pages are built, linked and in
 * the sitemap, and the header has its EN / 中文 switch. On main it is off
 * (hidden since 9 December 2026): set to false and none of that is built
 * or shown; the pages and translations stay in the project either way.
 */
export const ZH_SITE_LIVE = true;

export const ZH_PAGE_KEYS = [
  "main",
  "firstVisit",
  "contact",
  "trialSignature",
  "trialWaterfall",
  "trialMoisturisingCuticle",
  "treatmentAdvanced",
  "treatments",
  // The guide's category pages and About (W02, W05 to W08), so both
  // languages carry the same pages (the owner, 20 December 2026).
  "treatmentsScalpCare",
  "treatmentsDeepScalpCare",
  "treatmentsHeadSpa",
  "treatmentsHairCare",
  "about",
  // Products and Ingredients, built to the guide (21 December 2026).
  "productsAndIngredients",
  "locations",
  "locationLandmarkOrchard",
  "locationOneHollandVillage",
];

const ZH_PAGES: SitePage[] = SITE_PAGES.filter((page) => ZH_PAGE_KEYS.includes(page.key)).map(
  (page) => ({
    ...page,
    code: `${page.code}-zh`,
    name: `${page.name} (中文)`,
    path: `/zh${page.path}`,
    entry: page.entry && `zh/${page.entry}`,
    key: `zh_${page.key}`,
  }),
);

/** The addresses of the retired pages, both languages. */
export const RETIRED_PATHS = [...SITE_PAGES, ...ZH_PAGES]
  .filter((page) => page.launch >= RETIRED)
  .map((page) => page.path);

/** The addresses of the pages kept in the background, both languages: the
    Treatment pages (the owner, 24 December 2026: head office's "delete the
    Treatment section" followed for what a visitor sees, "but keep the
    things in the background"). */
export const BACKGROUND_PATHS = [...SITE_PAGES, ...ZH_PAGES]
  .filter((page) => page.background && page.launch < RETIRED)
  .map((page) => page.path);

/** The pages in a build: all that are built (`showAll`, development and
    the private build), or only those open at LAUNCH_PHASE. */
export function launchPages(showAll: boolean): SitePage[] {
  return [...SITE_PAGES, ...(ZH_SITE_LIVE ? ZH_PAGES : [])].filter(
    (page) => page.entry !== null && (showAll || page.launch <= LAUNCH_PHASE),
  );
}
