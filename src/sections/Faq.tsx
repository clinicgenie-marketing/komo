/* ---------------------------------------------------------------------------
 * 10 First visit questions (storyboard frame 16). Not on any page at
 * present (App.tsx does not include it).
 *
 * The heading, then the three questions in the site's FAQ accordion
 * (src/components/FaqAccordion.tsx), all closed on entry.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_HEADING, faqs } from "@/content/faq";


export function Faq() {
  const id = useId();
  return (
    <section id="questions" className="faq" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{FAQ_HEADING}</h2>
      <FaqAccordion
        className="faq-list"
        items={faqs}
      />
    </section>
  );
}
