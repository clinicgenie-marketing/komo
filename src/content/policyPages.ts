/**
 * Phase 03 policy pages: P022 Privacy Policy, P023 Website Terms and P024
 * Booking, trial and cancellation information (revision 1.1 of each brief).
 *
 * PRIVATE REVIEW DRAFTS. Every page is on an "entire page hold": none is
 * approved for publication. They are served by the local development server
 * only (see src/content/routes.ts, POLICY_PREVIEW, and vite.config.ts, where
 * they are deliberately not build inputs).
 *
 * `sections` is each brief's "Public website copy", word for word and in
 * its order. A block is a paragraph, or a standalone link label with the
 * route from the brief's link table. `review` is internal: the brief's
 * release dependencies and required modules, shown in a labelled frame in
 * the private preview and never part of the customer-facing copy.
 */

/** The primary enquiry destination of all three briefs. */
const VISIT_FORM = "/contact/#visit-form";

export type PolicyLink = { link: string; href: string };
export type PolicyBlock = string | PolicyLink;

export type PolicyPage = {
  id: "P022" | "P023" | "P024";
  route: string;
  h1: string;
  sections: { heading: string; blocks: PolicyBlock[] }[];
  /** After the copy: the brief's primary action (omitted where the copy
      already ends with it) and its remaining link-table destinations. */
  closing: { primary?: PolicyLink; links: PolicyLink[] };
  /** Internal review note (private preview only). */
  review: {
    status: string;
    /** The brief's editorial revision; not an effective date. */
    revision: string;
    awaits: string;
    dependencies: string[];
    modules: { position: string; module: string; dependency: string; needed: string }[];
    notes: string[];
  };
};

const STATUS =
  "Draft; entire page held because required facts are missing. No publication approval.";
const REVISION = "Revision 1.1, editorial date 16 November 2026. This is not an effective date.";
const EVIDENCE =
  "Editorial changes are proposed, not approved. Current operational facts, advertising review where applicable, language review and final wording approval are outstanding. Implementation not tested.";

