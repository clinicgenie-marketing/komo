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
import { localise, isZh } from "@/content/i18n";

export type FaqBlock = { eyebrow: string; heading: string; items: FaqItem[] };

const whatsapp = ORCHARD_WHATSAPP
  ? { label: "Chat on WhatsApp", href: `https://wa.me/${ORCHARD_WHATSAPP}`, external: true }
  : undefined;

const q = (question: string, answer: string, link?: FaqItem["link"]): FaqItem =>
  link ? { question, answer, link } : { question, answer };

export const faqs = {
  /** W01 Homepage */
  home: {
    // Its own Chinese: the Treatments page's heading shares the English words.
    eyebrow: isZh ? "到店前" : "Before your visit",
    heading: "A few things you may be wondering.",
    items: [
      q(
        "What is the difference between a head spa and a scalp treatment?",
        "A head spa gives you time to unwind with warm water and massage. A scalp treatment focuses on concerns such as oily roots, dryness or visible flakes. We choose products with you based on how your scalp feels.",
      ),
      q(
        "How much does a first visit to KOMO cost?",
        "Aromatic Waterfall Relaxing Scalp SPA is S$58 for 50 minutes. Advanced Scalp Care is S$88 for 60 minutes and Moisturising Cuticle Hair Care is S$88 for 65 minutes. These prices are for eligible first visits.",
      ),
      q(
        "What’s included in my first visit?",
        "We begin with a consultation and complimentary AI Scalp & Hair Analysis. All three treatments include a double cleanse, a head massage and a gentle blow-dry.",
      ),
      q(
        "How much time should I set aside?",
        "Allow 50 to 65 minutes for your treatment, plus time for your consultation. If you have plans afterwards, let us know when you need to leave.",
      ),
      q(
        "Does requesting a visit commit me to a package?",
        "No. You’re requesting one appointment. If you’d like to explore home care or future visits, we’ll explain the options and prices. You decide what feels right for you.",
      ),
    ],
  },

  /** W02 About KOMO: not shown (the owner, 28 December 2026: one question
      was left, and the page's team section answers it). */
  about: {
    eyebrow: "Getting to know KOMO",
    heading: "What you can ask us",
    items: [
      q(
        "Who will look after me during my visit?",
        "Your specialist discusses your routine and the options with you. Your specialist looks after you during the treatment, from the first wash to the finishing touches.",
      ),
    ],
  },

  /** W03 Your First Visit */
  firstVisit: {
    eyebrow: "Before you begin",
    heading: "Before your first visit",
    items: [
      q(
        "Can I try a different offer at the other studio?",
        "Each new guest can choose one trial across KOMO Singapore. If you’ve already used an offer at Orchard or Holland Village, you can request another treatment at its regular price.",
      ),
      q(
        "How can I check the total for one visit?",
        "Tell us which treatment and studio you have in mind. Ask for the total including GST, with any optional extras listed separately, so you can decide before your visit.",
      ),
    ],
  },

  /** W04 Treatment Menu */
  treatments: {
    eyebrow: "Choosing a treatment",
    heading: "What would you like to know?",
    items: [
      q(
        "My roots feel oily and my ends feel dry. Where do I start?",
        "Both scalp treatments include conditioner for the lengths. Choose scalp care if your roots feel heavy soon after washing. If brushing out tangles takes the most time, start with hair care.",
      ),
      q(
        "What is the difference between Scalp Care and Deep Scalp Care?",
        "Signature and Advanced focus on cleansing, massage and a scalp essence. Deep Scalp Care also includes a neck and shoulder massage and infrared light, with a different formula for each treatment.",
      ),
      q(
        "Which head spa gives me more time for massage?",
        "Meridian includes a head massage after the wash and another once your hair is dry. Choose Waterfall if the feel of warm water flowing over your scalp is what you enjoy most.",
      ),
      q(
        "Does KOMO offer treatments for product build-up?",
        "Yes. Scalp & Hair Pre-cleanse is for oil and styling residue on the scalp and hair. Scalp Exfoliation Cleanse focuses on build-up at the roots.",
      ),
      q(
        "How can I find out the cost of a single visit?",
        "First visits start at S$58 for Aromatic Waterfall Relaxing Scalp SPA. For a regular visit, tell us which treatment and studio you have in mind. Ask for the total including GST and any optional extras listed separately.",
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
        "If your roots feel heavy soon after washing, tell your specialist how quickly the oiliness returns. Signature offers an everyday cleansing ritual, while Advanced includes additional scalp care steps and gua sha.",
      ),
      q(
        "How often should I have a scalp treatment?",
        "The right frequency depends on how your scalp feels between visits, your washing routine and the care you use at home. Your specialist can help you decide what fits comfortably into your routine.",
      ),
      q(
        "What do Signature and Advanced Scalp Care have in common?",
        "Both include gentle pressure on the scalp, a double cleanse, conditioning, a head massage and scalp essence. Advanced also includes scalp gua sha and an ampoule.",
      ),
      q(
        "What if my scalp is oily but my hair feels dry?",
        "Let us know about both. Your specialist can explain how the scalp is cleansed and how your lengths are conditioned. You may also wish to explore our hair care treatments.",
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
        "Each begins with aromatic oils, gentle pressure on the scalp and a double cleanse. Your specialist then works through your lengths with the products selected for your treatment.",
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
    heading: "Planning your Orchard visit",
    items: [
      q(
        "Can I come in after work?",
        "We’re open until 9pm on weekdays. Tell us the earliest time you can arrive and the treatment you have in mind. The last available start time depends on the session.",
      ),
      q(
        "Can I request a visit for today?",
        "Call the Orchard team on +65 8087 7376 before heading over. We can check which treatments and times are still available.",
      ),
      q(
        "Can I fit a treatment in before another appointment?",
        "Waterfall takes 50 minutes, Advanced Scalp Care 60 and Moisturising Cuticle Hair Care 65. Allow extra time for your first consultation and tell us when you need to leave.",
      ),
      q(
        "I’ve visited One Holland Village. Can I use a first visit offer at Orchard?",
        "The offer is for guests new to KOMO Singapore. If you’ve visited our Holland Village studio, you can request your Orchard treatment at the regular menu price.",
      ),
    ],
  },

  /** W16 One Holland Village */
  hollandVillage: {
    eyebrow: "Visiting us in Holland Village",
    heading: "Planning your Holland Village visit",
    items: [
      q(
        "Which address should I use for parking?",
        "Use 9A Holland Drive, Singapore 278942, for the car park. The taxi drop-off point is at 7 Holland Village Way.",
      ),
      q(
        "Can two of us visit at the same time?",
        "You can request two appointments together. Tell us which treatment each of you would like and when. The team will check that both places are available.",
      ),
      q(
        "Can we each use a first visit offer?",
        "If you’re both new to KOMO Singapore and meet the offer terms, each of you can choose one trial. You can choose different treatments.",
      ),
      q(
        "I’m meeting friends afterwards. How much time should I allow?",
        "Allow 50 minutes for Waterfall, 60 for Advanced Scalp Care or 65 for Moisturising Cuticle Hair Care, plus time for your consultation. Let us know when you need to leave.",
      ),
    ],
  },

  /** W19 Contact & Booking */
  contact: {
    eyebrow: "Here to help",
    heading: "Arranging your visit",
    items: [
      q(
        "Can I send a request before I choose a treatment?",
        "Yes. Describe what you’ve noticed or what you’re looking forward to. We can help you compare sessions and how long each takes.",
      ),
      q(
        "Can I ask for the price of one visit?",
        "Yes. Message us with the studio and treatment you have in mind. We can explain what’s included and give you a single-visit quote with GST and any optional extras shown separately.",
        whatsapp,
      ),
      q(
        "How do I know my appointment is confirmed?",
        "Look for a message confirming the studio, treatment, date and time. If you haven’t heard back, contact us before making another request.",
      ),
      q(
        "How can I change an existing appointment?",
        "Contact the studio on your confirmation. Give us your name, original appointment time and a day or time that works better for you. We’ll check availability.",
      ),
      q(
        "Can I come in today?",
        "Call LANDMARK Orchard on +65 8087 7376 or One Holland Village on +65 8275 9988 before setting out. You can also message us with your preferred studio and time.",
        whatsapp,
      ),
    ],
  },
} satisfies Record<string, FaqBlock>;

// The Chinese site (src/content/i18n.ts).
localise({ faqs });
