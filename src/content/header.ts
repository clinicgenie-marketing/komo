/**
 * 00 Header — labels, menu items, languages, the Book Now link and the two
 * icon links (WhatsApp, call).
 *
 * Menu items carry their destinations (docs/content/CTA_Destination_Map.csv).
 * One whose page is not public yet is left out of the menu until the page
 * is opened in src/content/launch.ts.
 *
 * Languages: the EN / 中文 toggle is in place; the Chinese site is added
 * later and wired to `onLanguageChange` in SiteHeader.
 */
import { ORCHARD_WHATSAPP } from "@/content/contact";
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

/** The header's own label (the owner, 8 December 2026). Only the top bar:
    "Request a Visit" stays everywhere else on the site. */
export const HEADER_CTA = "Book Now";

/** The header's "Book Now": the Contact page, with the visit request form
    (src/pages/Contact.tsx). */
export const HEADER_CTA_HREF = "/contact/";

/**
 * The bar's two icon links, right, before Book Now. Icon only: `label` is
 * the accessible name and the tooltip.
 *
 * Both use Orchard's confirmed number (src/content/contact.ts), the only
 * number the contact sheet does not mark "Check".
 * UNCONFIRMED: that this number takes voice calls. Swap HEADER_CALL.href if
 * the outlet's telephone line is a different number.
 */
export const HEADER_WHATSAPP = ORCHARD_WHATSAPP
  ? { label: "Message KOMO on WhatsApp", href: `https://wa.me/${ORCHARD_WHATSAPP}` }
  : null;

export const HEADER_CALL = ORCHARD_WHATSAPP
  ? { label: "Call KOMO", href: `tel:+${ORCHARD_WHATSAPP}` }
  : null;
