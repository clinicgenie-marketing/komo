/**
 * The treatment category subpages, children of P003 (/treatments/):
 *
 *   /treatments/scalp-care/        KOMO_Scalp_Care_Category_Subpage.md
 *   /treatments/deep-scalp-care/   KOMO_Deep_Scalp_Care_Category_Subpage.md
 *   /treatments/scalp-spa/         KOMO_Scalp_SPA_Category_Subpage.md
 *   /treatments/hair-care/         KOMO_Hair_Care_Category_Subpage.md
 *
 * (/treatments/featured-treatments/ is not here: its brief,
 * KOMO_Featured_Treatments_Subpage.md, has not been supplied.)
 *
 * Each page's copy is its brief's "Public website copy", word for word and
 * in its order: breadcrumb, H1, introduction, the comparison ("Sessions at a
 * glance"), one section per treatment, then "Plan your visit". Treatment
 * `id`s are the anchors given in each brief's "Internal layout and links".
 * In text, `**…**` marks words set in semibold. Titles and descriptions are
 * in each page's HTML entry (treatments/<slug>/index.html).
 */
import { images, type ImageSlot } from "@/content/images";

export type SubpageTreatment = {
  /** The heading's id: the brief's exact anchor. */
  id: string;
  name: string;
  /** Listed service time; absent where the brief gives none. */
  duration?: string;
  /** The comparison row's last cell. */
  glance: string;
  paragraphs: string[];
  /** A list the visitor chooses one from, with its label. */
  options?: { label: string; items: string[] };
};

export type TreatmentSubpage = {
  route: string;
  /** The page's H1, and its name in the breadcrumb. */
  h1: string;
  intro: string;
  image: ImageSlot;
  /** Where the photograph's crop is centred (CSS object-position). */
  focus?: string;
  glance: { heading: string; columns: [string, string, string] };
  treatments: SubpageTreatment[];
  plan: { heading: string; body: string };
};

/** Shared by all four briefs. */
export const SUBPAGE_PARENT = { label: "Treatments", href: "/treatments/" };
export const SUBPAGE_VISIT = { label: "Request a visit", href: "/contact/#visit-form" };

export const treatmentSubpages: Record<
  "scalpCare" | "deepScalpCare" | "scalpSpa" | "hairCare",
  TreatmentSubpage
