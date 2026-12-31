/* ---------------------------------------------------------------------------
 * The homepage's new sections from the Phase 1 field guide (18 December
 * 2026, W01). Words: src/content/home.ts. Styles: src/styles/home.css.
 * English site only (App.tsx): the Chinese homepage has no translation of
 * them yet.
 *
 *   ScalpAndAppointment  "A closer look at your scalp" and "At your
 *                        appointment", each beside its own photograph, the
 *                        two rows alternating sides; before the reviews.
 *   HomeQuestions        the three short questions after the outlets, as a
 *                        list in the site's question accordion.
 *   FollowKomo           "Follow KOMO Singapore" after the close, on the
 *                        same botanical ground as The Final Ritual and the
 *                        footer (FinalRitual.tsx measures it through
 *                        `data-closing-part`), with the footer's icon links.
 *
 * ScalpAndAppointment's two rows each come into view once (useTrialReveal);
 * the others have no motion.
 * ------------------------------------------------------------------------- */
import { useId, useRef } from "react";
import { useTrialReveal } from "@/components/TrialCollection";
import { QuestionList } from "@/sections/GuideParts";
import "@/styles/follow-komo.css";
import { SocialLinks } from "@/components/SocialLinks";
import { faqs } from "@/content/faqs";
import { home } from "@/content/home";
import { images } from "@/content/images";
import { mediaColor, mediaUrl, responsive } from "@/lib/media";

/** Two photographs, one for each section (the owner, 24 December 2026:
    "use only 2 image", laid out as the treatment pages' alternating
    photograph and words): the scalp report on its screen beside "A closer
    look", the head massage beside "Make yourself comfortable" (the owner,
    31 December 2026). The massage is an upright photograph: its frame
    holds the guest's face and both hands. `zoom` enlarges a photograph
    about `origin` inside its frame. */
const NOTES_PHOTOS = {
  scalp: { photo: images.homeNotes.report, zoom: 1, origin: "50% 50%", focus: "100% 50%" },
  visit: { photo: images.homeNotes.massage, zoom: 1, origin: "50% 50%", focus: "50% 76%" },
} as const;

/** The photographs' widths: half the page on wide screens, the column on
    phones and tablets (home.css). */
const NOTES_SIZES = "(max-width: 860px) 92vw, 600px";

const FERN = "/images/backgrounds/leaf-ground-09.png";

/** "A closer look at your scalp" on two lines (the owner, 21 December
    2026): "A closer look" / "at your scalp"; the Chinese the same way. */
const twoLines = (heading: string) => {
  const cut = heading.startsWith("A closer look ") ? 13 : heading.startsWith("细看") ? 2 : -1;
  if (cut < 0) return heading;
  return (
    <>
      {heading.slice(0, cut).trim()}
      <br />
      {heading.slice(cut).trim()}
    </>
  );
};

/** One row: the photograph and the words beside it; `reverse` puts the
    photograph on the right (wide screens; phones always photograph first). */
function NotesRow({
  id,
  heading,
  body,
  photo,
  reverse = false,
}: {
  id: string;
  heading: React.ReactNode;
  body: string;
  photo: (typeof NOTES_PHOTOS)[keyof typeof NOTES_PHOTOS];
  reverse?: boolean;
}) {
  const rowRef = useRef<HTMLElement>(null);
  useTrialReveal(rowRef);
  const { photo: image, zoom, origin, focus } = photo;
  return (
    <section
      ref={rowRef}
      className={`home-notes-row${reverse ? " home-notes-row--reverse" : ""}`}
      aria-labelledby={id}
    >
      <figure className="home-notes-frame" style={{ backgroundColor: mediaColor(image.src) }}>
        <img
          className="home-notes-photo"
          {...responsive(image.src, NOTES_SIZES)}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          style={{
            objectPosition: focus,
            transform: zoom > 1 ? `scale(${zoom})` : undefined,
            transformOrigin: origin,
          }}
        />
      </figure>
      <div className="home-notes-words">
        <h2 className="home-notes-heading" id={id}>
          {heading}
        </h2>
        <p className="home-notes-body">{body}</p>
      </div>
    </section>
  );
}

export function ScalpAndAppointment() {
  const id = useId();
  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };
  return (
    <div className="home-notes">
      <div className="home-notes-hold">
        {/* Soft blurred ferns at two corners (the destination gallery's
            leaves, the owner, 21 December 2026): decoration only. */}
        <div className="home-notes-fern home-notes-fern--top" aria-hidden="true" style={fern} />
        <div className="home-notes-fern home-notes-fern--foot" aria-hidden="true" style={fern} />
        <div className="home-notes-inner">
          <NotesRow
            id={`${id}-scalp`}
            heading={twoLines(home.closerLook.heading)}
            body={home.closerLook.body}
            photo={NOTES_PHOTOS.scalp}
          />
          <NotesRow
            id={`${id}-visit`}
            heading={home.appointment.heading}
            body={home.appointment.body}
            photo={NOTES_PHOTOS.visit}
            reverse
          />
        </div>
      </div>
    </div>
  );
}

export function HomeQuestions() {
  // As a list in the site's question accordion (the First Visit page's;
  // the owner, 18 December 2026), all closed: one icon per question.
  return (
    <QuestionList
      className="home-questions"
      eyebrow={faqs.home.eyebrow}
      heading={faqs.home.heading}
      items={faqs.home.items}
    />
  );
}


export function FollowKomo() {
  const id = useId();
  return (
    <section
      className="home-follow"
      aria-labelledby={`${id}-heading`}
      // Painted with The Final Ritual's ground (FinalRitual.tsx).
      data-closing-part=""
      // Light header controls over the green.
      data-header-tone="light"
    >
      <h2 className="home-follow-heading" id={`${id}-heading`}>
        {home.follow.heading}
      </h2>
      {/* The line naming the profiles is gone (the owner, 21 December
          2026): the heading and the icons say it. */}
      <SocialLinks className="footer-follow home-follow-links" />
    </section>
  );
}
