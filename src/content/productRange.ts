/**
 * 04 The KOMO product range — one wide still, hotspots on the products it
 * shows, and the product categories listed beneath.
 *
 * Products, categories, sizes, prices and descriptions follow KOMO's
 * product price list (KOMO PRODUCT PRICE LIST, Products sheet). Hotspots
 * sit only on the bottles in the photograph that are on that list.
 *
 * MISSING / UNCONFIRMED:
 * - Product pages: none exist in this project. Links follow one pattern,
 *   /products/<slug>/, under the existing "Products & Ingredients" route;
 *   all are unconfirmed.
 * - The photograph also shows items that are not on the price list (scalp
 *   cleansing and spa creams, sachets, lotions, oils, ampoules); they have
 *   no hotspot.
 */
import { localise } from "@/content/i18n";

export const productRange = {
  heading: "What goes on your scalp and your ends?",
  intro:
    "Oily roots and dry ends can belong to the same head of hair. Start with where you want to use the product.",
  link: { label: "Explore KOMO products", href: "/products-and-ingredients/" },
  image: {
    src: "/images/product/komo-series-expand.png",
    width: 2560,
    height: 1440,
    alt: "The KOMO range arranged on pale stone with eucalyptus and dried flowers: shampoos, scalp cleansing cream, scalp spa cream sachets, essences and serums",
  },
  /** The photograph's warm backdrop (sampled along its top edge). */
  backdrop: "#f0e5d6",
  listLabel: "Product categories",
};

export type RangeCategory = "wash" | "care" | "nourish";

export type RangeProduct = {
  slug: string;
  name: string;
  category: RangeCategory;
  /** Size and price, from the price list. */
  size: string;
  price: string;
  /** Short description, from the price list. */
  description: string;
  /** Hotspot position as fractions of the photograph, where the product
      appears in it: on a shoulder or cap, clear of the label. */
  spot?: { x: number; y: number };
  /** Its page (unconfirmed route, see above). */
  href: string;
  /**
   * The product's own verified record, for the Ritual Library and the
   * range pages (src/content/ritualLibrary.ts). NONE SUPPLIED YET for any
   * product: the price list has no ingredients, directions or cautions, so
   * these stay empty and nothing is written in their place.
   */
  ingredients?: string[];
  howToUse?: string[];
  careNotes?: string[];
  /** The homepage's one sentence for this product, and its shorter form in
      the homepage's list (the owner's content check, 24 December 2026). The
      price list's `description` stays for the Products page. */
  line?: string;
  short?: string;
  /** An approved cut-out of this exact bottle. */
  bottle?: { src: string; width: number; height: number; alt: string };
};

const productHref = (slug: string) => `/products/${slug}/`;

/** Every product, as in KOMO's product price list (KOMO PRODUCT PRICE LIST,
    Products sheet): category, name, size, price and description. */
