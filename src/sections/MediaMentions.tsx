/* ---------------------------------------------------------------------------
 * As featured in: the homepage's media mentions, after the Google reviews
 * and before the closing invitation (the owner, 17 December 2026). A slim
 * strip on the reviews' ivory: the publications' names set in type (no
 * logos), each with its award or feature beneath, each linking to the
 * article in a new tab. Words and links: src/content/press.ts.
 * Styles: index.css, .press.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { Motif } from "@/components/Motif";
import { PRESS_HEADING, pressMentions } from "@/content/press";
import { PHASE1_HOME, home } from "@/content/home";
import "@/styles/press.css";

/** A publication's article (press.ts). */
const articleOf = (publication: string) =>
  pressMentions.find((item) => item.publication === publication)?.href;

export function MediaMentions() {
  const id = useId();
  return (
    <section className="press" aria-labelledby={`${id}-heading`}>
      {/* A sage panel (the owner, 17 December 2026: "a bit boring"), two
          faint stems in its corners, the heading larger with the branch
          beneath, fine rules between the publications. */}
      <div className="press-panel">
        <Motif name="leaves" className="press-stem press-stem-left" />
        <Motif name="corner" className="press-stem press-stem-right" />
        <h2 className="press-heading" id={`${id}-heading`}>
          {PHASE1_HOME ? home.press.heading : PRESS_HEADING}
          <Motif name="branch" className="motif-divider press-branch" />
        </h2>
        {/* English: the Phase 1 field guide's two homepage features, in
            two parts side by side with a fine rule between (the owner,
            18 December 2026): the publication, then what to read there;
            each a link to the article. The full list is the About page's.
            Chinese: the list as before. */}
        {PHASE1_HOME ? (
          <ul className="press-list press-list--pair">
            {home.press.features.map((item) => (
              <li key={item.publication}>
                <a
                  className="press-item"
                  href={articleOf(item.publication)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="press-name">{item.publication}</span>
                  <span className="press-read">
                    {item.text} <span aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="press-list">
            {pressMentions.map((item) => (
              <li key={item.publication}>
                <a
                  className="press-item"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="press-name">{item.publication}</span>
                  <span className="press-mention">{item.mention}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
