/**
 * 00 Header — labels, menu items, languages and booking choices.
 *
 * Menu items carry their destinations (docs/content/CTA_Destination_Map.csv).
 * One whose page is not built yet is shown but not clickable until its path
 * is added to src/content/routes.ts.
 *
 * Languages: the EN / 中文 toggle is in place; the Chinese site is added
 * later and wired to `onLanguageChange` in SiteHeader.
 */
import { VISIT_HREF } from "@/content/contact";
import { sessions } from "@/content/sessions";

export const menuLinks: { label: string; href: string }[] = [
  { label: "Services", href: "/treatments/" },
  { label: "Scalp & Hair Concerns", href: "#concerns" }, // homepage Section 02
  { label: "Your First Visit", href: "/first-visit/" },
  { label: "About KOMO", href: "/about/" },
  { label: "Locations", href: "/locations/" },
];

export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "zh-Hans", label: "中文", name: "简体中文" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export const HEADER_CTA = "Request a Visit";

/**
 * The header's booking list. Each choice goes to the booking block (Section
 * 08), which arrives at its "Choose a session" placeholder: by the brief,
 * only an explicit request from Section 03 preselects a session.
 */
export const bookingChoices = [
  ...sessions.map((session) => ({ label: session.short })),
  { label: "Help Me Choose" },
].map((choice) => ({ ...choice, href: VISIT_HREF }));
