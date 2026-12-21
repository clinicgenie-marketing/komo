/**
 * Every page's questions, word for word from the owner's FAQ document
 * (Google Doc "KOMO FAQ", 21 December 2026: W01 Homepage to W19 Contact &
 * Booking). One block a page: the eyebrow, the heading (H2) and the
 * questions in the document's order, shown in the site's question list
 * (GuideParts QuestionList; on First Visit, ConsideredCare).
 *
 * Both languages: the Chinese site reads each line's translation from
 * src/content/zh/phrases.ts.
 */
import type { FaqItem } from "@/components/FaqAccordion";
import { ORCHARD_WHATSAPP } from "@/content/contact";
import { localise } from "@/content/i18n";

export type FaqBlock = { eyebrow: string; heading: string; items: FaqItem[] };

const whatsapp = ORCHARD_WHATSAPP
  ? { label: "Chat on WhatsApp", href: `https://wa.me/${ORCHARD_WHATSAPP}`, external: true }
  : undefined;

const q = (question: string, answer: string, link?: FaqItem["link"]): FaqItem =>
  link ? { question, answer, link } : { question, answer };

export const faqs = {
  /** W01 Homepage */
  home: {
    eyebrow: "Before your visit",
    heading: "A few things you may be wondering.",
    items: [
      q(
        "What is the difference between a head spa and a scalp treatment?",
        "A head spa centres on relaxation, with water, massage and time at the basin. Scalp treatments focus more closely on cleansing and caring for your scalp according to how it feels.",
      ),
      q(
        "Which KOMO treatment should I try first?",
        "If you would like to unwind, explore Waterfall Head Spa. For scalp concerns, consider Advanced Scalp Care. If your lengths feel dry or rough, Moisturising Cuticle Hair Care may be a good place to begin.",
      ),
      q(
        "How much time should I allow?",
        "Our three first-visit treatments range from 50 to 65 minutes. If you have plans afterwards, check with your chosen outlet for the full appointment duration.",
      ),
      q(
        "Which visit includes flowing water?",
        "Our Waterfall Head Spa brings together warm flowing water, gentle steam and a slow head massage.",
      ),
      q(
        "Can I check a product before my visit?",
        "Of course. Share the product name or ingredient you would like to check with our team before your appointment.",
      ),
    ],
  },

  /** W02 About KOMO */
  about: {
    eyebrow: "Getting to know KOMO",
    heading: "A little more about our care.",
    items: [
      q(
        "What makes KOMO’s scalp and hair care different?",
        "At KOMO, we begin by listening to how your scalp and hair feel. We bring together scalp imaging, selected botanical ingredients and hands-on care, guided by your individual needs and preferences.",
      ),
      q(
        "How does KOMO use AI-assisted scalp analysis?",
        "A scalp camera brings a magnified view of your scalp onto a screen. Together with your consultant, you can look at the details and discuss suitable care. The images do not provide a medical diagnosis.",
      ),
      q(
        "Who will look after me during my visit?",
        "Your consultant helps you understand your options and the products suggested for you. Your therapist guides you through each step of your treatment and adjusts the pressure to your comfort.",
      ),
      q(
        "What ingredients does KOMO use in its treatments?",
        "We use botanical ingredients in selected scalp and hair care formulas. The products used depend on your chosen treatment. Our team can walk you through the ingredients before your session begins.",
      ),
    ],
  },

  /** W03 Your First Visit */
  firstVisit: {
    eyebrow: "Before you begin",
    heading: "Making your first visit a little easier.",
    items: [
      q(
        "What can I expect during my first visit to KOMO?",
        "We begin with a conversation about your scalp, hair and everyday routine. Your consultant will explain the care suggested for you, and your therapist will guide you through your chosen treatment.",
      ),
      q(
        "What is included in my first-visit treatment?",
        "Each first-visit option follows a different ritual. Waterfall focuses on relaxation, Advanced on scalp care, and Moisturising on the lengths and ends of your hair. You can review the treatment steps and offer terms before booking.",
      ),
      q(
        "What if my roots are oily and my ends feel dry?",
        "Both can happen at the same time. Choose Advanced Scalp Care if your scalp is your main concern, or Moisturising Cuticle Hair Care if your ends need more attention.",
      ),
      q(
        "How much time should I allow for my first visit?",
        "Waterfall takes 50 minutes, Advanced takes 60 minutes and Moisturising takes 65 minutes. Allow additional time for your consultation and check the full appointment duration with your outlet.",
      ),
      q(
        "How do I book my first visit?",
        "Choose your preferred treatment and outlet in a visit request, and your outlet will confirm an available time with you. Check your appointment confirmation before making your way to the studio.",
      ),
    ],
  },

  /** W04 Treatment Menu */
  treatments: {
    eyebrow: "Finding your care",
    heading: "Choosing what feels right for you.",
    items: [
      q(
        "How do I choose the right treatment at KOMO?",
        "Start with what you notice most. Oily roots or scalp discomfort may lead you towards scalp care. For dry or rough lengths, explore hair care. If you are looking for a quiet moment to unwind, begin with a head spa.",
      ),
      q(
        "What is the difference between Scalp Care and Deep Scalp Care?",
        "Scalp Care includes cleansing, selected scalp products and massage. Deep Scalp Care offers more specialised product steps, which may include a tonic or mask, depending on your chosen session.",
      ),
      q(
        "Which treatment should I choose for relaxation?",
        "Explore Waterfall Head Spa if you enjoy warm flowing water and gentle massage. If you prefer a massage-focused ritual with scalp gua sha, consider Meridian Hydro Restoring Scalp Spa.",
      ),
      q(
        "Does KOMO offer treatments for product build-up?",
        "Yes. Scalp and Hair Pre Cleanse focuses on oil and residue, while Scalp Exfoliation Cleanse includes an exfoliating step. Tell your consultant about the products you use regularly.",
      ),
      q(
        "Can I speak with someone before choosing a treatment?",
        "Of course. Tell our team what you have noticed about your scalp or hair, how much time you have and what you would like from your visit. We can help you compare the options.",
      ),
    ],
  },

  /** W05 Scalp Care */
  scalpCare: {
    eyebrow: "Understanding your scalp",
    heading: "A closer look at scalp care.",
    items: [
      q(
        "Which scalp treatment should I choose for oily roots?",
        "If your roots feel heavy soon after washing, tell your consultant how quickly the oiliness returns. Signature offers an everyday cleansing ritual, while Advanced includes additional scalp care steps and gua sha.",
      ),
      q(
        "How often should I have a scalp treatment?",
        "The right frequency depends on how your scalp feels between visits, your washing routine and the care you use at home. Your consultant can help you decide what fits comfortably into your routine.",
      ),
      q(
        "What do Signature and Advanced Scalp Care have in common?",
        "Both include gentle pressure on the scalp, a double cleanse, conditioning, a head massage and scalp essence. Advanced also includes scalp gua sha and an ampoule.",
      ),
      q(
        "What if my scalp is oily but my hair feels dry?",
        "Let us know about both. Your consultant can explain how the scalp is cleansed and how your lengths are conditioned. You may also wish to explore our hair care treatments.",
      ),
      q(
        "How long does a scalp treatment take?",
        "Signature Scalp Care takes 45 minutes, while Advanced Scalp Care takes 60 minutes. Check with your outlet if you need to plan around another appointment.",
      ),
    ],
  },

  /** W08 Hair Care */
  hairCare: {
    eyebrow: "Caring for your hair",
    heading: "Getting to know your hair a little better.",
    items: [
      q(
        "Which KOMO hair treatment is suitable for dry or frizzy hair?",
        "Moisturising Cuticle Hair Care focuses on conditioning dry, rough or frizzy lengths and ends. The treatment includes warm steam and a gentle finish.",
      ),
      q(
        "What is the difference between the three hair care treatments?",
        "Moisturising Cuticle focuses on dryness and texture. Nourishing Cortex is designed for dull lengths and hair that breaks easily. Revitalising Chemical Damage focuses on changes after colouring, perming or heat styling.",
      ),
      q(
        "How do the three hair care treatments begin?",
        "Each begins with aromatherapy, gentle pressure on the scalp and a double cleanse. Your therapist then works through your lengths with the products selected for your treatment.",
      ),
      q(
        "Can I have a hair treatment after colouring or perming?",
        "Speak with our team before arranging your visit. Let us know when you last coloured or permed your hair, so we can discuss suitable timing and product considerations.",
      ),
      q(
        "How long does a hair treatment take?",
        "Moisturising Cuticle Hair Care takes 65 minutes. Nourishing Cortex and Revitalising Chemical Damage Hair Care each take 70 minutes.",
      ),
    ],
  },

  /** W14 Locations */
  locations: {
    eyebrow: "Planning your visit",
    heading: "Finding your way to KOMO.",
    items: [
      q(
        "Where can I find KOMO Wellness in Singapore?",
        "You can visit KOMO Wellness at LANDMARK Orchard on Orchard Road and at One Holland Village. Both studios are located on Level 3.",
      ),
      q(
        "How do I choose between the Orchard and Holland Village outlets?",
        "Choose the location that fits most naturally into your day. Orchard is convenient for the city centre, while Holland Village is easily reached from the Circle Line. You can explore each studio before booking.",
      ),
      q(
        "Which MRT station is closest to each KOMO outlet?",
        "For LANDMARK Orchard, alight at Orchard MRT and take Exit 11. For One Holland Village, alight at Holland Village MRT and take Exit B.",
      ),
      q(
        "Can I use my first-visit offer at either outlet?",
        "Check the participating outlets listed in your first-visit terms before selecting your appointment. Our team can help you confirm which offers are available at your preferred location.",
      ),
    ],
  },

  /** W15 LANDMARK Orchard */
  orchard: {
    eyebrow: "Visiting us in Orchard",
    heading: "Before you arrive.",
    items: [
      q(
        "Where is KOMO Wellness located at LANDMARK Orchard?",
        "You will find us on Level 3, unit #03-03A, at 501 Orchard Road, Singapore 238880. Take the lift or escalator to Level 3 and look for the KOMO entrance.",
      ),
      q(
        "How do I get to KOMO from Orchard MRT?",
        "Take Exit 11 and follow the signs towards LANDMARK Orchard. The walk from the exit takes approximately two to three minutes, with additional time to reach our studio on Level 3.",
      ),
      q(
        "Can I fit a treatment in before another appointment?",
        "Let our Orchard team know when you need to leave. We can help you compare treatment durations and confirm how much time to set aside.",
      ),
      q(
        "How much time should I allow for my visit to Orchard?",
        "Our first-visit treatments take between 50 and 65 minutes. Allow time for your consultation and arrival, particularly if you are visiting us for the first time.",
      ),
    ],
  },

  /** W16 One Holland Village */
  hollandVillage: {
    eyebrow: "Visiting us in Holland Village",
    heading: "Before you arrive.",
    items: [
      q(
        "Where is KOMO Wellness at One Holland Village?",
        "Our studio is on Level 3, unit #03-11, at 7 Holland Village Way, Singapore 275748. Take the lift or escalator to Level 3 once you arrive at the mall.",
      ),
      q(
        "How do I get to KOMO from Holland Village MRT?",
        "Alight at Holland Village MRT on the Circle Line and take Exit B towards Lorong Liput and Holland Village Way. Allow approximately three to five minutes to reach the mall.",
      ),
      q(
        "Can I request a particular appointment time?",
        "Yes. Let our Holland Village team know which treatment interests you and when you would prefer to visit. Your appointment is subject to availability and confirmation.",
      ),
      q(
        "How much time should I set aside for my visit?",
        "First-visit treatments range from 50 to 65 minutes. If you are meeting someone afterwards, ask our team about the full appointment length before finalising your plans.",
      ),
    ],
  },

  /** W19 Contact & Booking */
  contact: {
    eyebrow: "Here to help",
    heading: "A little help with your booking.",
    items: [
      q(
        "How do I book an appointment with KOMO Wellness?",
        "Send us a visit request with your preferred outlet and treatment, and your outlet will confirm an available time with you. Review your appointment details once your confirmation arrives.",
      ),
      q(
        "Can I speak with the KOMO team before booking?",
        "Of course. Message us on WhatsApp with your preferred outlet and any questions about our treatments. We can help you explore your options before you decide.",
        whatsapp,
      ),
      q(
        "How do I know my appointment is confirmed?",
        "Your booking confirmation should show your appointment date, time and outlet. If you have not received confirmation, contact the relevant studio before making another booking.",
      ),
      q(
        "How can I change an existing appointment?",
        "Contact the outlet listed in your booking confirmation. Share your appointment details and preferred alternative time so our team can check availability.",
      ),
      q(
        "What should I do if the booking page will not open?",
        "Send us a WhatsApp message with your preferred outlet and treatment. Our team can help you with the next steps.",
        whatsapp,
      ),
    ],
  },
} satisfies Record<string, FaqBlock>;

// The Chinese site (src/content/i18n.ts).
localise({ faqs });
