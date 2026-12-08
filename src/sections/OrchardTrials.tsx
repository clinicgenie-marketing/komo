/* ---------------------------------------------------------------------------
 * 08b Orchard Trial Collection (KOMO Harmony Composition, Orchard Trial
 * Collection V1.0)
 *
 * The homepage's close, between Google Reviews and the footer, in place of
 * The Final Ritual: the same frosted botanical ground, shared with the
 * footer and darkening towards the page's foot, under the same ivory curve
 * at its top edge. Three trials as one collection, in the language of the Harmony
 * Composition (src/components/HarmonyComposition.tsx, About KOMO): a centred
 * heading and introduction, three equal photographs, one fine line with a
 * dot for each, and under each dot the trial's duration, name, description,
 * prices and its own action; then one general action and the voucher notes,
 * in full.
 *
 * The photographs, the arch and the shared rows are the trial collection
 * (src/components/TrialCollection.tsx), which /first-visit/ 02.02 also
 * uses, on cream; this section gives it the green ground and its words.
 *
 * Entrance, once, as the section comes into view: `data-reveal` "wait" then
 * "in"; CSS runs the sequence (src/styles/orchard-trials.css). Never set
 * with reduced motion or without IntersectionObserver: the finished
 * composition is the default state.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef } from "react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import { ORCHARD_TRIALS, orchardTrials } from "@/content/orchardTrials";
import { mediaUrl } from "@/lib/media";
import { createWaterRipple } from "@/lib/waterRipple";
import "@/styles/orchard-trials.css";

/** The one frosted botanical ground shared with the footer
    (public/images/home), served from its optimised copy. */
const GROUND = "/images/home/treatment-bg-3.png";

/** Drawn width of a photograph. */
const PHOTO_SIZES = "(max-width: 719px) 92vw, (max-width: 1280px) 31vw, 380px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function OrchardTrials() {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const waterRef = useRef<HTMLCanvasElement>(null);

  // One background for this section and the footer beneath it, drawn once
  // across both (as The Final Ritual did): each paints its own part of the
  // same picture and the same top-to-bottom shade (CSS, .trials and
  // html[data-closing] .site-footer). Here the pair is measured so the two
  // parts meet exactly. Set on <html>, on this page only.
  useEffect(() => {
    const section = sectionRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!section || !footer) return;
    const root = document.documentElement;
    root.style.setProperty("--closing-image", `url("${mediaUrl(GROUND, 1672, 1)}")`);
    const size = () => {
      const top = section.getBoundingClientRect().top;
      const foot = footer.getBoundingClientRect();
      root.style.setProperty("--closing-h", `${Math.ceil(foot.bottom - top)}px`);
      root.style.setProperty("--closing-offset", `${foot.top - top}px`);
    };
    size();
    root.dataset.closing = "";
    const observer = new ResizeObserver(size);
    observer.observe(section, { box: "border-box" });
    observer.observe(footer, { box: "border-box" });
    return () => {
      observer.disconnect();
      delete root.dataset.closing;
      ["--closing-image", "--closing-h", "--closing-offset"].forEach((name) =>
        root.style.removeProperty(name),
      );
    };
  }, []);

  // The Final Ritual's interactive water, over the green
  // (src/lib/waterRipple.ts): pointer movement draws ripples, a click or
  // tap drops a larger one. Off entirely for reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = waterRef.current;
    if (!section || !canvas || window.matchMedia(REDUCED_MOTION).matches) return;
    const water = createWaterRipple(section, canvas, { hint: true });
    return () => water.destroy();
  }, []);

  // Entrance, once.
  useTrialReveal(sectionRef);

  return (
    <section
      className="trials trials-host"
      id="orchard-trials"
      ref={sectionRef}
      aria-labelledby={`${id}-heading`}
      // Light header controls over the green.
      data-header-tone="light"
    >
      <canvas className="trials-water" ref={waterRef} aria-hidden="true" />
      <div className="trials-inner">
        <header className="trials-head">
          <h2 className="trials-heading" id={`${id}-heading`}>
            {ORCHARD_TRIALS.heading}
          </h2>
          <p className="trials-intro">{ORCHARD_TRIALS.intro}</p>
        </header>

        <TrialCollection items={orchardTrials} sizes={PHOTO_SIZES}>
          {(trial) => (
            <>
              <p className="trials-duration">{trial.duration}</p>
              <h3 className="trials-name">
                {trial.nameLines[0]}
                <br />
                {trial.nameLines[1]}
              </h3>
              <p className="trials-description">{trial.description}</p>
              <p className="trials-price">
                <strong>{trial.trialPrice}</strong>
                <span>{trial.usualPrice}</span>
              </p>
              <div className="trials-action">
                <a
                  className="arrange-button arrange-button--outline trials-choose"
                  href={trial.cta.href}
                >
                  {trial.cta.label}
                  <Arrow />
                </a>
              </div>
            </>
          )}
        </TrialCollection>

        <div className="trials-closing">
          {/* The first note as the pane's heading, the rest beneath it,
              then the action at the foot. */}
          <Motif name="leaves" className="trials-motif" />
          <div className="trials-notes">
            {ORCHARD_TRIALS.notes.map((note, index) =>
              index === 0 ? (
                <h3 key={note} className="trials-note-title">
                  {note}
                </h3>
              ) : (
                <p key={note}>{note}</p>
              ),
            )}
          </div>
          <a className="session-request trials-cta" href={ORCHARD_TRIALS.cta.href}>
            {ORCHARD_TRIALS.cta.label} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
