/**
 * 00 Header — labels, menu items, languages, the Book Now link and the two
 * icon links (WhatsApp, call).
 *
 * Menu items carry their destinations (docs/content/CTA_Destination_Map.csv).
 * One whose page is not live yet is shown greyed, not as a link, until the
 * page is opened in src/content/launch.ts.
 *
 * Languages: the EN / 中文 toggle is in place; the Chinese site is added
 * later and wired to `onLanguageChange` in SiteHeader.
 */
import { localise, tr } from "@/content/i18n";
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { publicLinks } from "@/content/routes";

export type MenuLink = {
  label: string;
  href: string;
  /** Shown, never a link (the owner, 9 December 2026). */
  disabled?: boolean;
  /** Its page is in private review: listed in the private preview only,
      and on the public site once the page is opened (routes.ts,
      publicLinks). */
  review?: boolean;
  /** Never a link, in every build, the private preview included: shown as
      greyed text (the owner, 16 December 2026). */
  locked?: boolean;
  /** Left out of the menu in every build (routes.ts, publicLinks). */
  hidden?: boolean;
  /** Pages listed beneath it, smaller. */
  children?: { label: string; href: string; review?: boolean; locked?: boolean; hidden?: boolean }[];
};

// Every item is shown; one whose page is not live yet is greyed and not a
// link (src/content/routes.ts, linkProps).
export const menuLinks: MenuLink[] = publicLinks([
  // First (the owner, 23 December 2026: "add a home link in the menu").
  { label: "Home", href: "/" },
  {
    label: "Treatments",
    href: "/treatments/",
    // A link again (the owner, 20 December 2026): the treatment menu is
    // the guide's W04 and open in both languages. It was greyed from 17
    // December; to grey it again, add `locked: true`.
    // Off the menu (the owner, 24 December 2026, meeting head office's
    // "four menu items"): the treatment pages stay live for search and are
    // reached from links inside the pages. Remove `hidden` to list it again.
    hidden: true,
    children: [
      { label: "Signature Scalp Care", href: "/treatments/scalp-care/signature/" },
      { label: "Advanced Scalp Care", href: "/treatments/scalp-care/advanced/" },
      { label: "Aromatic Waterfall Relaxing Scalp SPA", href: "/treatments/head-spa/waterfall/" },
      {
        label: "Moisturising Cuticle Hair Care",
        href: "/treatments/hair-care/moisturising-cuticle/",
      },
    ],
  },
  // Second, after the treatments, as the approved menu order has it
  // (docs/content/KOMO_Homepage_Content.md, Section 01). The Phase 2 build
  // pack's concern pages, in private review. No approved Chinese wording
  // yet: the labels stay in English on the Chinese site.
  {
    label: "Scalp & Hair Concerns",
    href: "/scalp-hair-concerns/",
    review: true,
    locked: true,
    // Phase 02: off the menu (the owner, 17 December 2026), its two
    // pages with it. Remove `hidden` to list it again.
    hidden: true,
    children: [
      {
        label: "Oily Scalp & Buildup",
        href: "/scalp-hair-concerns/oily-scalp/",
        review: true,
        locked: true,
      },
      {
        label: "Dry, Flaky or Itchy Scalp",
        href: "/scalp-hair-concerns/flaky-itchy-scalp/",
        review: true,
        locked: true,
      },
    ],
  },
  // Phase 02: off the menu (the owner, 17 December 2026).
  {
    label: "Products & Ingredients",
    href: "/products-and-ingredients/",
    locked: true,
    hidden: true,
  },
  { label: "Your First Visit", href: "/first-visit/" },
  {
    label: "About KOMO",
    href: "/about/",
    // The Phase 2 build pack's P2-11, in private review: listed in the
    // private preview only.
    children: [
      {
        label: "How Scalp Imaging Works",
        href: "/about/scalp-imaging/",
        review: true,
        locked: true,
        // Phase 02: off the menu (the owner, 17 December 2026).
        hidden: true,
      },
    ],
  },
  { label: "Locations", href: "/locations/" },
]);

export const languages = [
  { code: "en", label: "EN", name: "English" },
  { code: "zh-Hans", label: "中文", name: "简体中文" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

/** The header's own label (the owner, 8 December 2026). Only the top bar:
    "Request a Visit" stays everywhere else on the site. */
export const HEADER_CTA = tr("Request a visit");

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

/** Phones: the glass dock of icon keys at the bottom right (SiteHeader.tsx;
    the owner, 23 December 2026). `BAR_LABEL` names it for screen readers;
    each key is named by its link's label. */
export const BAR_LABEL = tr("Contact KOMO");

// The Chinese site (src/content/i18n.ts).
localise({ menuLinks, languages, HEADER_CTA_HREF, HEADER_WHATSAPP, HEADER_CALL });
