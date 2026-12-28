/**
 * The KOMO Product Matrix: head office's seven product families, in their
 * wording (review "新加坡新建官网优化意见", applied 24 December 2026). It
 * takes the place of the named products on the homepage; no product has a
 * page or a link (Products & Ingredients is retired, src/content/launch.ts).
 */
import { localise } from "@/content/i18n";

export const productMatrix = {
  // "KOMO Product Matrix" in head office's review; the owner (24 December
  // 2026): it does not sound right for guests. "KOMO Collection" is the
  // name head office's own global site gives this section.
  heading: "KOMO Collection",
  items: [
    { name: "Purify", family: "Deep cleansing", text: "Deep cleansing of scalp & follicles, restoring scalp barrier." },
    { name: "Wash", family: "Shampoo care", text: "Shampoo targeting different problems and restoring scalp microbiome balance." },
    { name: "Nourish", family: "Scalp nutrients", text: "Plant-based nutrition to hydrate, strengthen, and rebalance scalp." },
    { name: "Care", family: "Hair repair", text: "Targeted repair and rejuvenation for strong, resilient hair." },
    { name: "Treat", family: "Corrective solutions", text: "Personalised corrective solutions addressing scalp & hair concerns." },
    { name: "Style", family: "Hair styling", text: "Tailored hair styling and shaping with professional finishing care." },
    { name: "Body", family: "Holistic body care", text: "Holistic body and neck care to relieve stress and enhance relaxation." },
  ],
};

// The Chinese site (src/content/i18n.ts).
localise({ productMatrix });
