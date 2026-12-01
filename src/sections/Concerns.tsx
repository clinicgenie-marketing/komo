/* ---------------------------------------------------------------------------
 * 02 Four treatments: Scalp Care, Deep Scalp Care, Hair Care, Scalp SPA.
 *
 * Four arched boxes (the mirror silhouette: arched top, thin inset outline,
 * warm photography), four across on wide screens, two by two below that.
 * Each shows its photograph and name, the name on a light glass band. On
 * hover or keyboard focus a restrained reflection crosses the glass. Each
 * box is one button: it opens that treatment's sessions in Section 03,
 * growing its photograph into the full-screen scene (src/lib/reflection.ts).
 * "Back to treatments" in Section 03 reverses it and returns focus here.
 *
 * After Section 01's scroll sequence the section overlaps the hero's last
 * stretch (see `.hero.is-scrubbed + .concerns` in index.css): its content
 * (.concerns-stage) is held on screen, hidden, until Section 01's steam
 * fully covers the screen, then shown beneath it and revealed as the steam
 * clears, with a cropped sprig of the hero's foliage at the upper left.
 * Scrolling stays native throughout.
 *
 * Reduced motion: no overlap and no steam; the boxes sit in normal flow and
 * choosing one moves to Section 03 at once.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef } from "react";
import { CONCERNS_HEADING_ID } from "@/content/concerns";
import { images } from "@/content/images";
import { TREATMENTS_HEADING, treatments, type Treatment } from "@/content/treatments";
import { chooseTreatment } from "@/lib/treatmentChoice";
import { enterReflection } from "@/lib/reflection";

/** Scroll position of Section 03's scene (the top of the sessions/range journey). */
export function sessionsScrollY() {
  const scene = document.getElementById("sessions");
  return scene ? scene.getBoundingClientRect().top + window.scrollY : window.scrollY;
}

/**
 * Scroll position where Section 02's boxes are in place: its stage at rest,
 * just after the steam hold.
 */
export function treatmentsScrollY() {
  const section = document.getElementById("concerns");
  if (!section) return window.scrollY;
  const overlap = section.querySelector<HTMLElement>(".concerns-overlap");
  const hold = overlap && getComputedStyle(overlap).display !== "none" ? overlap.offsetHeight : 0;
  return section.getBoundingClientRect().top + window.scrollY + hold;
}

export function treatmentBox(id: string) {
  return document.querySelector<HTMLButtonElement>(`.treatment[data-treatment="${id}"]`);
}

/** The box's photograph, brought into view first if it is off screen
    (phones, where the boxes stack). */
export function treatmentPhoto(id: string) {
  const photo = treatmentBox(id)?.querySelector<HTMLElement>(".treatment-arch") ?? null;
  if (!photo) return null;
  const rect = photo.getBoundingClientRect();
  const top = 80;
  if (rect.top < top || rect.bottom > window.innerHeight) {
    window.scrollTo({
      top: window.scrollY + rect.top - Math.max(top, (window.innerHeight - rect.height) / 2),
      behavior: "instant",
    });
  }
  return photo;
}

function TreatmentBox({ treatment }: { treatment: Treatment }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <li className="treatment-item">
      <button
        type="button"
        ref={ref}
        className="treatment"
        data-treatment={treatment.id}
        aria-controls="sessions"
        onClick={() => {
          const photo = ref.current?.querySelector<HTMLElement>(".treatment-arch");
          chooseTreatment(treatment.id);
          // Section 03 may be hidden (App.tsx): nothing to enter then.
          if (!photo || !document.getElementById("sessions")) return;
          enterReflection({
            photo,
            src: treatment.image.src,
            focus: treatment.focus,
            targetY: sessionsScrollY,
            focusTarget: () => document.getElementById("sessions-heading"),
          });
        }}
      >
        <span className="treatment-arch">
          <img
            className="treatment-photo"
            src={treatment.image.src}
            alt=""
            style={{ objectPosition: treatment.focus }}
            loading="lazy"
          />
          <span className="treatment-outline" aria-hidden="true" />
          <span className="treatment-sweep" aria-hidden="true" />
          <span className="treatment-title">{treatment.name}</span>
        </span>
      </button>
    </li>
  );
}

export function Concerns() {
  const stageRef = useRef<HTMLDivElement>(null);

  // The stage's height, so a stage taller than the screen (phones: the
  // boxes stack) is held by its top edge rather than its foot (index.css).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      stage.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="concerns"
      className="concerns"
      aria-labelledby={CONCERNS_HEADING_ID}
      // The header stays a solid bar over the box photographs.
      data-header-solid
    >
      {/* After the hero's sequence: scroll room over the hero's last stretch,
          while the stage below is held on screen beneath the steam. */}
      <div className="concerns-overlap" aria-hidden="true" />
      {/* The section's content. In normal flow this box has no effect
          (display: contents); after the hero's sequence it is held on
          screen and revealed through the steam (Hero.tsx, index.css). */}
      <div className="concerns-stage" ref={stageRef}>
        <div className="concerns-ivory" aria-hidden="true" />
        {/* A cropped sprig of Hero 1's own foliage, at the upper-left edge. */}
        <div
          className="treatments-sprig"
          aria-hidden="true"
          style={{ backgroundImage: `url("${images.hero.first.src}")` }}
        />
        <h2 className="concerns-heading" id={CONCERNS_HEADING_ID}>
          {TREATMENTS_HEADING}
        </h2>
        <ul className="treatments">
          {treatments.map((treatment) => (
            <TreatmentBox key={treatment.id} treatment={treatment} />
          ))}
        </ul>
      </div>
    </section>
  );
}
