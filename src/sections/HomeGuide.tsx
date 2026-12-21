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

const FERN = "/images/backgrounds/leaf-ground-09.png";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function ScalpAndAppointment() {
  const id = useId();
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const ringRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };

  // The scroll: while the section is held (desktop) or passes (phones), the
  // photograph changes in three steps and the outline, drawn around "A
  // closer look" as the section comes in, moves to "At your appointment"
  // with the third photograph.
  useEffect(() => {
    const section = sectionRef.current;
    const ring = ringRef.current;
    if (!section || !ring) return;
    const still = window.matchMedia(REDUCED_MOTION).matches;
    let frame = 0;
    let last = -1;
    const place = (index: number) => {
      const block = blockRefs.current[index];
      const words = wordsRef.current;
      if (!block || !words) return;
      ring.style.setProperty("--ring-y", `${block.offsetTop}px`);
      ring.style.setProperty("--ring-h", `${block.offsetHeight}px`);
    };
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const held = rect.height > vh * 1.5;
      const p = held
        ? clamp01(-rect.top / (rect.height - vh))
        : clamp01((vh * 0.55 - rect.top) / rect.height);
      const next = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
      ring.style.setProperty("--draw", still ? "1" : String(clamp01((vh * 0.9 - rect.top) / (vh * 0.6))));
      if (next !== last) {
        last = next;
        setStage(next);
        place(next === 2 ? 1 : 0);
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
          <div className={`home-notes-words${stage === 2 ? " is-visit" : ""}`} ref={wordsRef}>
            <div className="home-notes-ring" ref={ringRef} aria-hidden="true" />
            <section aria-labelledby={`${id}-scalp`} ref={(el) => { blockRefs.current[0] = el; }}>
              <h2 className="home-notes-heading" id={`${id}-scalp`}>
                {home.closerLook.heading}
              </h2>
              <p className="home-notes-body">{home.closerLook.body}</p>
            </section>
            <section className="home-notes-visit" aria-labelledby={`${id}-visit`} ref={(el) => { blockRefs.current[1] = el; }}>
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
      items={home.questions}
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
      <p className="home-follow-body">
        {home.follow.lead} {home.follow.accounts}
      </p>
      <SocialLinks className="footer-follow home-follow-links" />
    </section>
  );
}
