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
 * THE FORM IS A LAYOUT PREVIEW. The Designer Guide's form specification
 * (G07) is not in the project, so the fields, their order, which are
 * required and every message below are working assumptions to review.
 * Nothing is sent or stored: see src/pages/Contact.tsx.
 */
import { isZh, localise } from "@/content/i18n";
import { images } from "@/content/images";
import { treatments } from "@/content/treatments";

export const contactPage = {
  h1: "Talk to KOMO",
  intro: {
    heading: "Say hello",
    lead: "Ready to visit, have a question, or not sure where to begin? Tell us which outlet suits you and what’s on your mind, and your outlet will write back.",
    body: "Your appointment is set once the outlet confirms your service, date and time with you.",
    action: { label: "Request a visit", href: "#visit-form" },
    secondary: { label: "What to expect on your first visit", href: "/first-visit/" },
    // The Holland Village reception.
    image: images.outlets.hollandVillageGallery[1],
    focus: "50% 50%",
  },

  form: {
    id: "visit-form",
    // The owner's form (22 December 2026), as on KOMO's earlier website:
    // a heading and one line, then five fields, one under another, each a
    // label over an underline, and Send. No dropdowns.
    heading: "Tell us about your visit",
    lead: "In your message, you can include a preferred studio, treatment, date and time. A question about your scalp or hair is welcome too.",
    /** Beside each required field's label, and its key above the fields. */
    requiredMark: "*",
    requiredNote: "* Required",
    /** At the right of an optional field's label. */
    optional: "Optional",
    /** The two forms the owner is comparing (the two dots above the form;
        temporary, 22 December 2026): their names, for screen readers. */
    versions: { simple: "Simple form", detailed: "Detailed form" },
    /** The visitor's details, in rounded boxes (both forms). */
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
        invalid: "Check the phone number.",
      },
      message: { label: "Message", placeholder: "Please enter your message" },
    },
    /** What MASE (BOKA) needs to book a visit (the detailed form only),
        before the visitor's details: chosen with tiles and buttons, never
        dropdowns. */
    booking: {
      outlet: { label: "Outlet", placeholder: "Please choose an outlet", error: "Choose an outlet." },
      session: {
        label: "Treatment",
        placeholder: "Please choose a treatment",
        error: "Choose a treatment.",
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
        waiting: "Choose an outlet, a treatment and a date to see the times.",
        loading: "Finding free times",
        none: "No times left on this day. Please choose another date.",
        failed: "We could not load the times just now. Please try again, or WhatsApp us.",
        /** Under the times while they are the opening hours, not MASE's
            free times (until MASE is connected; the owner, 22 December
            2026). */
        hours: "These times follow the outlet’s opening hours. The outlet will confirm availability with you.",
      },
      minutes: "min",
    },
    submit: "Send visit request",
    /** Under the button: sending is a request, never a reserved time. */
    note: "We’ll be in touch to confirm your studio, treatment, date and time. Your appointment is booked once you receive that confirmation.",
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
      /** The detailed form, when MASE has made the appointment. */
      bookedHeading: "Your appointment is booked",
      bookedBody: "See you at KOMO. If anything changes, the outlet will be in touch.",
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
      call: { label: "Find an outlet to call", href: "/locations/" },
    },
  },
};

/**
 * The form's choices. `value` is what a link carries in the address
 * (/contact/?service=help#visit-form, ?outlet=holland), as in the
 * CSV.
 */
export const HELP_SERVICE = "help";

/** The treatment categories (src/content/treatments.ts, so the list follows
    the treatment menu), then "Help me choose". */
export const serviceOptions = [
  ...treatments.map((treatment) => ({ value: treatment.id as string, label: treatment.name })),
  { value: HELP_SERVICE, label: "Help me choose" },
];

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
      body: "Tell us which service or outlet you’re considering.",
      link: chat,
    },
    {
      heading: "How do I know my visit is confirmed?",
      body: "Check your booking confirmation for the outlet, date and time. If it hasn’t arrived, contact the outlet before making another booking.",
    },
    {
      heading: "Need to change a visit?",
      body: "Contact the outlet shown on your confirmation.",
      link: { label: "View outlet contacts", href: "/locations/" },
    },
    {
      heading: "Booking page won’t open?",
      body: "Message the team with your preferred outlet and treatment.",
      link: chat,
    },
  ] as { heading: string; body: string; link?: ContactGuideLink }[],
};

/** The field guide's words, on the English site only (see above). */
export const contactGuide: typeof guideCopy | undefined = guideCopy; // both languages, 20 December 2026

// The Chinese site (src/content/i18n.ts).
localise({ contactPage, HELP_SERVICE, serviceOptions, outletOptions, guideCopy });
// The phrase book's "Treatment" is the outlets' treatment area (护理区); here
// it is the treatment booked.
if (isZh) contactPage.form.booking.session.label = "护理项目";
