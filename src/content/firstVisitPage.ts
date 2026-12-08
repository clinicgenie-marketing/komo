/**
 * /first-visit/ (P016, Phase 02): Your First Visit, with the visit request
 * form.
 *
 * PROVISIONAL COPY from docs/content/phase 02/P016_Your_First_Visit_r1.1.md,
 * for layout approval; replace here after review. Link labels and
 * destinations follow docs/content/CTA_Destination_Map.csv exactly.
 *
 * THE FORM IS A LAYOUT PREVIEW. The Designer Guide's form specification
 * (G07) is not in the project, so the fields, their order, which are
 * required and every message below are working assumptions to review.
 * Nothing is sent or stored: see src/pages/FirstVisit.tsx.
 */
import { images } from "@/content/images";
import { treatments } from "@/content/treatments";

export const firstVisitPage = {
  h1: "Your first visit to KOMO",
  intro: {
    heading: "Start with what you have in mind",
    /** Leads with the page's one point: guidance is available before choosing. */
    lead: "You do not need to choose a treatment first. Tell us whether you are interested in scalp care, a relaxing head spa or care for your hair. If you are unsure, choose “Help me choose”.",
    body: "Send a visit request below, contact us through WhatsApp or call the outlet. An appointment is confirmed only when the outlet confirms the service, date and time with you.",
    action: { label: "Request a visit", href: "#visit-form" },
    image: images.outlets.orchard,
    focus: "50% 55%",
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
      // The CSV's number. Held back until F04 confirms who receives it.
      whatsapp: { label: "WhatsApp us", href: "https://wa.me/6580877376", pending: true },
      call: { label: "Find an outlet to call", href: "/locations/" },
    },
  },

  steps: {
    heading: "From request to appointment",
    /** Marks where the request ends and the appointment begins. */
    stages: { request: "Your visit request", confirmed: "Your appointment" },
    items: [
      {
        title: "Send your enquiry",
        body: "Choose an outlet and share enough information for the team to respond.",
        stage: "request",
      },
      {
        title: "Discuss the details",
        body: "Confirm the service, availability, price and any questions about suitability or preparation.",
        stage: "request",
      },
      {
        title: "Receive confirmation",
        body: "Check the agreed outlet, date and time before travelling. Until the outlet confirms these details, your submission remains a visit request.",
        stage: "confirmed",
      },
    ],
    /** P016's required module that has no approved content yet. Shown only
        as an internal frame in design review; excluded from a public build. */
    pendingModule: {
      tag: "Internal review note, not public copy",
      title: "When you arrive",
      body: "Required module awaiting approved facts (F07): the verified onsite sequence, preparation and finish. This frame is removed from the public page, which stays on hold until the content is written and approved.",
    },
  },

  before: {
    /** Beneath the heading: the folder a visitor is handed at the table. */
    image: images.brand.folder,
    /** Section 04 (Considered Care V1.0): the one approved addition. */
    eyebrow: "Considered Care",
    heading: "Before you decide",
    body: "Before confirming an appointment, check the full price, included service and total time to allow. For a trial or package, review the offer eligibility, payment and cancellation terms.",
    checklist: [
      "The full price",
      "What the service includes",
      "The total time to allow",
      "For a trial or package: eligibility, payment and cancellation terms",
    ],
    link: { label: "Read booking and trial information", href: "/booking-terms/" },
  },

  tell: {
    heading: "What to tell the outlet",
    share: {
      title: "Useful to share",
      items: [
        "Your preferred outlet",
        "The service you are interested in",
        "A day or time that would suit you",
        "Product sensitivities, previous reactions and recent hair services",
      ],
    },
    avoid: {
      title: "Please leave out",
      items: ["Medical records", "Identification documents", "Sensitive photographs"],
    },
    note: "If medical advice is what you need, contact a qualified healthcare professional.",
  },

  start: {
    heading: "Choose your starting point",
    items: [
      {
        name: "Signature Scalp Care",
        body: "A conversation about cosmetic care for your scalp.",
      },
      {
        name: "Aromatic Waterfall Relaxing Scalp Spa",
        body: "A head spa experience with relaxation as the main focus.",
      },
      {
        name: "Moisturising Cuticle Hair Care",
        body: "Care focused on the lengths and surface of your hair.",
      },
    ],
    links: [
      { label: "Compare treatments", href: "/treatments/" },
      { label: "Find an outlet", href: "/locations/" },
    ],
  },
};

/**
 * The form's choices. `value` is what a link carries in the address
 * (/first-visit/?service=help#visit-form, ?outlet=great-world), as in the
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
