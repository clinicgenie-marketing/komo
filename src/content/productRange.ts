/**
 * 04 The KOMO product range — one wide still, hotspots on selected
 * products, and every product listed beneath with its own link.
 *
 * Product names are read from the labels in the photograph itself
 * (KOMO-series.png). Only the Scalp Oil Balancing Essence has approved
 * description copy (product.ts); the others show their name and link only.
 *
 * MISSING / UNCONFIRMED:
 * - Approved short descriptions for every product except the essence.
 * - Product pages: none exist in this project. Links follow one pattern,
 *   /products/<slug>/, under the existing "Products & Ingredients" route;
 *   all are unconfirmed.
 * - The smaller vials, droppers and ampoules in the photograph have no
 *   legible names and are not listed.
 * - The dark green bottle's label is only partly legible ("…Smooth
 *   …tioner"); listed as unconfirmed.
 */
import { product } from "@/content/product";

export const productRange = {
  heading: "A closer look at the products",
  link: { label: "Explore KOMO products", href: "/products-and-ingredients/" },
  image: {
    src: "/images/KOMO-series.png",
    width: 2533,
    height: 1424,
    alt: "The KOMO range arranged on pale stone with eucalyptus and dried flowers: shampoos, scalp cleansing cream, scalp spa cream sachets, essences and serums",
  },
  /** The photograph's warm backdrop (sampled along its top edge). */
  backdrop: "#f0e5d6",
  listLabel: "Every product in the range",
};

export type RangeProduct = {
  slug: string;
  name: string;
  /** Approved short description, only where one exists. */
  description?: string;
  /** Hotspot position as fractions of the photograph, where it has one:
      on a shoulder, cap or top edge, clear of the label. */
  spot?: { x: number; y: number };
  /** Name not fully legible on the label. */
  unconfirmed?: boolean;
  /** Its page (unconfirmed route, see above). */
  href: string;
};

const productHref = (slug: string) => `/products/${slug}/`;

export const rangeProducts: RangeProduct[] = (
  [
    { slug: "anti-dandruff-shampoo", name: "Anti-Dandruff Shampoo", spot: { x: 0.375, y: 0.345 } },
    { slug: "soothing-shampoo", name: "Soothing Shampoo" },
    { slug: "smooth-conditioner", name: "Smooth Conditioner", unconfirmed: true },
    { slug: "scalp-cleansing-cream", name: "Scalp Cleansing Cream", spot: { x: 0.56, y: 0.392 } },
    { slug: "oil-control-shampoo", name: "Oil Control Shampoo", spot: { x: 0.622, y: 0.325 } },
    { slug: "colour-care-shampoo", name: "Colour Care Shampoo" },
    { slug: "scalp-spa-cream", name: "Scalp Spa Cream", spot: { x: 0.48, y: 0.556 } },
    { slug: "hydrating-scalp-and-hair-lotion", name: "Hydrating Scalp and Hair Lotion" },
    {
      slug: "scalp-oil-balancing-essence",
      name: product.fullName,
      // Approved copy (product.ts), its first two sentences unchanged.
      description: product.body.split(". ").slice(0, 2).join(". ") + ".",
      spot: { x: 0.513, y: 0.662 },
    },
    { slug: "scalp-hydrating-essence", name: "Scalp Hydrating Essence" },
    { slug: "hair-repair-oil", name: "Hair Repair Oil", spot: { x: 0.722, y: 0.66 } },
    { slug: "bounce-defining-cream", name: "Bounce Defining Cream" },
  ] as Omit<RangeProduct, "href">[]
).map((item) => ({ ...item, href: productHref(item.slug) }));
