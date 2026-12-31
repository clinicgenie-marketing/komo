/**
 * The KOMO Product Matrix: head office's product families, in their
 * wording (review "新加坡新建官网优化意见", applied 24 December 2026). It
 * takes the place of the named products on the homepage; no product has a
 * page or a link (Products & Ingredients is retired, src/content/launch.ts).
 */
import { localise } from "@/content/i18n";

export const productMatrix = {
  // Head office's own name for the section (the owner, 31 December 2026).
  heading: "KOMO Product Matrix",
  items: [
    { name: "Purify", family: "Deep cleansing", text: "Deep cleansing of scalp & follicles, restoring scalp barrier." },
    { name: "Wash", family: "Shampoo care", text: "Shampoo targeting different problems and restoring scalp microbiome balance." },
    { name: "Nourish", family: "Scalp nutrients", text: "Plant-based nutrition to hydrate, strengthen, and rebalance scalp." },
    { name: "Care", family: "Hair repair", text: "Targeted repair and rejuvenation for strong, resilient hair." },
    { name: "Treat", family: "Corrective solutions", text: "Personalised corrective solutions addressing scalp & hair concerns." },
    { name: "Style", family: "Hair styling", text: "Tailored hair styling and shaping with professional finishing care." },
    // Their seventh family, "Body: Holistic body care", is left out: head
    // office's point 18, wording strictly on scalp and hair (31 December 2026).
  ],
};

// The Chinese site (src/content/i18n.ts).
localise({ productMatrix });
