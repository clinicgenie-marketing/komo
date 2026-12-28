/**
 * THE SITE'S ENTRANCE, on every page (the owner, 28 December 2026: "check
 * other section, add entrance animation... then spread across the other
 * pages, all would need entrance animation"). The rule in words:
 * instructions/ENTRANCE_ANIMATION.md. Styles: src/styles/brand-reveal.css.
 *
 * As "A closer look at your scalp" (home.css): photographs rise out of a
 * soft blur and settle in their frames, words rise in after them.
 *
 * The parts are listed here, once, for the whole site; the header, which is
 * on every page, runs it (SiteHeader.tsx). Sections with an entrance of
 * their own (data-reveal, the hero, the concerns, the steps, the closing
 * invitation, the footer) are not listed: one entrance each.
 *
 * Each part plays once, as it comes into view itself, so nothing plays out
 * of sight lower down a tall section; parts arriving together follow one
 * another. `data-brand` "wait", then "in", then removed, so the part's own
 * styles take over again. Never set with reduced motion, without
 * IntersectionObserver, or on what is already on screen (page openings
 * excepted): the finished section is the default state.
 */
import { useLayoutEffect } from "react";

/** Sections further down a page. */
const PARTS = [
  // What guests say, by outlet (LocationReviews.tsx).
  ".reviews-eyebrow, .reviews-heading, .reviews-intro, .lr-card",
  // KOMO Collection.
  ".pmatrix-heading, .pmatrix-photo, .pmatrix-item",
  // KOMO in the press.
  ".press-heading, .press-list > li",
  // Find your KOMO, and an outlet's own photographs (Outlets.tsx).
  ".outlets-branch-above, .outlets-heading, .outlets-intro, .outlets-guide",
  ".outlet-tabs, .outlet-stage, .outlet-details",
  // The trials' terms under the cards.
  ".trials-terms",
  // Questions, wherever a list of them stands (GuideParts.tsx).
  ".question-list-head, .question-list .faqa-item",
  // A photograph beside words (GuideParts.tsx).
  ".photo-beside-photo, .fvp-notes-leaf, .photo-beside-words > *",
  // About: the team, KOMO around the world.
  ".abt-team-copy > *",
  ".kg-stage, .kg-head, .kg-list, .kg-panel, .kg-asof",
  // Outlet pages.
  ".op-building, .loc-note",
  // Scalp and hair concerns.
  ".shc-paths-heading",
  // Treatments and their categories.
  ".uc-eyebrow, .uc-item, .tp-note, .tp-deciding-inner > :not(.press-stem), .tp-before > .tp-section-title, .tp-before-body > *",
  ".tc-glance-inner > *, .tc-treatment-head, .tc-treatment-body, .tc-plan-inner > *",
  // Privacy and terms.
  ".pol-closing",
].join(", ");

/** The openings with no entrance of their own: these play as the page
    opens, though they are on screen already. */
const OPENINGS =
  ".page-hero-copy > *, .pol-h1, .pol-section, .fvp .trials-host:not([data-reveal]) .trials-card";

/** One trial above another (phones): the collection's own entrance plays as
    its top arrives, so the trials after the first come in by themselves. */
const STACKED_TRIALS = ".trials-card + .trials-card";
const STACKED = "(max-width: 719px)";

/** Seconds between parts that arrive together. */
const STAGGER = 0.12;
/** Milliseconds: one part's entrance (brand-reveal.css), with a margin. */
const PART_MS = 1700;

export function useBrandReveal() {
  useLayoutEffect(() => {
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: number[] = [];
    const clear = (part: HTMLElement) => {
      delete part.dataset.brand;
      part.style.removeProperty("--brand-delay");
    };
    const arrive: IntersectionObserverCallback = (entries, observer) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          const part = entry.target as HTMLElement;
          observer.unobserve(part);
          part.style.setProperty("--brand-delay", `${(index * STAGGER).toFixed(2)}s`);
          part.dataset.brand = "in";
          timers.push(window.setTimeout(() => clear(part), PART_MS + index * STAGGER * 1000));
        });
    };
    // A section's parts wait until they are a little way up the screen; an
    // opening's play wherever on the first screen they stand.
    const sections = new IntersectionObserver(arrive, { rootMargin: "0px 0px -12% 0px" });
    const openings = new IntersectionObserver(arrive);
    const waiting: HTMLElement[] = [];
    const hold = (part: HTMLElement, observer: IntersectionObserver) => {
      waiting.push(part);
      part.dataset.brand = "wait";
      observer.observe(part);
    };

    const parts = window.matchMedia(STACKED).matches ? `${PARTS}, ${STACKED_TRIALS}` : PARTS;
    for (const part of Array.from(main.querySelectorAll<HTMLElement>(parts))) {
      const rect = part.getBoundingClientRect();
      if (rect.top >= window.innerHeight || rect.bottom <= 0) hold(part, sections);
    }
    for (const part of Array.from(main.querySelectorAll<HTMLElement>(OPENINGS))) {
      if (!waiting.includes(part)) hold(part, openings);
    }

    return () => {
      sections.disconnect();
      openings.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      waiting.forEach(clear);
    };
  }, []);
}
