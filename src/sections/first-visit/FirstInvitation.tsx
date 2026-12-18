/* ---------------------------------------------------------------------------
 * /first-visit/ 02.01 — The First Invitation V2.0 ("The Art of Beginning").
 *
 * The page's hero: one continuous, asymmetrical composition about a screen
 * tall. The copy stands on warm ivory in the left 40–45%; the photograph
 * ("The Human Touch") fills the right and runs to the edge of the screen,
 * easing into the ivory through a soft gradient, with no panel, card or
 * seam. A blurred maidenhair sprig sits at the outer upper-left corner. At
 * the foot, a fine organic line comes to rest on a dot at the page's centre:
 * this section's half of the transition into 02.02 (the Ritual Selector).
 *
 * Phones and upright tablets: the photograph first (about the upper half),
 * easing into the ivory, then the copy in the page's flow.
 *
 * Entrance, once (frost to clarity): the photograph clears from an ivory
 * veil; the eyebrow, heading, paragraph and action follow. The copy's
 * sequence is CSS alone and its resting state is the visible one, so it is
 * there whatever happens. Never played with reduced motion.
 *
 * Scrolling away (wide screens, where the browser has scroll timelines):
 * the photograph drifts a little inside its frame and the copy recedes.
 * CSS only; the page scrolls normally.
 *
 * The action glides to 02.02 (its own anchor, clear of the floating header
 * through the page's scroll-padding).
 *
 * Copy and photograph: src/content/firstVisitPage.ts.
 * Styles: src/styles/first-invitation.css.
 * ------------------------------------------------------------------------- */
import { useLayoutEffect, useRef, type CSSProperties, type RefObject } from "react";
import { Arrow } from "@/components/Arrow";
import { firstVisitPage as page } from "@/content/firstVisitPage";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import "@/styles/first-invitation.css";

/** The maidenhair ground (public/images/backgrounds): its upper-left corner
    is the sprig at this section's outer edge. */
const FERN = "/images/backgrounds/leaf-ground-09.png";

/**
 * How wide the photograph is drawn. Wide screens: it covers a frame 70% of
 * the screen wide and a little over a screen tall (cropped a little at the
 * right on very wide screens), so its width follows the larger of the two. Phones and upright tablets: a frame the screen's width
 * and about half its height.
 */
const PHOTO_SIZES =
  "(max-width: 860px) max(100vw, 80vh), (orientation: portrait) and (max-width: 1100px) max(100vw, 80vh), max(82vw, 165vh)";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Longest the frost waits for the photograph before clearing anyway. */
const PHOTO_WAIT = 1400;

/**
 * Frost to clarity: the photograph is veiled before the first paint and
 * clears once it has arrived (or after a short wait, whichever is first):
 * `data-photo` "wait" then "in" on the section (first-invitation.css). Also
 * the individual treatment pages' hero (src/sections/treatment/TreatmentHero.tsx).
 */
export function usePhotoFrost(
  sectionRef: RefObject<HTMLElement | null>,
  photoRef: RefObject<HTMLImageElement | null>,
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section || !photo || window.matchMedia(REDUCED_MOTION).matches) return;
    section.dataset.photo = "wait";
    let frame = 0;
    const clear = () => {
      // Two frames, so the veiled state is painted before it clears.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          section.dataset.photo = "in";
        });
      });
    };
    const timer = window.setTimeout(clear, PHOTO_WAIT);
    const ready = () => {
      window.clearTimeout(timer);
      clear();
    };
    if (photo.complete) ready();
    else {
      photo.addEventListener("load", ready, { once: true });
      photo.addEventListener("error", ready, { once: true });
    }
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      photo.removeEventListener("load", ready);
      photo.removeEventListener("error", ready);
      delete section.dataset.photo;
    };
  }, [sectionRef, photoRef]);
}

/** The Phase 1 field guide's opening (firstVisitGuide): the H1 is the
    display line, no eyebrow; the lead and action as given. */
export type FirstInvitationCopy = {
  h1: string[];
  lead: string;
  action: { label: string; href: string };
};

export function FirstInvitation({ copy }: { copy?: FirstInvitationCopy } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const { intro } = page;
  const action = copy?.action ?? intro.action;
  const entry = mediaEntry(intro.image.src);

  usePhotoFrost(sectionRef, photoRef);

  /**
   * "Find my first visit trial": the browser's own jump to the anchor (the
   * address, focus order and the header's offset all behave as for any
   * in-page link), made to glide for this one move. The site keeps CSS
   * smooth scrolling off (index.css); reduced motion keeps the jump instant.
   */
  const glide = () => {
    if (window.matchMedia(REDUCED_MOTION).matches) return;
    const root = document.documentElement;
    root.style.scrollBehavior = "smooth";
    const done = () => {
      root.style.scrollBehavior = "";
      window.clearTimeout(timer);
      window.removeEventListener("scrollend", done);
    };
    const timer = window.setTimeout(done, 1600);
    window.addEventListener("scrollend", done);
  };

  return (
    <section
      className="fvi"
      ref={sectionRef}
      aria-labelledby="fvp-h1"
      // The header's controls: olive, over the ivory and the pale wash
      // along the photograph's top (SiteHeader.tsx).
      data-header-tone="dark"
      style={
        {
          "--fvi-focus": intro.focus.wide,
          "--fvi-focus-tall": intro.focus.tall,
        } as CSSProperties
      }
    >
      <div className="fvi-photo" style={{ backgroundColor: mediaColor(intro.image.src) }}>
        <img
          ref={photoRef}
          {...responsive(intro.image.src, PHOTO_SIZES)}
          alt={intro.image.alt}
          width={entry?.width}
          height={entry?.height}
          // The first screen's photograph: fetched at once, never lazily.
          fetchPriority="high"
          decoding="async"
        />
      </div>
      {/* The ivory the photograph eases into (left, top and foot), and the
          frost it clears from. Decoration: clicks pass through. */}
      <div className="fvi-blend" aria-hidden="true" />
      <div className="fvi-frost" aria-hidden="true" />
      <div
        className="fvi-fern"
        aria-hidden="true"
        // Drawn enlarged and softened at the corner: one copy, 1x.
        style={{ backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` }}
      />

      <div className="fvi-copy">
        {/* The H1 is the eyebrow, at the eyebrow's size; the display line
            below it is a paragraph (as on the treatment pages). */}
        {copy ? (
          <h1 className="fvi-title" id="fvp-h1">
            {copy.h1[0]} <br className="fvi-break" />
            {copy.h1.slice(1).join(" ")}
          </h1>
        ) : (
          <>
            <h1 className="hero-eyebrow fvi-eyebrow" id="fvp-h1">
              {page.h1}
            </h1>
            <p className="fvi-title">
              {intro.title[0]} <br className="fvi-break" />
              {intro.title[1]}
            </p>
          </>
        )}
        <p className="fvi-lead">{copy?.lead ?? intro.lead}</p>
        <div className="fvi-action">
          <a className="session-request" href={action.href} onClick={glide}>
            {action.label} <Arrow down />
          </a>
        </div>
      </div>
    </section>
  );
}
