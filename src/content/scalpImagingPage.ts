/**
 * /about/scalp-imaging/ (Phase 2 build pack, P2-11): How Scalp Imaging
 * Works, a practical walkthrough of looking at a scalp image at a KOMO
 * consultation. /about/ keeps its own short introduction (Understanding
 * scalp images, src/content/aboutPage.ts); this page is the longer read
 * that the concern articles, /first-visit/ and the footer link to.
 *
 * PRIVATE REVIEW. The page opens in launch phase 3 (src/content/launch.ts):
 * the dev server and the private build (`pnpm build:all`) have it; the
 * public build does not.
 *
 * COPY: the build pack's brief (04_P2-11_scalp_imaging.md), word for word.
 * It is WORKING EDITORIAL COPY, not approved for publication. The scope
 * line ("for cosmetic care and does not provide a medical diagnosis") is
 * part of it and is always shown with the section it belongs to.
 *
 * PHOTOGRAPHS: the three approved consultation photographs the site
 * already uses (src/content/images.ts, journey), and the screen detail
 * /about/ uses. Each crop is set for this page here; the files are not
 * changed. Gaps:
 *   - Three photographs serve four places, so the third still is a close
 *     crop of the opening photograph (the tablet and their hands).
 *   - The screen detail (section 03): no anonymised screen capture was
 *     supplied. The detail /about/ already shows stands there: the screen
 *     at the consultation desk, cut from the approved scanning photograph
 *     (500px). It is not a capture from the imaging device itself.
 */
import { images, type ImageSlot } from "@/content/images";

export const SCALP_IMAGING_PAGE = "/about/scalp-imaging/";

/** A photograph and its crop on this page. */
export type ImagingPhoto = {
  image: ImageSlot;
  /** Where the crop is centred (CSS object-position). */
  focus?: string;
  /** The crop's centre on phones and upright tablets (the opening). */
  mobileFocus?: string;
  /** Drawn this many times larger about `focus`, to crop closer. */
  zoom?: number;
};

export type ImagingLink = { label: string; href: string };

export const scalpImagingPage = {
  route: SCALP_IMAGING_PAGE,
  /** The way back to the short introduction, above the opening. */
  parent: { label: "About KOMO", href: "/about/" } as ImagingLink,

  /** 01 At the consultation. */
  hero: {
    eyebrow: "At the consultation",
    h1: "See your scalp up close",
    lead: "During a scalp consultation, you and your consultant can look at a magnified view of a small area of your scalp. You can point to something on the screen, ask what you’re seeing and share how that area feels to you.",
    // The consultant shows the guest a magnified scalp image on a tablet
    // (1.83:1); the crops keep both of them and the screen.
    photo: {
      image: images.journey.imaging,
      focus: "56% 50%",
      mobileFocus: "55% 50%",
    } as ImagingPhoto,
  },

  /** 02 From your parting to the screen: three captioned stills, in
      order. The captions read in sequence on their own. */
  steps: {
    heading: "From your parting to the screen",
    items: [
      {
        id: "conversation",
        title: "Start with a conversation",
        text: "Show us the area you’d like to look at.",
        // The consultant leans in beside the guest as she writes.
        photo: { image: images.journey.discussion, focus: "56% 50%" },
      },
      {
        id: "closer-look",
        title: "Take a closer look",
        text: "The imaging device brings a small section of scalp into view.",
        // The scalp camera at the guest's hair, the close-up on the screen
        // beside them.
        photo: { image: images.journey.scanning, focus: "86% 50%" },
      },
      {
        id: "together",
        title: "Look together",
        text: "Your consultant talks through the image with you.",
        // A close crop of the opening photograph: the tablet in their
        // hands, without their faces.
        photo: { image: images.journey.imaging, focus: "52% 70%", zoom: 2.3 },
      },
    ] as { id: string; title: string; text: string; photo: ImagingPhoto }[],
  },

  /** 03 What can an image tell me? */
  reading: {
    heading: "What can an image tell me?",
    paragraphs: [
      "The image shows the surface of the area in view. How your scalp feels between washes is something only you can describe. Both are useful when discussing cosmetic care.",
    ],
    /** The scope line: always shown, in plain text, beneath the paragraph. */
    scope: "Scalp imaging at KOMO is for cosmetic care and does not provide a medical diagnosis.",
    // STAND-IN (see above): /about/'s screen detail.
    detail: images.about.lensMonitor as ImageSlot,
  },

  /** 04 Where the conversation goes next, on the closing ground. */
  next: {
    heading: "Where the conversation goes next",
    body: "You might want to hear about a scalp care session, ask about your home routine, or take some time to decide.",
    links: [{ label: "Explore your first visit", href: "/first-visit/" }] as ImagingLink[],
  },
};
