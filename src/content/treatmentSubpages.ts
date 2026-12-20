/**
 * The treatment category subpages, children of P003 (/treatments/), as the
 * site plan names them (the owner, 11 December 2026):
 *
 *   /treatments/scalp-care/           Scalp Care
 *                                     KOMO_Scalp_Care_Category_Subpage.md
 *   /treatments/deep-scalp-care/      Deep Scalp Care
 *                                     KOMO_Deep_Scalp_Care_Category_Subpage.md
 *   /treatments/hair-care/            Hair Care
 *                                     KOMO_Hair_Care_Category_Subpage.md
 *   /treatments/head-spa/             Head Spa (the menu's Scalp SPA category;
 *                                     at /treatments/scalp-spa/ until then,
 *                                     which now redirects: vercel.json)
 *                                     KOMO_Scalp_SPA_Category_Subpage.md
 *   /treatments/featured-treatments/  Featured Treatments (the menu's Featured
 *                                     Treatment category). NO BRIEF YET
 *                                     (KOMO_Featured_Treatments_Subpage.md has
 *                                     not been supplied): its words are the
 *                                     official treatment content's own, see
 *                                     `featuredTreatments` below.
 *
 * Each of the four briefed pages' copy is its brief's "Public website copy", word for word and
 * in its order: breadcrumb, H1, introduction, the comparison ("Sessions at a
 * glance"), one section per treatment, then "Plan your visit". Treatment
 * `id`s are the anchors given in each brief's "Internal layout and links".
 * In text, `**…**` marks words set in semibold. Titles and descriptions are
 * in each page's HTML entry (treatments/<slug>/index.html).
 *
 * FACTS: each treatment's name, listed time and care options are not
 * written here; they are read from the treatment menu
 * (src/content/treatments.ts, from docs/content/KOMO_Treatment_Content.csv,
 * the latest official treatment content), by the treatment's `id`. The
 * briefs' introductions and descriptions are kept: the sheet's category
 * descriptions and purposes have no place of their own on these pages.
 */
import { images, type ImageSlot } from "@/content/images";
import { localise } from "@/content/i18n";
import { menuSession, sessionLine, treatmentById, type SessionId } from "@/content/treatments";

/** The menu's Featured Treatment category. */
const featured = treatmentById("featured-treatment");

