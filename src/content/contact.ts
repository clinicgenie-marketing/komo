/**
 * Shared contact destinations for the homepage.
 *
 * WhatsApp numbers as supplied in the contact sheet (6 Dec 2026), in
 * international format, digits only. Orchard's primary number matches the
 * official Linktree link (https://wa.me/6580877376) and is live. The sheet
 * marks the rest "Check": they are recorded here but not linked anywhere
 * until each is confirmed active and monitored.
 *
 * UNCONFIRMED: the legal-page URLs below.
 */
export const ORCHARD_WHATSAPP: string | null = "6580877376";

/** Supplied, awaiting confirmation: do not link until verified. */
export const UNVERIFIED_WHATSAPP = {
  /** Orchard's second number. */
  orchardSecondary: "6590514555",
  /** One Holland Village (the sheet has SMS configured: sms:+6582759988). */
  hollandVillage: "6582759988",
  greatWorld: "6582596681",
} as const;

/** WhatsApp link to Orchard carrying `message` (decoded by WhatsApp, editable there). */
export function orchardWhatsAppHref(message: string) {
  const text = `text=${encodeURIComponent(message)}`;
  return ORCHARD_WHATSAPP ? `https://wa.me/${ORCHARD_WHATSAPP}?${text}` : `https://wa.me/?${text}`;
}

// Footer "Information" group routes (Section 11 of the content file); the
// pages are not in this project and the paths are unconfirmed.
export const PRIVACY_POLICY_HREF = "/privacy-policy/";
export const BOOKING_TERMS_HREF = "/booking-and-trial-terms/";

/** The one anchor every visit request on the homepage points to (Section 09). */
export const VISIT_ANCHOR = "arrange-your-visit";
export const VISIT_HREF = `#${VISIT_ANCHOR}`;
