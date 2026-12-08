/* ---------------------------------------------------------------------------
 * The opening of every page beyond the homepage, in the homepage hero's
 * style: one photograph across the full width (the header floats clear over
 * it), a soft ivory veil gathered behind the copy at lower left, and the
 * copy set as the homepage sets it: a small uppercase eyebrow, the display
 * line (here the page's H1), the lead, then the actions.
 *
 * Phones: the photograph first, easing into the page's ivory, with the copy
 * beneath it.
 *
 * Styles: src/index.css (.page-hero).
 * ------------------------------------------------------------------------- */
import type { ReactNode } from "react";
import { mediaColor, responsive } from "@/lib/media";

/** The photograph is drawn across the whole screen; on phones it is cropped
    upright from a wide picture, so it is drawn about twice the screen's
    width. */
const SIZES = "(max-width: 860px) 220vw, 100vw";

export function PageHero({
  id,
  eyebrow,
  title,
  lead,
  note,
  image,
  focus,
  caption,
  children,
}: {
  /** The H1's id (the section is labelled by it). */
  id: string;
  eyebrow?: string;
  title: string;
  lead: string;
  /** A smaller paragraph beneath the lead. */
  note?: string;
  image: { src: string; alt: string };
  /** Where the photograph's crop is centred (CSS object-position). */
  focus?: string;
  /** A line naming the photograph, set small at its lower right. */
  caption?: string;
  /** The actions (buttons, links), beneath the copy. */
  children?: ReactNode;
}) {
  return (
    <section className="page-hero" aria-labelledby={id} data-header-tone="dark">
      <div className="page-hero-photo" style={{ backgroundColor: mediaColor(image.src) }}>
        <img
          {...responsive(image.src, SIZES)}
          alt={image.alt}
          style={focus ? { objectPosition: focus } : undefined}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="page-hero-copy">
        {eyebrow ? <p className="hero-eyebrow">{eyebrow}</p> : null}
        <h1 className="page-hero-title" id={id}>
          {title}
        </h1>
        <p className="hero-lead">{lead}</p>
        {note ? <p className="page-hero-note">{note}</p> : null}
        {children ? <div className="hero-actions">{children}</div> : null}
      </div>
      {caption ? <p className="page-hero-caption">{caption}</p> : null}
    </section>
  );
}