export type SubpageTreatment = {
  /** The heading's id: the brief's exact anchor, and the treatment's id on
      the menu. */
  id: SessionId;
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

/** A treatment's section: its facts from the menu, its words from the
    brief. `optionsLabel` is the brief's wording above the care options. */
const entry = (
  id: SessionId,
  copy: { glance: string; paragraphs: string[]; optionsLabel?: string },
): SubpageTreatment => {
  const menu = menuSession(id);
  return {
    id,
    name: menu.name,
    duration: menu.minutes ? `${menu.minutes} minutes` : undefined,
    glance: copy.glance,
    paragraphs: copy.paragraphs,
    options:
      menu.choice && copy.optionsLabel
        ? { label: copy.optionsLabel, items: menu.choice.options }
        : undefined,
  };
};

/** Shared by every page. */
export const SUBPAGE_PARENT = { label: "Treatments", href: "/treatments/" };
export const SUBPAGE_VISIT = { label: "Request a visit", href: "/contact/#visit-form" };

export const treatmentSubpages: Record<
  "scalpCare" | "deepScalpCare" | "headSpa" | "hairCare" | "featuredTreatments",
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
      entry("signature-scalp-care", {
        glance: "Six everyday care options, with a scalp essence chosen for your session.",
        paragraphs: [
          "Signature is a starting point for everyday scalp care. Tell your consultant what you’ve noticed between washes. Together, you’ll choose one focus for the session, whether that’s hydration, oil balance or a more soothing experience.",
          "Your therapist begins with scalp acupressure, then cleanses twice and conditions the lengths of your hair. After a gentle blow-dry, there’s time for a head massage. Your therapist then applies a scalp essence for your chosen focus before the closing ritual.",
        ],
        optionsLabel: "Choose one of six care options",
      }),
      entry("advanced-scalp-care", {
        glance:
          "Four options for recurring concerns, with scalp gua sha and an ampoule application.",
        paragraphs: [
          "Advanced gives you more time to focus on a concern you keep noticing, such as oiliness, sensitivity or flaking. Your consultant helps you select one of the four options below for that visit.",
          "The session opens with scalp acupressure, a double cleanse, conditioning and a gentle blow-dry. Your therapist then applies a targeted scalp essence and massages your head. After the head massage, your therapist uses a gua sha tool along the scalp and applies an ampoule before the closing ritual.",
        ],
        optionsLabel: "Choose one of four care options",
      }),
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
      entry("hair-fortifying-treatment", {
        glance: "For concerns about shedding or thinning. Includes a scalp tonic.",
        paragraphs: [
          "If you’re noticing more hair in your brush or thinning around your parting, the Hair Fortifying session focuses care at the roots.",
          "Your therapist begins with scalp acupressure, a double cleanse and conditioner through the lengths. After a gentle blow-dry, they apply a scalp tonic, then move into a head massage, scalp gua sha and an ampoule application. Towards the end, you can settle back for a neck and shoulder massage before the infrared light step.",
        ],
      }),
      entry("polypeptide-colour-shield-treatment", {
        glance: "For changes in natural hair colour, including greying. Includes a scalp mask.",
        paragraphs: [
          "You may have noticed a few silver strands at your temples or a change in colour along your parting. Polypeptide Colour Shield is the session on KOMO’s menu dedicated to these changes in natural pigment.",
          "After scalp acupressure, cleansing, conditioning and a gentle blow-dry, your therapist applies a scalp mask. The rest of the session includes a head massage, gua sha and an ampoule, followed by a neck and shoulder massage and infrared light.",
        ],
      }),
      entry("dual-collagen-regenerating-treatment", {
        glance:
          "Collagen-focused scalp care for concerns about scalp ageing or less fullness through the roots.",
        paragraphs: [
          "If your hair feels less full at the roots and you’d like to explore scalp care as you get older, Dual Collagen is KOMO’s collagen-focused session.",
          "After scalp acupressure, a double cleanse, conditioner and a gentle blow-dry, your therapist moves straight into a head massage. Scalp gua sha and an ampoule application follow. The final part of the visit includes a neck and shoulder massage and an infrared light step.",
        ],
      }),
    ],
    plan: {
      heading: "Plan your visit",
      body: "If thinning and a change in fullness both sound familiar, select **Help me choose** on the visit form. You can describe what you’ve noticed in your own words and discuss which session you’d prefer. Your chosen outlet will confirm the service, date and time with you. The times above cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },

  // The page's name and address are the site plan's ("Head Spa",
  // /treatments/head-spa/); its treatments keep their official names.
  headSpa: {
    route: "/treatments/head-spa/",
    h1: "Head Spa",
    intro:
      "What would you most enjoy at the basin? In the Waterfall session, you can settle back as water flows over your scalp, followed by the warmth of steam. In the Meridian session, your therapist combines hands-on massage with a fine mist and scalp gua sha. Both begin with aromatherapy and gentle pressure on the scalp.",
    image: images.sessions.waterfall,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "What to expect"],
    },
    treatments: [
      entry("aromatic-waterfall-relaxing-scalp-spa", {
        glance: "Flowing water over the scalp, warm steam and a head massage.",
        paragraphs: [
          "If the sound and feel of flowing water are what draw you to a head spa, this is the session to explore.",
          "After aromatherapy and scalp acupressure, your therapist washes your scalp and hair twice. As you recline at the basin, water flows over your scalp for the waterfall hydro-massage. Warm steam follows. Your therapist gently blow-dries your hair, then gives you a soothing head massage before the closing ritual.",
        ],
      }),
      entry("meridian-hydro-restoring-scalp-spa", {
        glance: "Meridian head massage, hydrating micro-mist and scalp gua sha.",
        paragraphs: [
          "If massage is the part of a visit you look forward to, the Meridian session gives you several ways to experience touch.",
          "After aromatherapy, scalp acupressure and a double cleanse, your therapist begins the meridian head massage. A fine, hydrating mist follows, then conditioner and a gentle blow-dry. Towards the end of the session, your therapist massages your head by hand, then uses a gua sha tool along your scalp before the closing ritual.",
        ],
      }),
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
      entry("moisturising-cuticle-hair-care", {
        glance: "Your lengths feel dry or rough, and you’d like a smoother finish.",
        paragraphs: [
          "The cuticle is the outer layer of each strand. If your lengths feel rough to the touch or your ends look frizzy, this session focuses on moisture and surface smoothness.",
          "It opens with aromatherapy and scalp acupressure. After a double cleanse, your therapist works through the moisturising treatment and steams your scalp and hair. A gentle blow-dry and a soothing head massage bring the session to a close.",
        ],
      }),
      entry("nourishing-cortex-hair-care", {
        glance: "You’re noticing dullness, split ends or strands that break easily.",
        paragraphs: [
          "Beneath the cuticle sits the cortex, the part of a strand that gives it much of its strength and stretch. This session focuses on hair that looks dull, breaks easily or has split ends.",
          "After aromatherapy, scalp acupressure and a double cleanse, your therapist treats the lengths and follows with warm steam. There’s time after the blow-dry for a head massage and scalp gua sha.",
        ],
      }),
      entry("revitalising-chemical-damage-hair-care", {
        glance:
          "Your hair feels more fragile or tangles more easily after colouring, perming or heat styling.",
        paragraphs: [
          "Think back to your last colour or perm, or a stretch of frequent heat styling. If your lengths have felt drier since then, catch against one another or break when you brush them, this session focuses on that change in texture.",
          "Your therapist begins with aromatherapy, scalp acupressure and a double cleanse, then treats the fragile lengths before steaming your scalp and hair. A gentle blow-dry, head massage and scalp gua sha follow.",
        ],
      }),
    ],
    plan: {
      heading: "Plan your visit",
      body: "If more than one session sounds familiar, select **Help me choose** on the visit form. Mention how your hair feels and when you last coloured, permed or heat-styled it. Your preferred outlet will confirm the service, date and time with you. The listed times cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },

  /**
   * PROVISIONAL (no brief yet). Nothing here is newly written: the
   * introduction is the official content's description of the category;
   * each treatment's words are its statement and description from the
   * same sheet (src/content/treatments.ts), or the site's existing line
   * where the sheet's wording awaits a claims review (Tension Relief
   * Therapy); "Plan your visit" is sentences shared by the other pages'
   * briefs. Replace with the brief's copy when it is supplied.
   */
  featuredTreatments: {
    route: "/treatments/featured-treatments/",
    h1: "Featured Treatments",
    intro: featured.description,
    // No dedicated photograph yet: the basin lather stands in (as on the
    // homepage and /treatments/).
    image: featured.image,
    focus: featured.focus,
    glance: {
      heading: "Sessions at a glance",
      columns: ["Session", "Duration", "What it is for"],
    },
    treatments: featured.sessions.map((session) =>
      entry(session.id, {
        glance: session.focus!,
        paragraphs: session.claimsReview
          ? [sessionLine(session)]
          : [session.statement, ...session.description],
      }),
    ),
    plan: {
      heading: "Plan your visit",
      body: "If you’re unsure which session to choose, select **Help me choose** on the visit form. Your preferred outlet will confirm the service, date and time with you. The listed times cover the service itself. Ask your outlet how long to allow for the whole visit.",
    },
  },
};

// The Chinese site (src/content/i18n.ts).
localise({ SUBPAGE_PARENT, SUBPAGE_VISIT, treatmentSubpages });
