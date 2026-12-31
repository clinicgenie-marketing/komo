/**
 * /contact/: Contact KOMO, with the visit request form and the other ways to
 * reach an outlet. "What to expect" stays on /first-visit/
 * (src/content/firstVisitPage.ts).
 *
 * The English page's opening and help follow the Phase 1 field guide
 * (`contactGuide`, at the foot of this file).
 *
 * PROVISIONAL COPY. The page's introduction is a working draft for review;
 * the form's copy is P016's (docs/content/phase 02/P016_Your_First_Visit_r1.1.md),
 * moved here unchanged. Link labels and destinations follow
 * docs/content/CTA_Destination_Map.csv.
 *
 * THE FORM SENDS (api/visit-request.ts): see
 * src/sections/contact/BookingForm.tsx.
 */
import { isZh, localise } from "@/content/i18n";
import { images } from "@/content/images";

export const contactPage = {
  h1: "Talk to KOMO",
  intro: {
    heading: "Say hello",
    lead: "Ready to visit, have a question, or not sure where to begin? Tell us which store suits you and what’s on your mind, and your store will write back.",
    body: "Your appointment is set once the store confirms your service, date and time with you.",
    action: { label: "Request a visit", href: "#visit-form" },
    secondary: { label: "What to expect on your first visit", href: "/first-visit/" },
    // The Holland Village reception.
    image: images.outlets.hollandVillageGallery[1],
    focus: "50% 50%",
  },

  form: {
    id: "visit-form",
    // The booking form (the owner, 28 December 2026): the visitor's five
    // details, then the outlet, treatment, date and time MASE needs.
    heading: "Tell us about your visit",
    lead: "Choose your store and treatment, then a date and time that suit you. A question about your scalp or hair is welcome too.",
    /** Beside each required field's label, and its key above the fields. */
    requiredMark: "*",
    requiredNote: "* Required",
    /** At the right of an optional field's label. */
    optional: "Optional",
    /** The visitor's details, in rounded boxes. */
    fields: {
      firstName: {
        label: "First name",
        placeholder: "Please enter your first name",
        error: "Enter your first name.",
      },
      lastName: { label: "Last name", placeholder: "Please enter your last name" },
      email: {
        label: "Email",
        placeholder: "Please enter your email address",
        error: "Enter your email address.",
        invalid: "Check the email address.",
      },
      phone: {
        label: "Phone",
        placeholder: "Please enter your phone number",
        // Required since 29 December 2026: MASE books no visit without one.
        error: "Enter a phone number the store can reach you on.",
        invalid: "Check the phone number.",
      },
      message: { label: "Message", placeholder: "Please enter your message" },
    },
    /** What MASE (BOKA) needs to book a visit, after the visitor's
        details. */
    booking: {
      outlet: { label: "Store", placeholder: "Please choose a store", error: "Choose a store." },
      session: {
        label: "Treatment",
        placeholder: "Please choose a treatment",
        error: "Choose a treatment.",
        /** For a visitor still deciding (HELP_TREATMENT,
            src/lib/bookingSlots.ts): the outlet arranges it with them. */
        help: "Help me choose",
        /** More than one (up to MAX_TREATMENTS, src/lib/bookingSlots.ts). */
        add: "Add another treatment",
        remove: "Remove treatment",
        order: "Your treatments are done one after another, in this order.",
        /** {n}: the minutes of all the chosen treatments together. */
        total: "Total time: {n} min.",
      },
      date: {
        label: "Date",
        error: "Choose a date.",
        today: "Today",
        previous: "Previous month",
        next: "Next month",
      },
      time: {
        label: "Time",
        error: "Choose a time.",
        waiting: "Choose a store, a treatment and a date to see the times.",
        loading: "Finding free times",
        none: "No times left on this day. Please choose another date.",
        failed: "We could not load the times just now. Please try again, or WhatsApp us.",
        /** Under the times while they are the opening hours, not MASE's
            free times (until MASE is connected; the owner, 22 December
            2026). */
        hours: "These times follow the store’s opening hours. The store will confirm availability with you.",
      },
      minutes: "min",
    },
    submit: "Send visit request",
    /** Under the button: sending is a request, never a reserved time. */
    note: "We’ll be in touch to confirm your store, treatment, date and time. Your appointment is booked once you receive that confirmation.",
    privacyLead: "How we use your details:",
    privacy: { label: "Privacy Policy", href: "/privacy/" },
    errorSummary: "Please check the highlighted fields.",
    /** On the button while the request is on its way. */
    sending: "Sending",
    /** Under the button when the request could not be stored: what was typed
        stays in the form. */
    failed: "We could not send your request just now. Please try again, or WhatsApp us instead.",
    /** MASE refused the booking (the time was just taken, say). */
    bookingFailed: "That time could not be booked. Please choose another time, or WhatsApp us.",
    /** After the request is stored (api/visit-request.ts). */
    sent: {
      /** The local dev server only: it has no /api, so nothing is sent. */
      localTag: "Local preview: nothing was sent",
      /** When MASE has made the appointment. */
      bookedHeading: "Your appointment is booked",
      bookedBody: "See you at KOMO. If anything changes, the store will be in touch.",
      heading: "We have your visit request",
      body: "KOMO will write back to arrange your visit with you. Until then, this is not yet a confirmed appointment.",
      summary: "Your request",
      again: "Send another request",
    },
    /** Other ways to reach the outlet, on the green beneath the form. */
    otherWays: {
      heading: "Prefer to talk?",
      // Orchard's primary number, the one the header's WhatsApp button already
      // opens on every page (src/content/contact.ts). Set `pending: true` to
      // show it without a link again.
      whatsapp: { label: "WhatsApp us", href: "https://wa.me/6580877376", pending: false },
      call: { label: "Find a store to call", href: "/locations/" },
    },
  },
};

