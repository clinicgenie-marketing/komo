/**
 * The KOMO Ritual Library: the sections of /products-and-ingredients/
 * beneath the bottle scene (src/sections/products/RitualLibrary.tsx).
 * PRIVATE REVIEW (Phase 2 build pack, P2-12).
 *
 * Copy: docs/KOMO_Phase_2_Build_Pack/05_P2-12_product_library.md, working
 * editorial copy, all PROVISIONAL. Products, their categories and their
 * descriptions are the catalogue's own (src/content/productRange.ts, from
 * KOMO's product price list); nothing about a product is written here.
 *
 * STILL NEEDED (reported to the owner, not shown to visitors):
 * - The seven collection photographs. None is in the project, so every
 *   collection uses the one range photograph (productRange.image), framed
 *   on that collection's bottles where the catalogue places them. To use a
 *   collection's own photograph, give it `photo` below.
 * - Products for Cleanse, Treat, Style and Body: the price list has only
 *   Wash (5), Care (1) and Nourish (6).
 * - Ingredients, directions and care notes for every product, and a
 *   cut-out of every bottle but the Scalp Soothing Essence.
 */
import { product } from "@/content/product";
import { productRange, rangeProducts, type RangeCategory } from "@/content/productRange";

/** In private review: the library is rendered only in the private preview
    (`pnpm dev`, `pnpm build:all`), so the public page stays as it is, the
    bottle scene alone. Set to false to publish it. */
export const LIBRARY_IN_REVIEW = true;

export type LibraryPhoto = { src: string; width: number; height: number; alt: string };

export type LibraryCollection = {
  id: string;
  name: string;
  /** The catalogue category it holds (productRange.ts); none recorded yet
      where this is missing. */
  category?: RangeCategory;
  /** Its own collection photograph, once supplied. */
  photo?: LibraryPhoto;
  /** Until then: where the range photograph is centred for it (fractions
      of the photograph) and how closely. */
  frame: { x: number; y: number; zoom: number };
};

/** The whole arrangement, for a collection with no bottles to frame. */
const WHOLE = { x: 0.5, y: 0.52, zoom: 1.5 };

/**
 * The bottle the scene at the top of the page tells (src/content/product.ts,
 * by its name there): the library opens on it, in its collection, and its
 * detail carries the scene's own paragraph.
 * NEEDED: the scene still shows the Scalp Soothing Essence cut-out under
 * this product's name; a cut-out of this bottle would put that right.
 */
const featured = rangeProducts.find((item) => item.slug === "scalp-oil-balancing-essence");

export const ritualLibrary = {
  /** The scene as the page's opening: how much scrolling it takes (the
      scene's own length is 0.6). */
  scenePace: 0.38,
  /** The stage's leaf ground: the site's updated one (leaf-ground-08 in the
      greens of the official KOMO leaves, as the homepage's "What brings you
      to KOMO?" and /about/), in place of the scene's older ginkgo ground
      (the owner, 14 December 2026). */
  sceneGround: "/images/backgrounds/leaf-ground-08-komo.png",
  featured: featured ? { slug: featured.slug, story: product.body } : null,
  opening: {
    eyebrow: "Products & Ingredients",
    title: "The KOMO Ritual Library",
    lead: "A shampoo you reach for on wash day. An essence you apply at the roots. Explore the KOMO collections, see what goes into each formula and find where it fits in your routine.",
    anchor: { label: "Explore the collections", href: "#collections" },
    photo: productRange.image as LibraryPhoto,
  },
  browse: {
    id: "collections",
    heading: "Browse by ritual",
    /** The seven collections, in the brief's order. */
    collections: [
      { id: "cleanse", name: "Cleanse", frame: WHOLE },
      { id: "wash", name: "Wash", category: "wash", frame: { x: 0.51, y: 0.45, zoom: 2.3 } },
      { id: "care", name: "Care", category: "care", frame: { x: 0.49, y: 0.47, zoom: 2.6 } },
      {
        id: "nourish",
        name: "Nourish",
        category: "nourish",
        frame: { x: 0.51, y: 0.64, zoom: 2.5 },
      },
      { id: "treat", name: "Treat", frame: WHOLE },
      { id: "style", name: "Style", frame: WHOLE },
      { id: "body", name: "Body", frame: WHOLE },
    ] as LibraryCollection[],
    /** Shown first: the featured bottle's collection (the first with
        products in the catalogue, were there none). */
    initial: (featured?.category ?? "wash") as string,
    /** The one photograph every collection shares for now. */
    photo: productRange.image as LibraryPhoto,
  },
  bottle: {
    id: "inside-the-bottle",
    heading: "Inside the bottle",
    /** The brief's three headings, in its order. */
    labels: { ingredients: "Ingredients", howToUse: "How to use", careNotes: "Care notes" },
  },
  ranges: {
    heading: "Explore a range",
    items: [
      {
        label: "KOMO shampoos",
        text: "Compare the five formulas in the Wash collection.",
        href: "/products-and-ingredients/shampoos/",
      },
      {
        label: "KOMO scalp essences",
        text: "Explore the six essences in the Nourish collection.",
        href: "/products-and-ingredients/scalp-essences/",
      },
    ],
  },
};

/** A collection's products, in the catalogue's order. */
export const collectionProducts = (collection: LibraryCollection) =>
  collection.category ? rangeProducts.filter((item) => item.category === collection.category) : [];

/** The name as the build pack writes it ("KOMO Anti-Dandruff Shampoo"):
    the catalogue's name behind the brand. */
export const officialName = (name: string) => `KOMO ${name}`;

/** The price list's description opens with the line printed on the label
    ("Soothing Repair and Nourishing Care."); the rest, where there is any,
    is its longer note. */
export function describe(description: string) {
  const cut = description.indexOf(". ");
  return cut < 0
    ? { line: description, note: "" }
    : { line: description.slice(0, cut + 1), note: description.slice(cut + 2) };
}
