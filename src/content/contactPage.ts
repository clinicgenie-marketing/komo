/**
 * /contact/: Contact KOMO, with the visit request form and the other ways to
 * reach an outlet. "What to expect" stays on /first-visit/
 * (src/content/firstVisitPage.ts).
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
import { localise } from "@/content/i18n";
import { images } from "@/content/images";
import { treatments } from "@/content/treatments";

export const contactPage = {
  h1: "Talk to KOMO",
  intro: {
    heading: "Say hello",
    lead: "Ready to visit, have a question, or not sure where to begin? Tell us which outlet suits you and what’s on your mind, and your outlet will write back.",
    body: "Your appointment is set once the outlet confirms your service, date and time with you.",
    action: { label: "Request a visit", href: "#visit-form" },
    secondary: { label: "See what your first visit is like", href: "/first-visit/" },
    // The Holland Village reception.
    image: images.outlets.hollandVillageGallery[1],
    focus: "50% 50%",
  },

  form: {
    id: "visit-form",
    // The Floating Invitation V1.0 (10 December 2026).
    eyebrow: "Your time at KOMO",
    heading: "Request a visit",
    lead: "Tell us your preferred outlet and what interests you.",
    /** Beside each required field's label, and explained above the form. */
    requiredMark: "*",
    requiredNote: "* Required",
    optional: "Optional",
    fields: {
      outlet: {
        label: "Preferred outlet",
        placeholder: "Choose an outlet",
        error: "Choose the outlet you would like to visit.",
      },
      service: {
        label: "What are you interested in?",
        placeholder: "Choose a treatment, or ask for help",
        hint: "Not sure yet? Choose “Help me choose”.",
        error: "Choose a treatment, or “Help me choose”.",
      },
      firstName: { label: "First name", error: "Enter your first name." },
      lastName: { label: "Last name" },
      phone: {
        label: "Phone",
        hint: "The outlet uses this to reply to your request.",
        error: "Enter a phone number the outlet can reach you on.",
      },
      email: {
        label: "Email",
        error: "Enter your email address.",
        invalid: "Check the email address.",
      },
      message: {
        label: "Anything else we should know?",
        hint: "Mention product sensitivities, previous reactions or recent hair services. Please do not send medical records or identification documents.",
      },
    },
    submit: "Send visit request",
    /** Under the button: sending is a request, never a reserved time. */
    note: "Sending this form is a visit request. Your appointment is confirmed only when the outlet confirms the service, date and time with you.",
    privacyLead: "How we handle your details:",
    privacy: { label: "Privacy Policy", href: "/privacy/" },
    errorSummary: "Please check the highlighted fields.",
    /** On the button while the request is on its way. */
    sending: "Sending your request",
    /** Under the button when the request could not be stored: what was typed
        stays in the form. */
    failed: "We could not send your request just now. Please try again, or WhatsApp us instead.",
    /** After the request is stored (api/visit-request.ts). */
    sent: {
      /** The local dev server only: it has no /api, so nothing is sent. */
      localTag: "Local preview: nothing was sent",
      heading: "We have your visit request",
      body: "Your outlet will write back to arrange a service, date and time with you. Until then, this is not yet a confirmed appointment.",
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
 * (/contact/?service=help#visit-form, ?outlet=great-world), as in the
 * CSV.
 */
export const HELP_SERVICE = "help";

/** The treatment categories (src/content/treatments.ts, so the list follows
    the treatment menu), then "Help me choose". */
export const serviceOptions = [
  ...treatments.map((treatment) => ({ value: treatment.id as string, label: treatment.name })),
  { value: HELP_SERVICE, label: "Help me choose" },
];

export const outletOptions = [
  { value: "wheelock", label: "LANDMARK Orchard" },
  { value: "great-world", label: "Great World" },
  { value: "holland", label: "One Holland Village" },
];

// The Chinese site (src/content/i18n.ts).
localise({ contactPage, HELP_SERVICE, serviceOptions, outletOptions });
