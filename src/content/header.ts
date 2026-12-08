/**
 * 00 Header — labels, menu items, languages and the Request a Visit link.
 *
 * Menu items carry their destinations (docs/content/CTA_Destination_Map.csv).
 * One whose page is not public yet is left out of the menu until the page
 * is opened in src/content/launch.ts.
 *
 * Languages: the EN / 中文 toggle is in place; the Chinese site is added
 * later and wired to `onLanguageChange` in SiteHeader.
 */
import { publicLinks } from "@/content/routes";

// Only the pages that are public in this launch phase (src/content/launch.ts).
export const menuLinks: { label: string; href: string }[] = publicLinks([
  { label: "Treatments", href: "/treatments/" },
  { label: "Products & Ingredients", href: "/products-and-ingredients/" },
  { label: "Your First Visit", href: "/first-visit/" },
  { label: "About KOMO", href: "/about/" },
  { label: "Locations", href: "/locations/" },
]);

export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "zh-Hans", label: "中文", name: "简体中文" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export const HEADER_CTA = "Request a Visit";

/** The header's "Request a Visit": the Contact page, with the visit request
    form (src/pages/Contact.tsx). */
export const HEADER_CTA_HREF = "/contact/";