export const policyPages: Record<"privacy" | "websiteTerms" | "bookingTerms", PolicyPage> = {
  privacy: {
    id: "P022",
    route: "/privacy/",
    h1: "Privacy Policy",
    sections: [
      {
        heading: "About this policy",
        blocks: [
          "This policy explains the handling of personal information provided through the KOMO Singapore website and its enquiry channels. It covers enquiries and visit arrangements. We explain any separate use of your information when it is requested.",
        ],
      },
      {
        heading: "Information in an enquiry",
        blocks: [
          "When you request a visit, the information may include your name, contact details, preferred outlet, service interest, preferred timing and the message you choose to send.",
          "Please provide only information relevant to your enquiry. Do not submit identification documents, medical records or sensitive photographs through the general website form.",
        ],
      },
      {
        heading: "Why the information is used",
        blocks: [
          "Enquiry information is used to respond to your request, discuss availability, arrange an appointment and manage related communications.",
          "Sending a visit request does not subscribe you to promotional messages. If we offer promotional communications, we present that choice separately.",
        ],
      },
      {
        heading: "People and services handling enquiries",
        blocks: [
          "Information may be handled by the KOMO personnel responsible for your enquiry and service providers supporting the website or enquiry process. We limit access to what is needed for those purposes.",
          "If you choose a third party service such as WhatsApp, that service also handles information under its own terms and privacy notice.",
        ],
      },
      {
        heading: "Your information and choices",
        blocks: [
          "You may ask about the personal information held about you, request correction of inaccurate information or withdraw consent for uses that rely on it, subject to applicable requirements and exceptions.",
          "If withdrawing consent affects the ability to respond to your enquiry or arrange a service, we will explain this to you. Please identify the request clearly without sending unnecessary sensitive information.",
        ],
      },
      {
        heading: "Keeping information",
        blocks: [
          "We retain personal information for as long as it is needed for the purpose it was collected or for a relevant legal or business requirement. We put safeguards in place for the information we hold and for any overseas processing.",
        ],
      },
      {
        heading: "Website tools and policy changes",
        blocks: [
          "We explain optional analytics, advertising or embedded tools in the relevant privacy information and controls. Selecting a contact link may take you to a separate service.",
          "We identify material changes through the version and effective date published with this policy.",
        ],
      },
    ],
    closing: {
      primary: { link: "Request a visit", href: VISIT_FORM },
      links: [
        { link: "Visit enquiry", href: "/contact/" },
        { link: "Website Terms", href: "/website-terms/" },
      ],
    },
    review: {
      status: STATUS,
      revision: REVISION,
      awaits:
        "Awaits operator and privacy contact details, verified data practices and an effective date.",
      dependencies: [
        "Proposed policy commitments require approval.",
        "Responsible legal entity and UEN: missing.",
        "Designated privacy contact: missing.",
        "Actual vendors and cross border processing: missing.",
        "Cookies: missing.",
        "Retention basis and periods: missing.",
        "Security practices: missing.",
        "Effective date: missing.",
        "This is not a complete publishable notice.",
      ],
      modules: [
        {
          position: "Before general policy text",
          module: "Responsible organisation and contact",
          dependency: "F05",
          needed:
            "Operator identity, working privacy contact, actual tools and data practices, review date.",
        },
      ],
      notes: [
        "This draft uses proposed requirements rather than claiming current compliance.",
        "No cookie banner saying “we use cookies” before an actual tool inventory exists.",
        "Do not enable live data collection against this incomplete notice.",
        EVIDENCE,
      ],
    },
  },

  websiteTerms: {
    id: "P023",
    route: "/website-terms/",
    h1: "Website Terms",
    sections: [
      {
        heading: "Using this website",
        blocks: [
          "This website provides information about KOMO Singapore and its scalp care, hair care and spa services. Use it to explore the available information and make an enquiry.",
          "Please use the website lawfully and do not attempt to interfere with its operation, submit misleading information or misuse another person’s contact details.",
        ],
      },
      {
        heading: "Service information",
        blocks: [
          "Service descriptions help explain the purpose of a service. They do not guarantee a result or establish that a service is suitable for everyone. The cosmetic care and spa services described are not medical diagnosis or treatment.",
          "Confirm the service details, total price and applicable terms with the outlet before agreeing to proceed. If published information appears inconsistent with a quotation or offer, ask for clarification before paying.",
        ],
      },
      {
        heading: "Enquiries and appointments",
        blocks: [
          "Submitting a form or selecting a WhatsApp or telephone link does not by itself confirm an appointment or complete a purchase. An appointment is confirmed when the outlet confirms the details with you.",
          "Any applicable trial, booking or purchase terms should be made available before you commit.",
          { link: "Read booking and trial information", href: "/booking-terms/" },
        ],
      },
      {
        heading: "Website materials",
        blocks: [
          "The website may contain text, photographs, graphics and brand materials owned by KOMO or used with permission. Please seek permission before reproducing these materials beyond uses permitted by law.",
        ],
      },
      {
        heading: "Links to other services",
        blocks: [
          "Maps, messaging links and other external tools may take you to websites or services operated by other organisations. Their terms and privacy practices apply to your use of those services.",
        ],
      },
      {
        heading: "Your personal information",
        blocks: [
          "Please read the Privacy Policy before sending personal information through the website. Keep the information you submit relevant to the enquiry and do not use the general form to send sensitive records.",
          { link: "Privacy Policy", href: "/privacy/" },
        ],
      },
    ],
    closing: {
      primary: { link: "Request a visit", href: VISIT_FORM },
      links: [{ link: "Visit enquiries", href: "/contact/" }],
    },
    review: {
      status: STATUS,
      revision: REVISION,
      awaits:
        "Awaits operator details, rights checks, purchase-flow verification and final review.",
      dependencies: [
        "Verify contracting/operator entity.",
        "Verify contact.",
        "Verify effective date.",
        "Verify content and image rights.",
        "Final legal review.",
        "Consistency with actual purchase flow.",
        "No liability waiver or unilateral cancellation rights invented.",
      ],
      modules: [
        {
          position: "Opening paragraph",
          module: "Website operator",
          dependency: "F05",
          needed:
            "Correct operator identity and contact, reviewed applicability and effective date.",
        },
      ],
      notes: [
        "Last updated date only after sign off.",
        "Do not add prechecked acceptance, binding purchase language, broad liability exclusions or a guessed governing law clause.",
        "Operator identity and contact are required omissions to resolve.",
        EVIDENCE,
      ],
    },
  },

  bookingTerms: {
    id: "P024",
    route: "/booking-terms/",
    h1: "Booking, trial and cancellation information",
    sections: [
      {
        heading: "Before you confirm a visit",
        blocks: [
          "A website enquiry is a request to discuss a visit. Your appointment is confirmed only after the outlet confirms the service, location, date and time with you.",
          "Before agreeing to proceed, check the full amount payable and the terms that apply to your appointment or purchase.",
        ],
      },
      {
        heading: "First visit offers",
        blocks: [
          "Ask whether a first visit offer is currently available for your chosen service and outlet. Confirm the eligibility requirements, included service, total price and any offer end date.",
          "Do not assume that a price shown on an older advertisement or brochure still applies. The applicable offer and its conditions should be clear before you make a payment.",
        ],
      },
      {
        heading: "Service prices and additions",
        blocks: [
          "Ask for the total price of the service, including any applicable taxes and required charges. Optional additions should be explained separately so you can decide whether to include them.",
          "Check whether hair length, finishing, products or additional services change the price of the visit.",
        ],
      },
      {
        heading: "Changing or cancelling an appointment",
        blocks: [
          "Contact the outlet if you need to change or cancel a visit. Before confirming a booking, ask what notice is required and whether any deposit or charge may be affected.",
          "If you expect to arrive late, contact the outlet to ask whether the service can still go ahead or needs to be rearranged.",
        ],
      },
      {
        heading: "Packages and future visits",
        blocks: [
          "If you are considering a package, ask for the number of sessions, services covered, validity period, payment terms and the rules for using, transferring or cancelling it.",
          "Review the written terms before purchasing. A trial enquiry should not be taken as agreement to buy a package.",
        ],
      },
      {
        heading: "Questions about an offer or booking",
        blocks: [
          "If anything about the price, eligibility or arrangements is unclear, contact KOMO before making a payment or travelling to the outlet.",
          { link: "Contact an outlet", href: "/locations/" },
          // The brief's primary action (its link table lists /first-visit/;
          // the primary enquiry destination is the form, now on /contact/).
          { link: "Request a visit", href: VISIT_FORM },
        ],
      },
    ],
    closing: {
      links: [
        { link: "Privacy Policy", href: "/privacy/" },
        { link: "Website Terms", href: "/website-terms/" },
      ],
    },
    review: {
      status: STATUS,
      revision: REVISION,
      awaits:
        "Awaits the actual offer, eligibility, pricing, deposit, cancellation, refund and package conditions.",
      dependencies: [
        "Current trial offer and validity: unconfirmed.",
        "Tax basis: unconfirmed.",
        "Eligibility: unconfirmed.",
        "Outlet coverage: unconfirmed.",
        "Inclusions: unconfirmed.",
        "Deposits: unconfirmed.",
        "Cancellation notice: unconfirmed.",
        "Late arrival and no show rules: unconfirmed.",
        "Refunds: unconfirmed.",
        "Package expiry and transfer: unconfirmed.",
        "Exception handling: unconfirmed.",
        "Current draft is guidance, not complete enforceable booking terms.",
      ],
      modules: [
        {
          position: "Replace the current question prompts",
          module: "The applicable booking and offer terms",
          dependency: "F06",
          needed:
            "Actual trial eligibility, payments, cancellation, rescheduling, lateness, refunds and package rules as applicable.",
        },
      ],
      notes: [
        "Hold all sales offers until the actual terms are inserted as approved public copy.",
        "Do not treat customer advice to ask about a policy as a substitute for publishing material terms.",
        "No cancellation fee, refund refusal or package condition is approved by this draft.",
        EVIDENCE,
      ],
    },
  },
};
