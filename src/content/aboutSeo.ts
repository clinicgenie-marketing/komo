/**
 * /about/: the facts behind the page's link preview and structured data
 * (About Page Content V2.0, SEO-07 to SEO-10).
 *
 * vite.config.ts (aboutSeo) reads this file while the site is built and
 * writes into the built About page: its canonical address, its Open Graph
 * tags and one JSON-LD block (the organisation, the page, and each open
 * outlet as a local business of that organisation). All of them need the
 * site's production address, so none is written until SITE_URL is set to
 * it (vite.config.ts): a Vercel preview address is never used.
 *
 * This file has no imports, so the build can read it as it reads
 * src/content/launch.ts. It therefore repeats a few facts that other
 * content files own. Each is checked against its owner on every build,
 * and the build stops if they differ:
 *   - an outlet's address   src/content/outlets.ts
 *   - an outlet's telephone src/content/contact.ts
 *   - the brand line        src/content/footer.ts
 * Change a fact in its owner first, then here.
 *
 * OPEN OUTLETS ONLY. Great World is announced, not open: it has no entry.
 *
 * LEFT OUT until KOMO confirms them: opening hours, a telephone number for
 * One Holland Village (the contact sheet marks its number "Check"), social
 * profiles, a founding date, and any rating, review, award, patent,
 * certification or medical markup.
 */
export type SeoOutlet = {
  /** The outlet's name, as the site writes it. */
  name: string;
  /** Its own page. It is in the structured data only while that page is
      public (src/content/launch.ts). */
  path: string;
  /** Street, unit and building: outlets.ts writes the address as
      "<streetAddress>, Singapore <postalCode>." */
  streetAddress: string;
  postalCode: string;
  /** International format. Only a number contact.ts holds as confirmed. */
  telephone?: string;
  /** An approved photograph of this outlet (public/images). */
  image: string;
  /** The Google Maps link the site already gives for it (outlets.ts). */
  map: string;
};

export const ABOUT_SEO = {
  /** The page (src/content/launch.ts, P002). */
  path: "/about/",
  /** The footer's name for the site (src/content/footer.ts, FOOTER_NAME). */
  siteName: "KOMO Wellness Singapore",
  locale: "en_SG",
  language: "en-SG",

  /**
   * The picture in a link preview: a 1200 × 630 crop of the hero's
   * photograph (public/images/scenes/first-look-discussion.jpg, from 170px
   * in, at its full height), saved as a JPEG so messaging apps show it.
   * If that photograph is replaced, cut this again.
   */
  shareImage: {
    path: "/images/about/share-about.jpg",
    width: 1200,
    height: 630,
    alt: "A KOMO consultant sits beside a guest as she writes on a tablet, among green plants",
  },

  organization: {
    name: "KOMO Wellness",
    alternateName: "KOMO Wellness Singapore",
    /** As the page's own opening words describe it. */
    description:
      "KOMO Wellness brings scalp care, hair care and head spa rituals together in Singapore, at LANDMARK Orchard and One Holland Village.",
    /** The official brand line (src/content/footer.ts, FOOTER_TAGLINE). */
    slogan: "Where Science Meets Refinement",
    /** The KOMO brandmark, 180 × 180 (public/apple-touch-icon.png). */
    logo: { path: "/apple-touch-icon.png", width: 180, height: 180 },
  },

  outlets: [
    {
      name: "KOMO Wellness LANDMARK Orchard",
      path: "/locations/landmark-orchard/",
      streetAddress: "501 Orchard Road, #03-03A, LANDMARK Orchard",
      postalCode: "238880",
      // Orchard's own number, the one the header's call and WhatsApp links
      // use (src/content/contact.ts, ORCHARD_WHATSAPP). contact.ts notes
      // that KOMO has yet to confirm it takes voice calls.
      telephone: "+6580877376",
      image: "/images/location/orchard/komo-orchard-storefront.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=KOMO+Scalp+Wellness+501+Orchard+Road+Singapore+238880",
    },
    {
      name: "KOMO Wellness One Holland Village",
      path: "/locations/one-holland-village/",
      streetAddress: "7 Holland Village Way, #03-11, One Holland Village",
      postalCode: "275748",
      image: "/images/location/holland-village/komo-holland-village-storefront.jpg",
      map: "https://www.google.com/maps/search/?api=1&query=KOMO+Scalp+Wellness+7+Holland+Village+Way+Singapore+275748",
    },
  ] as SeoOutlet[],
};
