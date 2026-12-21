/* ---------------------------------------------------------------------------
 * /first-visit/ 02.04 Considered Care V2.1: "The Quiet Dialogue".
 *
 * Two columns on the page's warm cream. Left (sticky on desktop, where the
 * questions are the taller column): the eyebrow, "Before you choose" and a
 * photograph of a consultant talking a guest through two KOMO shampoos. Right: the site's FAQ accordion
 * (src/components/FaqAccordion.tsx), one icon for each question.
 *
 * Behaviour: question 01 starts open; one open at a time; choosing the open
 * question closes it (all may be closed). Nothing opens or moves by itself.
 * The page stays where it is when a question is chosen: an answer above
 * it folds away and the rows below move up (src/components/
 * FaqAccordion.tsx). The answer unfolds by its own height (CSS grid rows, 0fr → 1fr), then fades
 * up a few pixels.
 *
 * Accessibility: each question is a heading holding a button with
 * aria-expanded and aria-controls; each answer is a labelled region, kept
 * in the document when closed but `inert` (its link out of the tab order).
 * A link inside an answer is its own control and never toggles it.
 *
 * Entrance (once, on first sight; useTrialReveal): eyebrow and heading,
 * the photograph clears, the rows with their rules, then the open
 * answer. Reduced motion: no entrance, and opening is immediate.
 *
 * Copy: src/content/firstVisitPage.ts (`before`), P002 word for word.
 * Styles: src/styles/considered-care.css (this section only).
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { useTrialReveal } from "@/components/TrialCollection";
import { firstVisitPage as page } from "@/content/firstVisitPage";
import { images } from "@/content/images";
import { mediaColor, responsive } from "@/lib/media";
import "@/styles/considered-care.css";

type Copy = {
  eyebrow: string;
  heading: string;
  items: { question: string; answer: string; link?: { label: string; href: string } }[];
};

/** Drawn width: the heading column on desktop (about 31% of the content),
    the content's full width below 861px. */
const PHOTO_SIZES = "(max-width: 860px) 100vw, 30vw";

/** `copy`: another set of questions in the same section (the field
    guide's, on the English page); P002's without it. Every row carries the
    site's one question icon (FaqAccordion). */
export function ConsideredCare({
  copy,
  ground,
  botanical,
}: {
  copy?: Copy;
  /** The trials' botanical ground behind a rounded white panel (the
      owner, 21 December 2026): the picture's URL, set as --closing-image. */
  ground?: string;
  /** The homepage's "What have you noticed lately?" ground instead: the
      leaf picture at the top left on warm ivory, a light veil, no panel
      (the owner, 21 December 2026): the picture's path. */
  botanical?: string;
} = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  const before = copy ?? page.before;
  const items: FaqItem[] = before.items;

  return (
    <section
      ref={sectionRef}
      className={botanical ? "fvc fvc--botanical" : ground ? "fvc fvc--ground" : "fvc"}
      style={ground ? ({ "--closing-image": `url("${ground}")` } as React.CSSProperties) : undefined}
      aria-labelledby="fvp-before-heading"
    >
      {botanical ? (
        <div className="fvc-botanical" aria-hidden="true">
          <img {...responsive(botanical, "100vw")} alt="" decoding="async" draggable={false} />
        </div>
      ) : null}
      <div className="fvp-section fvc-inner">
        <div className="fvc-head">
          {before.eyebrow ? <p className="hero-eyebrow fvc-eyebrow">{before.eyebrow}</p> : null}
          <h2 className="fvp-title fvc-title" id="fvp-before-heading">
            {before.heading}
          </h2>
          <figure
            className="fvc-photo"
            style={{ backgroundColor: mediaColor(images.sessions.consideredCare.src) }}
          >
            <img
              {...responsive(images.sessions.consideredCare.src, PHOTO_SIZES)}
              alt={images.sessions.consideredCare.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        {/* Question 01 open at first. The first choice ends the entrance's
            hold on the open answer. */}
        <FaqAccordion
          className="fvc-list"
          items={items}
          defaultOpen={0}
          onChoose={() => sectionRef.current?.setAttribute("data-touched", "")}
        />
      </div>
    </section>
  );
}
