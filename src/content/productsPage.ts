/**
 * /products-and-ingredients/ (W18): the Phase 1 field guide's page
 * (KOMO_Phase_1_Implementation_Guide, 18 December 2026, pages 71 to 74),
 * built to it on 21 December 2026 (the owner: "build according to guide").
 *
 * The visitor's question: "Is the essence for the lengths?" It is applied
 * to the scalp; conditioner goes on the lengths. The guide asks for a real
 * label to explain where the product goes, and never to imply that an
 * ingredient guarantees a change in hair growth.
 *
 * The opening photograph is the studio's own of the five scalp essences,
 * the Scalp Oil Balancing Essence label legible at the back. The guide's
 * close-up of the local bottle's front and back (its ingredient list) is
 * still to be supplied. The S$65 conditioner line stays off until it is
 * reconfirmed (the guide's V07).
 *
 * Page: src/pages/ProductsAndIngredients.tsx.
 */
import { localise } from "@/content/i18n";
import { images } from "@/content/images";
import { WHATSAPP } from "@/content/locationsPage";
import { rangeProducts, type RangeCategory } from "@/content/productRange";

export const productsPage = {
  opening: {
    title: "KOMO products and ingredients",
    lead: "What did your therapist use at the basin? Start with the name on the bottle. The same brand can appear on a shampoo, conditioner and scalp essence, each with different directions.",
    action: { label: "Explore scalp care", href: "/treatments/scalp-care/" },
    // The six scalp essences, 100 ml (the owner, 21 December 2026).
    image: images.sessions.essences100,
    focus: "40% 52%",
  },
  closerLook: {
    id: "scalp-oil-balancing-essence",
    heading: "A closer look at Scalp Oil Balancing Essence",
    paragraphs: [
      "This is a leave in essence applied to the scalp. The label lists horse chestnut seed extract, niacinamide and menthol among its ingredients. These are three examples from the formula. Check the packaging for the full list.",
    ],
    // An essence applied to the scalp, as the paragraph says.
    photo: images.sessions.signatureHero,
  },
  /**
   * The KOMO range (the owner, 21 December 2026: "why the product page so
   * empty?"): every product on KOMO's price list, by its category, with
   * the list's own name, size and description. No prices: the guide keeps
   * them off until reconfirmed (V07). The homepage's Wash, Care and
   * Nourish links land on these groups (src/content/productRange.ts).
   * The heading and introduction are not in the guide: to approve.
   */
  range: {
    id: "range",
    heading: "The KOMO range",
    intro:
      "Shampoos for the wash, a conditioner for the lengths and scalp essences for the roots. Ask your consultant which suits your scalp before you choose.",
    groups: (
      [
        { id: "wash", name: "Wash", note: "Shampoos" },
        { id: "care", name: "Care", note: "Conditioner" },
        { id: "nourish", name: "Nourish", note: "Scalp essences" },
      ] as { id: RangeCategory; name: string; note: string }[]
    ).map((group) => ({
      ...group,
      products: rangeProducts
        .filter((item) => item.category === group.id)
        .map(({ slug, name, size, description }) => ({ slug, name, size, description })),
    })),
  },
  questions: [
    {
      question: "How do I check a particular ingredient?",
      answer:
        "Bring the exact product name or a clear photograph of the label. Ask your consultant to show you the bottle used for your session. Compare the full ingredient list on that bottle with the ingredient you are checking.",
    },
    {
      question: "Reading a bottle at home",
      answer:
        "Start with the product name, then look for the ingredient list and directions on your own bottle. If two labels look different, bring a photo of each and we can compare them with the product at the studio.",
    },
    {
      question: "Scalp or lengths?",
      answer:
        "The scalp essence is used at the roots. A conditioner such as Silky Smooth Conditioner is worked through damp lengths and ends before rinsing. Check the directions for the particular product you have.",
    },
    {
      question: "Will every treatment use this essence?",
      answer:
        "The product can vary with the service and the focus of your visit. Ask your consultant what they plan to use before you begin.",
    },
    {
      question: "Can I ask before visiting?",
      answer:
        "Yes. Tell us the name of the product and what you would like to check. If it was used during an earlier visit, tell us the outlet and the session name.",
      link: { label: "Ask about a product", href: "/contact/" },
    },
    {
      question: "Where will I see an essence used?",
      answer:
        "Signature and Advanced both include a scalp essence. The formula depends on the focus you choose with your consultant.",
      link: { label: "Compare scalp care", href: "/treatments/scalp-care/" },
    },
  ],
  /** "Still deciding?" closes the page (the shared invitation's place). */
  closing: {
    heading: ["Still deciding?"],
    body: ["Tell us what you’d like from your visit."],
    cta: { label: "Request a visit", href: "/contact/#visit-form" },
    link: WHATSAPP ? { label: "Chat on WhatsApp", href: WHATSAPP } : undefined,
  },
};

// The Chinese site (src/content/i18n.ts).
localise({ productsPage });
