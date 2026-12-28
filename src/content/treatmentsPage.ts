/**
 * /treatments/ (P003, Phase 02): the Treatments overview.
 *
 * PROVISIONAL COPY from docs/content/phase 02/P003_Treatments_r1.1.md, for
 * layout approval; replace here after review. Link labels and destinations
 * follow docs/content/CTA_Destination_Map.csv (English P003 rows) exactly.
 *
 * The menu itself (categories and their descriptions, treatment names,
 * durations, statements and options) is not repeated here: it comes from
 * src/content/treatments.ts, the site's record of the official treatment
 * content (docs/content/KOMO_Treatment_Content.csv).
 */
import { localise, tr } from "@/content/i18n";
import { images } from "@/content/images";
import { treatments, type TreatmentId } from "@/content/treatments";

export const treatmentsPage = {
  title: "Scalp Care, Head Spa & Hair Treatments | KOMO",
  h1: "Scalp care, hair care or a little time to unwind?",
  intro: {
    heading: "Treatments at KOMO Singapore",
    body: "Perhaps your roots feel heavy by midday, or the ends of your hair catch when you brush. You might simply be looking forward to a head massage. Start with what brings you here.",
    /** Where the introduction points visitors who are unsure. */
    help: { label: "Help me choose", href: "/contact/?service=help#visit-form" },
    image: images.mirror.discussion,
    focus: "50% 40%",
  },
  navLabel: "Treatment categories",
  /** Beneath the five categories. */
  timeNote:
    "Times shown cover the treatment. Allow a little longer for your consultation.",
  deciding: {
    heading: "Still deciding?",
    body: "Tell us what you notice most and how much time you have. We can narrow the choice down together.",
    action: { label: "Help me choose", href: "/contact/?service=help#visit-form" },
  },
  before: {
    heading: "Before your visit",
    body: "If you’ve recently coloured or permed your hair, tell us when. If you avoid a particular ingredient, send its name so we can discuss the products before you come.",
    scope: "KOMO provides cosmetic scalp and hair care. A doctor can assess ongoing symptoms or concerns about hair loss.",
    links: [
      { label: "Plan your first visit", href: "/first-visit/" },
      { label: "Find a studio", href: "/locations/" },
    ],
  },
};

/** The five categories of the official KOMO Treatment Menu, in its order
    (The Unfolding Collection V1.0, the owner's brief, 11 December 2026). */
const CATEGORY_ORDER: TreatmentId[] = [
  "scalp-care",
  "scalp-spa",
  "hair-care",
  "deep-scalp-care",
  "featured-treatment",
];

export const treatmentCategories = CATEGORY_ORDER.map((id) =>
  treatments.find((item) => item.id === id)!,
);

/**
 * Detail pages (Phase 03) for the three treatments P003 features, keyed by
 * the treatment's name in the menu, in the page's language (tr: on the
 * Chinese site the menu's names are Chinese).
 */
export const treatmentDetailLinks: Record<string, { label: string; href: string }> = {
  // Labels from P003 and the CTA map; the URLs are the built treatment
  // pages (src/content/launch.ts), not the map's draft ones.
  [tr("Signature Scalp Care")]: {
    label: "Explore Signature Scalp Care",
    href: "/treatments/scalp-care/signature/",
  },
  // Label provisional, after Signature's.
  [tr("Advanced Scalp Care")]: {
    label: "Explore Advanced Scalp Care",
    href: "/treatments/scalp-care/advanced/",
  },
  [tr("Aromatic Waterfall Relaxing Scalp SPA")]: {
    label: "Explore Aromatic Waterfall Relaxing Scalp SPA",
    href: "/treatments/head-spa/waterfall/",
  },
  [tr("Moisturising Cuticle Hair Care")]: {
    label: "Explore Moisturising Cuticle Hair Care",
    href: "/treatments/hair-care/moisturising-cuticle/",
  },
};

/**
 * The category subpages (src/content/treatmentSubpages.ts), keyed by the
 * category's id. Labels are provisional: P003's brief supplies no wording
 * for these links.
 */
export const treatmentCategoryLinks: Record<string, { label: string; href: string }> = {
  "scalp-care": { label: "Explore Scalp Care", href: "/treatments/scalp-care/" },
  "deep-scalp-care": { label: "Explore Deep Scalp Care", href: "/treatments/deep-scalp-care/" },
  "hair-care": { label: "Explore Hair Care", href: "/treatments/hair-care/" },
  "scalp-spa": { label: "Compare head spas", href: "/treatments/head-spa/" },
  // Featured Treatment has no page of its own (field guide W09, 20
  // December 2026): its three sessions are listed here in full, each with
  // its own anchor (#tension-relief-therapy), so no link leads away.
};

// The Chinese site (src/content/i18n.ts).
localise({ treatmentsPage, treatmentDetailLinks, treatmentCategoryLinks });