/** The open outlets only. Great World is not listed: the field guide puts
    the coming-soon notice on the Locations page alone, and never books an
    outlet that is not open (review of 19 December 2026). Orchard's value
    was "wheelock", the outlet's old name; links carrying it still select
    Orchard (OLD_OUTLET_VALUES). */
export const outletOptions: {
  value: string;
  label: string;
  disabled?: boolean;
}[] = [
  { value: "landmark-orchard", label: "LANDMARK Orchard" },
  { value: "holland", label: "One Holland Village" },
];

/** Outlet values older links may still carry, and the value each means now. */
export const OLD_OUTLET_VALUES: Record<string, string> = { wheelock: "landmark-orchard" };

/* ---------------------------------------------------------------------------
 * PHASE 1 FIELD GUIDE (KOMO_Phase_1_Implementation_Guide, 18 December 2026,
 * W19 "Contact and booking", pages 75 to 78): the English page's opening and
 * help, word for word, in the guide's phone order. The guide replaces the
 * form with KOMO's booking system; there is no booking system yet, so the
 * visit request form stays, "Book now" leads to it, and the opening speaks
 * of the visit request (marked below). English only: the Chinese page keeps
 * the opening and "Prefer to talk?" above until these are translated
 * (`contactGuide` is undefined there).
 * ------------------------------------------------------------------------- */
export type ContactGuideLink = {
  label: string;
  href: string;
  external?: boolean;
};

const WHATSAPP = contactPage.form.otherWays.whatsapp;
/** Left out while the number is unconfirmed (`pending`): never an inactive
    button on screen (the guide). */
const chat: ContactGuideLink | undefined = WHATSAPP.pending
  ? undefined
  : { label: "Chat on WhatsApp", href: WHATSAPP.href, external: true };

const guideCopy = {
  h1: "Request a visit at KOMO Singapore",
  // NOT THE GUIDE'S WORDS ("Choose your treatment, outlet and time in KOMO’s
  // booking system."): the visit request form, as on KOMO's current site (the
  // owner, 22 December 2026: five fields, no booking steps).
  lead: "Let us know where and when you’d like to visit. If you’re still choosing a treatment, tell us what you’d like from your time with us.",
  action: { label: "Request a visit", href: `#${contactPage.form.id}` },

  /** After the form, on the closing green, in the guide's order. */
  help: [
    {
      heading: "Where can I visit?",
      body: "Choose LANDMARK Orchard or One Holland Village.",
      link: { label: "Get directions", href: "/locations/" },
    },
    {
      heading: "Have a question?",
      body: "Tell us which service or store you’re considering.",
      link: chat,
    },
    {
      heading: "How do I know my visit is confirmed?",
      body: "Check your booking confirmation for the store, date and time. If it hasn’t arrived, contact the store before making another booking.",
    },
    {
      heading: "Need to change a visit?",
      body: "Contact the store shown on your confirmation.",
      link: { label: "View store contacts", href: "/locations/" },
    },
    {
      heading: "Booking page won’t open?",
      body: "Message the team with your preferred store and treatment.",
      link: chat,
    },
  ] as { heading: string; body: string; link?: ContactGuideLink }[],
};

/** The field guide's words, on the English site only (see above). */
export const contactGuide: typeof guideCopy | undefined = guideCopy; // both languages, 20 December 2026

// The Chinese site (src/content/i18n.ts).
localise({ contactPage, outletOptions, guideCopy });
// The phrase book's "Treatment" is the outlets' treatment area (护理区); here
// it is the treatment booked.
if (isZh) contactPage.form.booking.session.label = "护理项目";