> = {
  scalpCare: {
    route: "/treatments/scalp-care/",
    h1: "Scalp Care",
    intro:
      "How does your scalp feel between washes? Perhaps your roots feel oily again by evening, or your scalp feels dry just after washing. At KOMO, each scalp care session centres on one concern. Both sessions include a double cleanse, conditioning and time for a head massage.",
    image: images.sessions.signature,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "What distinguishes it"],
    },
    treatments: [
      {
        id: "signature-scalp-care",
        name: "Signature Scalp Care",
        duration: "45 minutes",
        glance: "Six everyday care options, with a scalp essence chosen for your session.",
        paragraphs: [
          "Signature is a starting point for everyday scalp care. Tell your consultant what you’ve noticed between washes. Together, you’ll choose one focus for the session, whether that’s hydration, oil balance or a more soothing experience.",
          "Your therapist begins with scalp acupressure, then cleanses twice and conditions the lengths of your hair. After a gentle blow-dry, there’s time for a head massage. Your therapist then applies a scalp essence for your chosen focus before the closing ritual.",
        ],
        options: {
          label: "Choose one of six care options",
          items: [
            "Hydrating",
            "Oil Balancing",
            "Soothing",
            "Refreshing",
            "Purifying",
            "Strengthening",
          ],
        },
      },
      {
        id: "advanced-scalp-care",
        name: "Advanced Scalp Care",
        duration: "60 minutes",
        glance:
          "Four options for recurring concerns, with scalp gua sha and an ampoule application.",
        paragraphs: [
          "Advanced gives you more time to focus on a concern you keep noticing, such as oiliness, sensitivity or flaking. Your consultant helps you select one of the four options below for that visit.",
          "The session opens with scalp acupressure, a double cleanse, conditioning and a gentle blow-dry. Your therapist then applies a targeted scalp essence and massages your head. After the head massage, your therapist uses a gua sha tool along the scalp and applies an ampoule before the closing ritual.",
        ],
        options: {
          label: "Choose one of four care options",
          items: [
            "Oil Rebalancing",
            "Sensitivity Relief",
            "Dandruff Control & Itch Relief",
            "Hair Thinning Control",
          ],
        },
      },
    ],
    plan: {
      heading: "Plan your visit",
      body: "You can request a visit before deciding between Signature and Advanced. Select **Help me choose** on the visit form and tell us how your scalp has been feeling. The listed times cover the service itself. When your preferred outlet confirms your appointment, you can check how much time to allow for the whole visit.",
    },
  },

  deepScalpCare: {
    route: "/treatments/deep-scalp-care/",
    h1: "Deep Scalp Care",
    intro:
      "You might first notice a change at your parting, at your temples or when you gather your hair back. KOMO’s three Deep Scalp Care sessions give you a way to discuss what you’ve noticed and choose a focus for your visit. Each includes scalp gua sha, an ampoule application and time for a neck and shoulder massage.",
    image: images.sessions.advanced,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "Focus and experience"],
    },
    treatments: [
      {
        id: "hair-fortifying-treatment",
        name: "Hair Fortifying Treatment",
        duration: "70 minutes",
        glance: "For concerns about shedding or thinning. Includes a scalp tonic.",
        paragraphs: [
          "If you’re noticing more hair in your brush or thinning around your parting, the Hair Fortifying session focuses care at the roots.",
          "Your therapist begins with scalp acupressure, a double cleanse and conditioner through the lengths. After a gentle blow-dry, they apply a scalp tonic, then move into a head massage, scalp gua sha and an ampoule application. Towards the end, you can settle back for a neck and shoulder massage before the infrared light step.",
        ],
      },
      {
        id: "polypeptide-colour-shield-treatment",
        name: "Polypeptide Colour Shield Treatment",
        duration: "70 minutes",
        glance: "For changes in natural hair colour, including greying. Includes a scalp mask.",
        paragraphs: [
          "You may have noticed a few silver strands at your temples or a change in colour along your parting. Polypeptide Colour Shield is the session on KOMO’s menu dedicated to these changes in natural pigment.",
          "After scalp acupressure, cleansing, conditioning and a gentle blow-dry, your therapist applies a scalp mask. The rest of the session includes a head massage, gua sha and an ampoule, followed by a neck and shoulder massage and infrared light.",
        ],
      },
      {
        id: "dual-collagen-regenerating-treatment",
        name: "Dual Collagen Regenerating Treatment",
        duration: "65 minutes",
        glance:
          "Collagen-focused scalp care for concerns about scalp ageing or less fullness through the roots.",
        paragraphs: [
          "If your hair feels less full at the roots and you’d like to explore scalp care as you get older, Dual Collagen is KOMO’s collagen-focused session.",
          "After scalp acupressure, a double cleanse, conditioner and a gentle blow-dry, your therapist moves straight into a head massage. Scalp gua sha and an ampoule application follow. The final part of the visit includes a neck and shoulder massage and an infrared light step.",
        ],
      },
    ],
    plan: {
      heading: "Plan your visit",
      body: "If thinning and a change in fullness both sound familiar, select **Help me choose** on the visit form. You can describe what you’ve noticed in your own words and discuss which session you’d prefer. Your chosen outlet will confirm the service, date and time with you. The times above cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },

  scalpSpa: {
    route: "/treatments/scalp-spa/",
    h1: "Scalp SPA",
    intro:
      "What would you most enjoy at the basin? In the Waterfall session, you can settle back as water flows over your scalp, followed by the warmth of steam. In the Meridian session, your therapist combines hands-on massage with a fine mist and scalp gua sha. Both begin with aromatherapy and gentle pressure on the scalp.",
    image: images.sessions.waterfall,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "What to expect"],
    },
    treatments: [
      {
        id: "aromatic-waterfall-relaxing-scalp-spa",
        name: "Aromatic Waterfall Relaxing Scalp SPA",
        duration: "50 minutes",
        glance: "Flowing water over the scalp, warm steam and a head massage.",
        paragraphs: [
          "If the sound and feel of flowing water are what draw you to a head spa, this is the session to explore.",
          "After aromatherapy and scalp acupressure, your therapist washes your scalp and hair twice. As you recline at the basin, water flows over your scalp for the waterfall hydro-massage. Warm steam follows. Your therapist gently blow-dries your hair, then gives you a soothing head massage before the closing ritual.",
        ],
      },
      {
        id: "meridian-hydro-restoring-scalp-spa",
        name: "Meridian Hydro Restoring Scalp SPA",
        duration: "60 minutes",
        glance: "Meridian head massage, hydrating micro-mist and scalp gua sha.",
        paragraphs: [
          "If massage is the part of a visit you look forward to, the Meridian session gives you several ways to experience touch.",
          "After aromatherapy, scalp acupressure and a double cleanse, your therapist begins the meridian head massage. A fine, hydrating mist follows, then conditioner and a gentle blow-dry. Towards the end of the session, your therapist massages your head by hand, then uses a gua sha tool along your scalp before the closing ritual.",
        ],
      },
    ],
    plan: {
      heading: "Plan your visit",
      body: "If you’re unsure which session to choose, select **Help me choose** on the visit form. You can mention any fragrance sensitivities or preferences around touch and water temperature when arranging your visit. Your preferred outlet will confirm the service, date and time with you. The listed times cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },

  hairCare: {
    route: "/treatments/hair-care/",
    h1: "Hair Care",
    intro:
      "How do your lengths and ends feel between washes? Roughness when you run your fingers through your hair, ends that snap as you brush, or a change in texture after colouring can each point you towards a different session. All three include a double cleanse, warm steam and a gentle blow-dry.",
    image: images.sessions.moisturisingCuticle,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "What brings you in"],
    },
    treatments: [
      {
        id: "moisturising-cuticle-hair-care",
        name: "Moisturising Cuticle Hair Care",
        duration: "65 minutes",
        glance: "Your lengths feel dry or rough, and you’d like a smoother finish.",
        paragraphs: [
          "The cuticle is the outer layer of each strand. If your lengths feel rough to the touch or your ends look frizzy, this session focuses on moisture and surface smoothness.",
          "It opens with aromatherapy and scalp acupressure. After a double cleanse, your therapist works through the moisturising treatment and steams your scalp and hair. A gentle blow-dry and a soothing head massage bring the session to a close.",
        ],
      },
      {
        id: "nourishing-cortex-hair-care",
        name: "Nourishing Cortex Hair Care",
        duration: "70 minutes",
        glance: "You’re noticing dullness, split ends or strands that break easily.",
        paragraphs: [
          "Beneath the cuticle sits the cortex, the part of a strand that gives it much of its strength and stretch. This session focuses on hair that looks dull, breaks easily or has split ends.",
          "After aromatherapy, scalp acupressure and a double cleanse, your therapist treats the lengths and follows with warm steam. There’s time after the blow-dry for a head massage and scalp gua sha.",
        ],
      },
      {
        id: "revitalising-chemical-damage-hair-care",
        name: "Revitalising Chemical Damage Hair Care",
        duration: "70 minutes",
        glance:
          "Your hair feels more fragile or tangles more easily after colouring, perming or heat styling.",
        paragraphs: [
          "Think back to your last colour or perm, or a stretch of frequent heat styling. If your lengths have felt drier since then, catch against one another or break when you brush them, this session focuses on that change in texture.",
          "Your therapist begins with aromatherapy, scalp acupressure and a double cleanse, then treats the fragile lengths before steaming your scalp and hair. A gentle blow-dry, head massage and scalp gua sha follow.",
        ],
      },
    ],
    plan: {
      heading: "Plan your visit",
      body: "If more than one session sounds familiar, select **Help me choose** on the visit form. Mention how your hair feels and when you last coloured, permed or heat-styled it. Your preferred outlet will confirm the service, date and time with you. The listed times cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },
};
