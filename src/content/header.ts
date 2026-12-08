/**
 * 00 Header — labels, menu items, languages and booking choices.
 *
 * Menu items carry their destinations (docs/content/CTA_Destination_Map.csv).
 * One whose page is not public yet is left out of the menu until the page
 * is opened in src/content/launch.ts.
 *
 * Languages: the EN / 中文 toggle is in place; the Chinese site is added
 * later and wired to `onLanguageChange` in SiteHeader.
 */
import { publicLinks } from "@/content/routes";
import { treatments } from "@/content/treatments";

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

/** Set above the header's booking list. */
export const BOOKING_LABEL = "Which treatment are you considering?";

/**
 * The header's booking list: the treatment categories (src/content/
 * treatments.ts, so the list follows the treatment menu) and "Help Me
 * Choose".
 */
/**
 * Every choice opens the "Request a visit" form at /first-visit/, from the
 * homepage (`href`) and from every other page (`pageHref`) alike, with the
 * choice preselected.
 */
export const bookingChoices = [
  // `service` is the form's own value for the choice (firstVisitPage.ts).
  ...treatments.map((treatment) => ({ label: treatment.name, service: treatment.id as string })),
  { label: "Help Me Choose", service: "help" },
].map(({ label, service }) => {
  const form = `/first-visit/?service=${service}#visit-form`;
  return { label, href: form, pageHref: form };
});
