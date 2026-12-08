/* ---------------------------------------------------------------------------
 * /first-visit/ 02.04 Considered Care V2.1: "The Quiet Dialogue".
 *
 * Two columns on the page's warm cream. Left (sticky on desktop, where the
 * questions are the taller column): the eyebrow, "Before you choose" and a
 * fine organic curve ending in a dot. Right: the site's FAQ accordion
 * (src/components/FaqAccordion.tsx), one icon for each question.
 *
 * Behaviour: question 01 starts open; one open at a time; choosing the open
 * question closes it (all may be closed). Nothing opens or moves by itself.
 * The page is never scrolled to a question: when an answer above the one
 * chosen folds away, the chosen row is simply held where it was. The
 * answer unfolds by its own height (CSS grid rows, 0fr → 1fr), then fades
 * up a few pixels.
 *
 * Accessibility: each question is a heading holding a button with
 * aria-expanded and aria-controls; each answer is a labelled region, kept
 * in the document when closed but `inert` (its link out of the tab order).
 * A link inside an answer is its own control and never toggles it.
 *
 * Entrance (once, on first sight; useTrialReveal): eyebrow and heading,
 * the curve draws, its dot, the rows with their rules, then the open
 * answer. Reduced motion: no entrance, and opening is immediate.
 *
 * Copy: src/content/firstVisitPage.ts (`before`), P002 word for word.
 * Styles: src/styles/considered-care.css (this section only).
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { MapPin, ReceiptText, ShoppingBag, Clock } from "lucide-react";
import { FaqAccordion, type FaqItem } from "@/components/FaqAccordion";
import { useTrialReveal } from "@/components/TrialCollection";
import { firstVisitPage as page } from "@/content/firstVisitPage";
import "@/styles/considered-care.css";

/** One icon per question, in P002's order: the price, home care, time,
    where. */
const ICONS = [ReceiptText, ShoppingBag, Clock, MapPin];

export function ConsideredCare() {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  const { before } = page;
  const items: FaqItem[] = before.items.map((item, index) => ({ ...item, icon: ICONS[index] }));

  return (
    <section ref={sectionRef} className="fvc" aria-labelledby="fvp-before-heading">
      <div className="fvp-section fvc-inner">
        <div className="fvc-head">
          <p className="hero-eyebrow fvc-eyebrow">{before.eyebrow}</p>
          <h2 className="fvp-title fvc-title" id="fvp-before-heading">
            {before.heading}
          </h2>
          {/* The local organic curve and its endpoint dot. */}
          <svg className="fvc-curve" viewBox="0 0 240 48" aria-hidden="true" focusable="false">
            <path
              className="fvc-curve-line"
              d="M1 30 C 46 6, 88 6, 128 24 S 200 44, 228 20"
              pathLength={1}
            />
            <circle className="fvc-curve-dot" cx="228" cy="20" r="3.5" />
          </svg>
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
