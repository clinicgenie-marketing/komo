/** 01b The KOMO approach — copy shown over the second hero photograph. */
import { localise } from "@/content/i18n";
export const approach = {
  eyebrow: "The KOMO approach",
  h2: "True wellness begins at the roots.",
  // The heading's two lines (the owner, 24 December 2026: "title in 2 lines").
  h2Lines: ["True wellness begins", "at the roots."],
  // The bold opening line, head office's words as supplied (second round,
  // 31 December 2026).
  statement: ["Scalp Wellness is not beauty—it’s health, balance, and a modern lifestyle."],
  body: [
    // Head office's line without its "restoring the dialogue between body
    // and mind" (point 18, strictly scalp and hair, 31 December 2026).
    "KOMO redefines care from the roots to within.",
    "We help you reconnect with balance in a fast-paced life.",
  ],
  link: { label: "About KOMO", href: "/about/" },
};

// The Chinese site (src/content/i18n.ts).
localise({ approach });
