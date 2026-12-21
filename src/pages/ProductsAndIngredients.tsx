/* ---------------------------------------------------------------------------
 * /products-and-ingredients/ (W18): the Phase 1 field guide's page, built
 * to it on 21 December 2026 (the owner: "build according to guide"), from
 * the site's shared parts, as the other guide pages:
 *
 *   Opening        the split hero (SplitHero, as Locations and the
 *                  treatment pages): H1, the guide's lead, "Explore scalp
 *                  care", the studio's photograph of the five essences
 *   A closer look  photograph beside the words (GuideParts PhotoBeside)
 *   The KOMO range every product on the price list, by category (Wash,
 *                  Care, Nourish: the homepage's category links land here)
 *   Questions      the site's question list (GuideParts QuestionList)
 *   Where can I visit?  Find KOMO in Singapore (FindKomo)
 *   Still deciding?     the shared closing invitation (FinalRitual)
 *
 * The page before it (the bottle scene and, in private review, the Ritual
 * Library) is kept in src/sections/product-detail and src/sections/products
 * but no longer shown here: the bottle in that scene is another essence's
 * cut-out, and the guide asks for a real label.
 *
 * Copy and photographs: src/content/productsPage.ts.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { SplitHero } from "@/components/SplitHero";
import { productsPage as page } from "@/content/productsPage";
import { linkProps } from "@/content/routes";
import { FinalRitual } from "@/sections/FinalRitual";
import { FindKomo } from "@/sections/FindKomo";
import { SiteFooter } from "@/sections/Footer";
import { PhotoBeside, QuestionList } from "@/sections/GuideParts";
import { SiteHeader } from "@/sections/SiteHeader";

export function ProductsAndIngredientsPage() {
  const { opening, closerLook } = page;
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="prd-guide">
        <SplitHero
          id="prd-h1"
          title={opening.title}
          lead={opening.lead}
          photo={{ image: opening.image, focus: opening.focus }}
        >
          <a className="session-request" {...linkProps(opening.action.href)}>
            {opening.action.label} <Arrow />
          </a>
        </SplitHero>

        <div className="prd-parts">
          <PhotoBeside
            id={closerLook.id}
            heading={closerLook.heading}
            paragraphs={closerLook.paragraphs}
            photo={closerLook.photo}
          />
          <KomoRange />
          <QuestionList items={page.questions} />
        </div>

        <FindKomo className="prd-find" />

        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}

/** The KOMO range: each category a row, its name beside its products. */
function KomoRange() {
  const { range } = page;
  return (
    <section className="prd-range" id={range.id} aria-labelledby="prd-range-h2">
      <div className="prd-range-head">
        <h2 id="prd-range-h2">{range.heading}</h2>
        <p>{range.intro}</p>
      </div>
      {range.groups.map((group) => (
        <div className="prd-range-group" id={group.id} key={group.id}>
          <h3 className="prd-range-name">
            {group.name}
            <span>{group.note}</span>
          </h3>
          <ul className="prd-range-list">
            {group.products.map((item) => (
              <li key={item.slug}>
                <p className="prd-range-product">{item.name}</p>
                <p className="prd-range-size">{item.size}</p>
                <p className="prd-range-body">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
