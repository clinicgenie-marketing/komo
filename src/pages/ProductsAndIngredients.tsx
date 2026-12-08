/* ---------------------------------------------------------------------------
 * /products-and-ingredients/ — Products & Ingredients.
 *
 * NO APPROVED BRIEF YET (docs/content/phase 02 has none for this page). For
 * now the page carries the ingredient scene from the homepage's early
 * iterations, restored as it was: "A closer look at the bottle"
 * (src/sections/product-detail/SingleBottleScene.tsx): the product name
 * arriving line by line, the horse chestnut, avocado, olives and Myrothamnus
 * flabellifolia sliding out from behind the bottle, the zoom into the front
 * label, then the ingredient paragraph. Header and footer are the homepage's.
 *
 * The H1 is the menu's own label, for assistive technology and search only,
 * until the brief supplies the page's opening.
 *
 * Copy: src/content/product.ts. Styles: src/index.css (".product…",
 * ".bottle…", ".name-line…", ".ingredient…") and src/styles/products-page.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { SingleBottleProduct } from "@/sections/product-detail/SingleBottleScene";

export function ProductsAndIngredientsPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      {/* Clear at the top, as every other page's header over its hero. */}
      <main id="main" className="prd" data-header-clear="">
        <h1 className="visually-hidden">Products &amp; Ingredients</h1>
        {/* The scene's own links lead to this page, so they are left out. */}
        <SingleBottleProduct links={false} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
