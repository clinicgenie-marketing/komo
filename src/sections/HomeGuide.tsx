/* ---------------------------------------------------------------------------
 * The homepage's new sections from the Phase 1 field guide (18 December
 * 2026, W01). Words: src/content/home.ts. Styles: src/styles/home.css.
 * English site only (App.tsx): the Chinese homepage has no translation of
 * them yet.
 *
 *   ScalpAndAppointment  "A closer look at your scalp" beside the scalp
 *                        imaging photograph, then "At your appointment";
 *                        before The KOMO experience, which shows the visit.
 *   HomeQuestions        the three short questions after the outlets, as a
 *                        list in the site's question accordion.
 *   FollowKomo           "Follow KOMO Singapore" after the close, on the
 *                        same botanical ground as The Final Ritual and the
 *                        footer (FinalRitual.tsx measures it through
 *                        `data-closing-part`), with the footer's icon links.
 *
 * ScalpAndAppointment moves with the scroll (three photographs, an outline
 * that moves between its two sections); the others have no motion.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, useState } from "react";
import { QuestionList } from "@/sections/GuideParts";
import "@/styles/follow-komo.css";
import { SocialLinks } from "@/components/SocialLinks";
import { faqs } from "@/content/faqs";
import { home } from "@/content/home";
import { images } from "@/content/images";
import { SIZES, mediaUrl, responsive } from "@/lib/media";

/** The three photographs, in scroll order (the owner, 21 December 2026),
    reused from The KOMO experience and the section's own: the scan close
    up from the side, the imaging screen, the tablet shown to the guest.
    `zoom` enlarges a photograph about `origin` inside its frame. */
const NOTES_PHOTOS = [
  { photo: images.journey.scanning, zoom: 1.5, origin: "44% 34%", focus: "44% 40%" },
  { photo: images.mirror.imaging, zoom: 1, origin: "50% 50%", focus: "50% 50%" },
  { photo: images.journey.imaging, zoom: 1, origin: "50% 40%", focus: "56% 50%" },
] as const;

/** Phones and tablets: the third photograph, with "At your appointment". */
const VISIT_PHOTO = NOTES_PHOTOS[2];

const FERN = "/images/backgrounds/leaf-ground-09.png";
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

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

export function ScalpAndAppointment() {
  const id = useId();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };

  // The scroll: while the section is held (desktop) or passes (phones), the
  // photograph changes in three steps; "At your appointment" comes with the
  // third, as "A closer look" fades back (home.css). No outline (the owner,
  // 21 December 2026).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const held = rect.height > vh * 1.5;
      const p = held
        ? clamp01(-rect.top / (rect.height - vh))
        : clamp01((vh * 0.55 - rect.top) / rect.height);
      const next = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
      if (next !== last) {
        last = next;
        setStage(next);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      last = -1;
      onScroll();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="home-notes" ref={sectionRef}>
      <div className="home-notes-hold">
        {/* Soft blurred ferns at two corners (the destination gallery's
            leaves, the owner, 21 December 2026): decoration only. */}
        <div className="home-notes-fern home-notes-fern--top" aria-hidden="true" style={fern} />
        <div className="home-notes-fern home-notes-fern--foot" aria-hidden="true" style={fern} />
        <div className="home-notes-inner">
          <div className="home-notes-frame">
            {NOTES_PHOTOS.map(({ photo, zoom, origin, focus }, index) => (
              <img
                key={photo.src}
                className={`home-notes-photo${index === stage ? " is-active" : ""}`}
                {...responsive(photo.src, zoom > 1 ? "min(100vw, 1200px)" : SIZES.column)}
                alt={index === stage ? photo.alt : ""}
                aria-hidden={index === stage ? undefined : true}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: focus, transform: zoom > 1 ? `scale(${zoom})` : undefined, transformOrigin: origin }}
              />
            ))}
          </div>
          <div className={`home-notes-words${stage === 2 ? " is-visit" : ""}`}>
            <section aria-labelledby={`${id}-scalp`}>
              <h2 className="home-notes-heading" id={`${id}-scalp`}>
                {twoLines(home.closerLook.heading)}
              </h2>
              <p className="home-notes-body">{home.closerLook.body}</p>
            </section>
            <section className="home-notes-visit" aria-labelledby={`${id}-visit`}>
              {/* Phones and tablets (home.css): no turning photographs; the
                  first stays above "A closer look" and the third leads "At
                  your appointment" (the owner, 23 December 2026). */}
              <div className="home-notes-visit-frame">
                <img
                  className="home-notes-visit-photo"
                  {...responsive(VISIT_PHOTO.photo.src, SIZES.column)}
                  alt={VISIT_PHOTO.photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: VISIT_PHOTO.focus }}
                />
              </div>
              <h2 className="home-notes-heading" id={`${id}-visit`}>
                {home.appointment.heading}
              </h2>
              <p className="home-notes-body">{home.appointment.body}</p>
            </section>
          </div>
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
