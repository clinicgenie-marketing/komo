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
import { images } from "@/content/images";
import { treatments } from "@/content/treatments";

export const contactPage = {
  h1: "Contact KOMO",
  intro: {
    heading: "Get in touch",
    lead: "Request a visit, ask a question or let us help you choose. Tell us your preferred outlet and what you have in mind, and the outlet will reply.",
    body: "An appointment is confirmed only when the outlet confirms the service, date and time with you.",
    action: { label: "Request a visit", href: "#visit-form" },
    secondary: { label: "What to expect on your first visit", href: "/first-visit/" },
    // The Holland Village reception.
    image: images.outlets.hollandVillageGallery[1],
    focus: "50% 50%",
  },

  form: {
    id: "visit-form",
    heading: "Request a visit",
    lead: "Tell us your preferred outlet and what interests you.",
    required: "Required",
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
      name: { label: "Your name", error: "Enter your name." },
      phone: {
        label: "Mobile number",
        hint: "The outlet uses this to reply to your request.",
        error: "Enter a mobile number the outlet can reach you on.",
      },
      email: { label: "Email", error: "Check the email address." },
      when: {
        label: "A day or time that would suit you",
        hint: "For example, weekday evenings. This is a preference, not a reserved time.",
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
    /** After a valid submission, in this layout preview. */
    sent: {
      tag: "Preview only",
      heading: "This is how the confirmation will look",
      body: "Nothing has been sent or stored. In the live site this message confirms that the request reached the outlet, and reminds the visitor that it is not yet a confirmed appointment.",
      summary: "Your request",
      edit: "Edit request",
    },
    /** Other ways to reach the outlet, beside the form. */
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
