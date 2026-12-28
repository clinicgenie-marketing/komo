/**
 * 09 Footer — copy and link order from docs/content/KOMO_Homepage_Content.md
 * (Section 11) and storyboard Section 09.
 *
 * Destinations reuse the routes already used on the homepage (header menu,
 * Sections 05–09). Entries marked UNCONFIRMED have no existing route in the
 * project; they follow the same /section/page/ pattern and need checking.
 */
import { localise, tr } from "@/content/i18n";
import { BOOKING_TERMS_HREF, PRIVACY_POLICY_HREF } from "@/content/contact";
import { POLICY_PREVIEW, publicLinks } from "@/content/routes";

export const FOOTER_NAME = tr("KOMO Wellness Singapore");
/** Set beneath the wordmark. */
export const FOOTER_PLACE = tr("Singapore");
/** The official brand line, beneath the logo: these exact words, in
    English on both sites (no approved Chinese wording has been supplied). */
export const FOOTER_TAGLINE = "Where Science Meets Refinement";

export type FooterLink = {
  label: string;
  href: string;
  /** Shown, never a link (as the header menu's, src/content/header.ts). */
  disabled?: boolean;
  /** Its page is in private review: listed in the private preview only,
      and on the public site once the page is opened (routes.ts,
      publicLinks). */
  review?: boolean;
  /** Left out in every build (routes.ts, publicLinks). */
  hidden?: boolean;
};
/** `wide`: on phones the group spans the full width beneath the others,
    its links in a row (the Editorial Directory, 10 December 2026). */
export type FooterGroup = { title: string; links: FooterLink[]; wide?: boolean };

const allFooterGroups: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      // Shown, not a link, until the Treatments page is ready to go live
      // (the owner, 11 December 2026). To open it, remove `disabled`.
      // "Treatments", as the header menu (the owner, 14 December 2026;
      // "All Services" before).
      // Phase 02: hidden from the footer (the owner, 17 December 2026), as
      // are Scalp & Hair Concerns, Products & Ingredients and Scalp Imaging
      // below. Remove `hidden` to list one again.
      { label: "Treatments", href: "/treatments/", disabled: true, hidden: true },
      // The approved order (docs/content/KOMO_Homepage_Content.md,
      // Section 11). In private review (the Phase 2 build pack).
      { label: "Scalp & Hair Concerns", href: "/scalp-hair-concerns/", review: true, hidden: true },
      { label: "Products & Ingredients", href: "/products-and-ingredients/", hidden: true }, // as Section 05
      // "Guides" removed (the owner, 17 December 2026).
    ],
  },
  {
    title: "About",
    links: [
      { label: "About KOMO", href: "/about/" }, // header menu
      // "Our Team" removed (the owner, 17 December 2026).
      { label: "Scalp Imaging", href: "/about/scalp-imaging/", hidden: true }, // as Section 04 (unconfirmed)
    ],
  },
  {
    title: "Visit",
    wide: true,
    links: [
      { label: "Your First Visit", href: "/first-visit/" }, // header menu
      { label: "Locations", href: "/locations/" }, // the outlet directory
      { label: "Contact", href: "/contact/" }, // the visit request form (src/pages/Contact.tsx)
    ],
  },
];

/** The columns as shown: links to pages that are not public in this launch
    phase are left out (src/content/launch.ts), and so is a column with
    none left. */
export const footerGroups: FooterGroup[] = allFooterGroups
  .map((group) => ({ ...group, links: publicLinks(group.links) }))
  .filter((group) => group.links.length > 0);

/** The live site's legal links: unchanged while the policy pages are held. */
const publishedLegalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: PRIVACY_POLICY_HREF }, // as Section 08 (unconfirmed)
  { label: "Website Terms", href: "/website-terms/" }, // UNCONFIRMED
  { label: "Booking and Trial Terms", href: BOOKING_TERMS_HREF }, // as Section 08 (unconfirmed)
];

/** Private preview only (POLICY_PREVIEW, local development): the same three
    labels, pointing at the Phase 03 draft pages on their intended routes. */
const previewLegalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy/" },
  { label: "Website Terms", href: "/website-terms/" },
  { label: "Booking and Trial Terms", href: "/booking-terms/" },
];

export const legalLinks: FooterLink[] = publicLinks(
  POLICY_PREVIEW ? previewLegalLinks : publishedLegalLinks,
);

/** The closing line: "© <year> <holder>. All rights reserved." then the
    site's maker, linked. */
export const FOOTER_COPYRIGHT_HOLDER = FOOTER_NAME;
export const FOOTER_RIGHTS = tr("All rights reserved.");
export const FOOTER_MAKER = {
  lead: "Powered by",
  name: "Clinic Genie",
  href: "https://www.clinic-genie.com/",
};

// The Chinese site (src/content/i18n.ts).
localise({ footerGroups, legalLinks, FOOTER_COPYRIGHT_HOLDER, FOOTER_MAKER });
