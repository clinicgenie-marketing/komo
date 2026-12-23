/* ---------------------------------------------------------------------------
 * As featured in: the homepage's media mentions, after the Google reviews
 * and before the closing invitation (the owner, 17 December 2026). A slim
 * strip on the reviews' ivory: the publications' names set in type (no
 * logos), each with its award or feature beneath, each linking to the
 * article in a new tab. Words and links: src/content/press.ts.
 * Styles: index.css, .press.
 * ------------------------------------------------------------------------- */
import { PressRays } from "@/components/PressRays";
import { useId } from "react";
import { Motif } from "@/components/Motif";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { mediaUrl, responsive } from "@/lib/media";
import { PRESS_HEADING, pressMentions } from "@/content/press";
import { PHASE1_HOME, home } from "@/content/home";
import "@/styles/press.css";

/** Each article's picture (the owner's magazine images, 21 December 2026);
    a tall stand-in where a publication has none yet. */
const ArticleImage = ({ publication }: { publication: string }) => {
  const image = pressMentions.find((item) => item.publication === publication)?.image;
  if (!image)
    return <PhotoPlaceholder className="press-photo" ratio="941 / 1672" label="Article image" />;
  return (
    <span className="press-photo-frame">
    <img
      className="press-photo"
      {...responsive(image, "(max-width: 760px) 40vw, 180px")}
      alt=""
      width={941}
      height={1672}
      loading="lazy"
      decoding="async"
    />
    </span>
  );
};

/** Real fern leaves in the panel's corners, in place of the drawn stems
    (the owner, 21 December 2026): the photographed fern the homepage's
    "A closer look" section uses. */
const fern = { backgroundImage: `url("${mediaUrl("/images/backgrounds/leaf-ground-09.png", 1672, 1)}")` };

/** Vogue and GRAZIA with "Singapore" on its own line (the owner, 21
    December 2026). */
const nameLines = (publication: string) => {
  const match = /^(Vogue|GRAZIA) Singapore$/.exec(publication);
  if (!match) return publication;
  return (
    <>
      {match[1]}
      <br />
      Singapore
    </>
  );
};

/** A publication's article (press.ts). */
const articleOf = (publication: string) =>
  pressMentions.find((item) => item.publication === publication)?.href;

/** One treatment's feature (src/content/individualTreatments.ts,
    TREATMENT_PRESS): the box with that feature alone, centred. */
type OneFeature = { heading: string; publication: string; lead?: string; text: string; placeholder?: true };

export function MediaMentions({ feature }: { feature?: OneFeature } = {}) {
  const id = useId();
  if (feature)
    return (
      <section className="press" aria-labelledby={`${id}-heading`}>
        <div className="press-panel">
          <span className="press-fern press-fern--top" style={fern} aria-hidden="true" />
          <span className="press-fern press-fern--foot" style={fern} aria-hidden="true" />
          <h2 className="press-heading" id={`${id}-heading`}>
            {feature.heading}
            <Motif name="branch" className="motif-divider press-branch" />
          </h2>
          <ul className="press-list press-list--pair press-list--one">
            <li>
              {feature.placeholder ? (
                // No article yet: a marked stand-in, no link.
                <div className="press-item press-item--placeholder">
                  <span className="press-name">{feature.publication}</span>
                  <span className="press-lead">{feature.text}</span>
                </div>
              ) : (
                <a
                  className="press-item"
                  href={articleOf(feature.publication)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {/* Light falling into the deep green card (the owner,
                      23 December 2026: "prestigious, try a light ray"). */}
                  <PressRays />
                  <ArticleImage publication={feature.publication} />
                  {/* One line on the treatment pages (the owner, 21 December 2026). */}
                  <span className="press-name">{feature.publication}</span>
                  {feature.lead ? <span className="press-lead">{feature.lead}</span> : null}
                  <span className="press-read">
                    {feature.text}
                  </span>
                </a>
              )}
            </li>
          </ul>
        </div>
      </section>
    );
  return (
    <section className="press" aria-labelledby={`${id}-heading`}>
      {/* A sage panel (the owner, 17 December 2026: "a bit boring"), two
          faint stems in its corners, the heading larger with the branch
          beneath, fine rules between the publications. */}
      <div className="press-panel">
        <span className="press-fern press-fern--top" style={fern} aria-hidden="true" />
        <span className="press-fern press-fern--foot" style={fern} aria-hidden="true" />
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
          <ul className="press-list press-list--four">
            {home.press.features.map((item) => (
              <li key={item.publication}>
                <a
                  className="press-item"
                  href={articleOf(item.publication)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArticleImage publication={item.publication} />
                  <span className="press-name">{nameLines(item.publication)}</span>
                  <span className="press-read">
                    <span className="press-read-lead">{home.press.readAbout}</span>
                    <span className="press-read-title">{item.title}</span>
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
