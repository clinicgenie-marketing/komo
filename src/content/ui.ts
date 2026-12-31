/**
 * The site's own interface words: labels for screen readers, controls and
 * small fixed phrases that the components used to carry themselves. Kept
 * here so the Chinese site (src/content/i18n.ts) can translate them too.
 */
import { translate } from "@/content/i18n";
import zh from "@/content/zh/ui";

export const ui = {
  homeLabel: "KOMO Wellness, home",
  // The homepage's search title and description (Phase 1 field guide,
  // 18 December 2026, W01). The Chinese twins: src/content/zh/ui.ts.
  homeTitle: "Scalp Treatments and Head Spa in Singapore | KOMO",
  homeDescription:
    "Compare scalp treatments, head spas and hair care at KOMO Scalp & Hair Wellness Singapore. First visits start at S$58. Find us in Orchard and Holland Village.",
  language: "Language",
  mainNav: "Main",
  footerNav: "Footer",
  legalNav: "Legal",
  backToTop: "Back to top",
  /** The homepage's opening banner (HeroBanner.tsx). */
  banner: {
    role: "carousel",
    slide: "Slide {n} of {count}",
    previous: "Previous slide",
    next: "Next slide",
    pause: "Pause the slides",
    play: "Play the slides",
  },
  /** Beside a trial price: "S$58 first visit". */
  firstVisitPrice: "first visit",
  /** Read aloud in place of the stars. */
  rated: "Rated {n} out of 5",
  soundOn: "Waterfall sounds on",
  soundOff: "Waterfall sounds off",
  careJourney: {
    eyebrow: "The KOMO experience",
    title: "Personalised Scalp Care Process",
    lead: "Thoughtful care, from the moment you arrive.",
  },
  /** The Final Ritual's own invitation (FinalRitual.tsx). */
  ritual: {
    eyebrow: "A moment for you",
    heading: ["Let everything else", "wait a little."],
    body: [
      "Come for the sound of running water or the slow rhythm of a head massage.",
      "Tell us which part you’re looking forward to most.",
    ],
    cta: "Request a visit",
    micro: "Still choosing? We can help you compare treatments.",
  },
  outlets: {
    tabs: "Stores",
    closePhotos: "Close full screen photographs",
    previousPhoto: "Previous photograph",
    nextPhoto: "Next photograph",
    /** "{name}" is the outlet's name. */
    map: "Map of {name}: get directions in Google Maps",
    viewPhotos: "View {name} photographs full screen",
  },
  locations: {
    address: "Address",
    findUs: "Find us",
    firstVisit: "First visit",
    back: "Back to locations",
    /** "{alt}" is the photograph's description. */
    showLarger: "Show larger: {alt}",
    busServices: "Bus services",
  },
  reviews: {
    region: "Google reviews",
    previous: "Previous review",
    next: "Next review",
    pause: "Pause reviews",
    play: "Play reviews",
    /** "{n}", "{total}" and "{name}". */
    show: "Show review {n} of {total}, by {name}",
  },
  /** "{name}" is the product's name. */
  showProduct: "{name}: show in the product list",
  relaxation: "Relaxation services",
  menu: "Menu",
  /** Beside the sound toggle, for screen readers. */
  ambience: "",
  /** The treatment catalogue on /treatments/ (TreatmentCollection.tsx). */
  collection: {
    /** A category's treatment count, by number: [2] is "Two treatments". */
    count: ["", "One treatment", "Two treatments", "Three treatments", "Four treatments"],
    close: "Close",
    /** "{name}" is the category's name. */
    closeNamed: "Close {name}",
  },
  /** "{n} min". */
  minutes: "{n} min",
  /** "{n} of {total}" (carousel dots); "Step {n} of {total}: …". */
  ofTotal: "{n} of {total}",
  step: "Step {n} of {total}:",
  photograph: "{label}, photograph {n} of {total}",
  swipe: "Swipe to explore",
  drag: "Drag to explore",
  viewProduct: "View product",
  rangeNotes: {
    wash: "Cleanse the scalp and hair",
    care: "Condition the lengths",
    nourish: "Apply a scalp essence",
  },
};

/** Fills "{name}"-style slots in an interface phrase. */
export const fill = (phrase: string, values: Record<string, string | number>) =>
  phrase.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

translate({ ui }, zh);
