/* ---------------------------------------------------------------------------
 * As featured in: the homepage's media mentions, after the Google reviews
 * and before the closing invitation (the owner, 17 December 2026). A slim
 * strip on the reviews' ivory: the publications' names set in type (no
 * logos), each with its award or feature beneath, each linking to the
 * article in a new tab. Words and links: src/content/press.ts.
 * Styles: index.css, .press.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { PRESS_HEADING, pressMentions } from "@/content/press";

export function MediaMentions() {
  const id = useId();
  return (
    <section className="press" aria-labelledby={`${id}-heading`}>
      <h2 className="press-heading" id={`${id}-heading`}>
        {PRESS_HEADING}
      </h2>
      <ul className="press-list">
        {pressMentions.map((item) => (
          <li key={item.publication}>
            <a className="press-item" href={item.href} target="_blank" rel="noopener noreferrer">
              <span className="press-name">{item.publication}</span>
              <span className="press-mention">{item.mention}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
