/* ---------------------------------------------------------------------------
 * The homepage's new sections from the Phase 1 field guide (18 December
 * 2026, W01). Words: src/content/home.ts. Styles: src/styles/home.css.
 * English site only (App.tsx): the Chinese homepage has no translation of
 * them yet.
 *
 *   ScalpAndAppointment  "A closer look at your scalp" beside the scalp
 *                        imaging photograph, then "At your appointment";
 *                        before The KOMO experience, which shows the visit.
 *   HomeQuestions        the three short questions after the outlets.
 *   FollowKomo           "Follow KOMO Singapore" after the close, on the
 *                        same botanical ground as The Final Ritual and the
 *                        footer (FinalRitual.tsx measures it through
 *                        `data-closing-part`), with the footer's icon links.
 *
 * Plain composition: no motion of their own.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { home } from "@/content/home";
import { images } from "@/content/images";
import { SIZES, responsive } from "@/lib/media";

export function ScalpAndAppointment() {
  const id = useId();
  const photo = images.mirror.imaging;
  return (
    <div className="home-notes">
      <div className="home-notes-inner">
        <img
          className="home-notes-photo"
          {...responsive(photo.src, SIZES.column)}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
        />
        <div className="home-notes-words">
          <section aria-labelledby={`${id}-scalp`}>
            <h2 className="home-notes-heading" id={`${id}-scalp`}>
              {home.closerLook.heading}
            </h2>
            <p className="home-notes-body">{home.closerLook.body}</p>
          </section>
          <section aria-labelledby={`${id}-visit`}>
            <h2 className="home-notes-heading" id={`${id}-visit`}>
              {home.appointment.heading}
            </h2>
            <p className="home-notes-body">{home.appointment.body}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export function HomeQuestions() {
  const id = useId();
  return (
    <div className="home-questions">
      <ul className="home-questions-list">
        {home.questions.map((item, index) => (
          <li key={item.question}>
            <section aria-labelledby={`${id}-q${index}`}>
              <h2 className="home-questions-heading" id={`${id}-q${index}`}>
                {item.question}
              </h2>
              <p className="home-notes-body">{item.answer}</p>
            </section>
          </li>
        ))}
      </ul>
    </div>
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
      <p className="home-follow-body">
        {home.follow.lead} {home.follow.accounts}
      </p>
      <SocialLinks className="footer-follow home-follow-links" />
    </section>
  );
}
