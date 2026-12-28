/** 01b The KOMO approach — copy shown over the second hero photograph. */
import { localise } from "@/content/i18n";
export const approach = {
  eyebrow: "The KOMO approach",
  h2: "True wellness begins at the roots.",
  // The heading's two lines (the owner, 24 December 2026: "title in 2 lines").
  h2Lines: ["True wellness begins", "at the roots."],
  // The bold opening line, in two lines and without the dash (the owner,
  // 28 December 2026).
  statement: [
    "Scalp Wellness goes beyond beauty.",
    "It’s health, balance, and a modern lifestyle.",
  ],
  body: [
    "KOMO redefines care from the roots to within, restoring the dialogue between body and mind.",
    "We help you reconnect with balance in a fast-paced life.",
  ],
  link: { label: "About KOMO", href: "/about/" },
};

// The Chinese site (src/content/i18n.ts).
localise({ approach });
