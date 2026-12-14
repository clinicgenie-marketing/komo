/* ---------------------------------------------------------------------------
 * /products-and-ingredients/ — Products & Ingredients.
 *
 * The page opens with the ingredient scene from the homepage's early
 * iterations, kept as it was (the owner, 14 December 2026): "A closer look
 * at the bottle"
 * (src/sections/product-detail/SingleBottleScene.tsx): the product name
 * arriving line by line, the horse chestnut, avocado, olives and Myrothamnus
 * flabellifolia sliding out from behind the bottle, the zoom into the front
 * label, then the ingredient paragraph. Header and footer are the homepage's.
 *
 * Beneath it, IN PRIVATE REVIEW (Phase 2 build pack, P2-12): the KOMO
 * Ritual Library (src/sections/products/RitualLibrary.tsx). It is rendered
 * in the private preview only (`pnpm dev`, `pnpm build:all`) while
 * LIBRARY_IN_REVIEW is set (src/content/ritualLibrary.ts), so the public
 * page stays the scene alone.
 *
 * With the library, the scene is the page's opening: the library's
 * eyebrow, H1, lead and link stand in its first frame, it takes less
 * scrolling, and its closing paragraph moves into the library beside the
 * bottle it describes. Without it (the public page), the H1 is the menu's
 * own label, for assistive technology and search only.
 *
 * Copy: src/content/product.ts. Styles: src/index.css (".product…",
 * ".bottle…", ".name-line…", ".ingredient…") and src/styles/products-page.css.
 * The library's copy: src/content/ritualLibrary.ts.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { LIBRARY_IN_REVIEW, ritualLibrary } from "@/content/ritualLibrary";
import { SHOW_ALL_PAGES } from "@/content/routes";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { SingleBottleProduct } from "@/sections/product-detail/SingleBottleScene";
import { RitualLibrary } from "@/sections/products/RitualLibrary";

/** The library, where it may be seen: everywhere once it is out of review,
    the private preview until then. */
const SHOW_LIBRARY = !LIBRARY_IN_REVIEW || SHOW_ALL_PAGES;

export function ProductsAndIngredientsPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      {/* Clear at the top, as every other page's header over its hero. */}
      <main id="main" className="prd" data-header-clear="">
        {SHOW_LIBRARY ? (
          <>
            {/* The scene as the page's opening: the library's eyebrow, H1,
                lead and link stand in its first frame; it takes less
                scrolling; it ends by zooming on into the bottle, where
                the range photograph opens; and its closing paragraph is
                in the library, with the bottle it describes. */}
            <SingleBottleProduct
              links={false}
              opening={ritualLibrary.opening}
              pace={ritualLibrary.scenePace}
              info={false}
              finale={ritualLibrary.opening.photo}
              ground={ritualLibrary.sceneGround}
            />
            <RitualLibrary />
          </>
        ) : (
          <>
            <h1 className="visually-hidden">Products &amp; Ingredients</h1>
            {/* The scene's own links lead to this page, so they are left out. */}
            <SingleBottleProduct links={false} />
          </>
        )}
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