export const rangeProducts: RangeProduct[] = (
  [
    {
      slug: "anti-dandruff-shampoo",
      name: "Anti-Dandruff Shampoo",
      line: "Cleansing care for a scalp prone to flakes.",
      short: "For a scalp prone to flakes",
      category: "wash",
      size: "280 ml",
      price: "S$65.00",
      description:
        "Anti-Dandruff and Soothing Care. Silicone-free formula; deeply cleanses scalp and hair to reduce visible dandruff and scalp discomfort.",
      spot: { x: 0.3916, y: 0.4147 },
    },
    {
      slug: "strengthening-shampoo",
      name: "Strengthening Shampoo",
      short: "Care at the roots",
      category: "wash",
      size: "280 ml",
      price: "S$65.00",
      description: "Root Strengthening and Hair Loss Control.",
    },
    {
      slug: "soothing-shampoo",
      name: "Soothing Shampoo",
      line: "A gentle wash for scalp comfort and hydration.",
      short: "For scalp comfort and hydration",
      category: "wash",
      size: "280 ml",
      price: "S$65.00",
      description:
        "Hydration and Scalp Balance. Silicone-free formula; deeply cleanses scalp, helps restore hair moisture and soothe dryness.",
      spot: { x: 0.4363, y: 0.5011 },
    },
    {
      slug: "colour-care-shampoo",
      name: "Colour Care Shampoo",
      line: "Gentle cleansing for colour-treated hair.",
      short: "For colour-treated hair",
      category: "wash",
      size: "280 ml",
      price: "S$65.00",
      description: "Vibrant and Colour Care.",
      spot: { x: 0.6247, y: 0.4635 },
    },
    {
      slug: "oil-control-shampoo",
      name: "Oil Control Shampoo",
      line: "A refreshing cleanse for excess oil and build-up.",
      short: "For excess oil and build-up",
      category: "wash",
      size: "280 ml",
      price: "S$65.00",
      description:
        "Refreshing Scalp and Voluminous Hair. Silicone-free formula; deeply cleanses scalp and hair to remove excess oil and buildup, supporting scalp freshness.",
      spot: { x: 0.5795, y: 0.4156 },
    },
    {
      slug: "silky-smooth-conditioner",
      name: "Silky Smooth Conditioner",
      line: "Conditioning for softer, more manageable lengths.",
      category: "care",
      size: "280 ml",
      price: "S$65.00",
      description: "Silky Hydration and Smooth Hair.",
      spot: { x: 0.491, y: 0.4823 },
    },
    {
      slug: "scalp-soothing-essence",
      name: "Scalp Soothing Essence",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description: "Soothing Repair and Nourishing Care.",
      // The one supplied cut-out ("KOMO Scalp Soothing Essence
      // Bottle_transparent.png", trimmed to the bottle: 571×1379).
      bottle: {
        src: "/images/product/scalp-soothing-essence.png",
        width: 571,
        height: 1379,
        alt: "A white KOMO Scalp Soothing Essence bottle with a grey pump, 100 ml",
      },
    },
    {
      slug: "scalp-purifying-essence",
      name: "Scalp Purifying Essence",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description: "Dandruff Control and Refreshing Comfort.",
    },
    {
      slug: "scalp-oil-balancing-essence",
      name: "Scalp Oil Balancing Essence",
      line: "Leave-in care for roots that feel oily.",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description:
        "Oil Balancing and Lasting Freshness. Nourishes and helps control excess oil and buildup, supporting scalp clarity and comfort.",
      spot: { x: 0.4935, y: 0.6566 },
    },
    {
      slug: "scalp-hydrating-essence",
      name: "Scalp Hydrating Essence",
      line: "Moisture for a scalp that feels dry.",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description: "Deep Hydration and Scalp Nourishment.",
      spot: { x: 0.5204, y: 0.6822 },
    },
    {
      slug: "scalp-refreshing-essence",
      name: "Scalp Refreshing Essence",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description: "Soothing Repair and Comfort Care.",
    },
    {
      slug: "strengthening-essence",
      name: "Strengthening Essence",
      category: "nourish",
      size: "100 ml",
      price: "S$160.00",
      description: "Strengthening and Hair Loss Control.",
    },
  ] as Omit<RangeProduct, "href">[]
).map((item) => ({ ...item, href: productHref(item.slug) }));

/**
 * Product categories, listed beneath the photograph in place of every
 * product. From KOMO's product price list (Category column): Wash (the
 * shampoos), Care (the conditioner) and Nourish (the scalp essences). Their
 * links (anchors on the Products & Ingredients page) are UNCONFIRMED.
 */
export const rangeCategories = [
  { id: "wash", name: "Wash", href: "/products-and-ingredients/#wash" },
  { id: "care", name: "Care", href: "/products-and-ingredients/#care" },
  { id: "nourish", name: "Nourish", href: "/products-and-ingredients/#nourish" },
];

// The Chinese site (src/content/i18n.ts).
localise({ productRange, rangeProducts, rangeCategories });
