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
 * prices and its own action.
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
import { TrialTime } from "@/components/TrialTime";
import { TrialName } from "@/components/TrialName";
import { useEffect, useId, useRef } from "react";
import { Arrow } from "@/components/Arrow";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import { ORCHARD_TRIALS, orchardTrials } from "@/content/orchardTrials";
import { linkProps } from "@/content/routes";
import { mediaUrl, responsive } from "@/lib/media";
import { images } from "@/content/images";
import { createWaterRipple } from "@/lib/waterRipple";
import "@/styles/orchard-trials.css";
import { ui } from "@/content/ui";
import { SHOW_USUAL_PRICES } from "@/content/orchardTrials";
import { PHASE1_HOME, home } from "@/content/home";
import { Stars } from "@/components/ui/glass-testimonial-swiper";

/** The one frosted botanical ground shared with the footer
    (public/images/home), served from its optimised copy. */
const GROUND = "/images/home/treatment-bg-3.png";

/** Drawn width of a photograph. */
const PHOTO_SIZES = "(max-width: 719px) 92vw, (max-width: 1280px) 31vw, 380px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * `closing` (the default): the page's close, its ground running on into
 * the footer. False: a section within the page (the homepage, above The
 * KOMO experience, the owner, 17 December 2026): the same green ground,
 * sized to itself, with straight edges (no ivory curve).
 */
/** The homepage's words for the cards (Phase 1 field guide, "Choose your
    first visit"); the Chinese site keeps the records' own. */
const guide = PHASE1_HOME ? home.firstVisits : null;

export function OrchardTrials({
  closing = true,
  anchor = "orchard-trials",
  proof = true,
  terms = true,
}: {
  /** The "First visit terms" note under the cards (not on First Visit:
      head office, point 30). */
  terms?: boolean;
  /** The Orchard listing above the heading (the homepage only: another
      page has its own outlet's details). */
  proof?: boolean;
  closing?: boolean;
  /** The section's id (another page's own anchor for it). */
  anchor?: string;
}) {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const waterRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // One background for this section and the footer beneath it, drawn once
  // across both (as The Final Ritual did): each paints its own part of the
  // same picture and the same top-to-bottom shade (CSS, .trials and
  // html[data-closing] .site-footer). Here the pair is measured so the two
  // parts meet exactly. Set on <html>, on this page only.
  useEffect(() => {
    const section = sectionRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!closing || !section || !footer) return;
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
  }, [closing]);

  // The Final Ritual's interactive water, over the green
  // (src/lib/waterRipple.ts): pointer movement draws ripples, a click or
  // tap drops a larger one. Off entirely for reduced motion.
  // Held under the hero's steam (the homepage, straight after the hero's
  // scroll sequence; index.css), the water and the green are the held
  // stage's, so the ripples are drawn over the stage itself.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = waterRef.current;
    if (!section || !canvas || window.matchMedia(REDUCED_MOTION).matches) return;
    const stage = stageRef.current;
    const surface = stage && heldStage(stage) ? stage : section;
    const water = createWaterRipple(surface, canvas, { hint: true });
    return () => water.destroy();
  }, []);

  // The stage's height, so a stage taller than the screen is held by its
  // top edge rather than its foot (orchard-trials.css).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      stage.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Entrance, once (held under the steam: once the steam has given way to
  // the green).
  useTrialReveal(sectionRef, { held: stageRef });

  return (
    <section
      className={closing ? "trials trials-host" : "trials trials-host trials--inline"}
      id={anchor}
      ref={sectionRef}
      style={
        closing
          ? undefined
          : ({ "--closing-image": `url("${mediaUrl(GROUND, 1672, 1)}")` } as React.CSSProperties)
      }
      aria-labelledby={`${id}-heading`}
    >
      {/* After the hero's sequence (the homepage): scroll room over the
          hero's last stretch, while the stage below is held on screen
          beneath the steam, then revealed through it (Hero.tsx, index.css).
          Elsewhere neither has any effect (display: none / contents). */}
      <div className="trials-overlap" aria-hidden="true" />
      <div className="trials-stage" ref={stageRef} data-hero-stage>
      {/* The curve dipping into the top of the green: the ivory above hangs
          down into it as a shallow dome, as the footer's does (the owner,
          28 December 2026: "i want the curve dipping"). */}
      {closing ? null : <span className="trials-dip" aria-hidden="true" />}
      <canvas className="trials-water" ref={waterRef} aria-hidden="true" />
      <div className="trials-inner">
        {/* Before the heading (Phase 1 field guide): the Orchard listing
            near the offers, and the short link to KOMO around the world. */}
        {guide && proof ? (
          <ul className="trials-proof">
            {home.proof.map((item, index) => (
              <li key={item.heading} className={index === 0 ? "trials-proof-outlet" : undefined}>
                {/* The Orchard listing, boxed: the storefront in a circle on
                    the left, then its name, address and rating (the owner,
                    21 December 2026). */}
                {index === 0 ? (
                  <img
                    className="trials-proof-photo"
                    {...responsive(images.outlets.orchard.src, "120px")}
                    alt={images.outlets.orchard.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
                <div className="trials-proof-words">
                  {/* Labels, not headings: the section's heading follows. */}
                  <p className="trials-proof-heading">{item.heading}</p>
                  {item.text ? (
                    <p className="trials-proof-text">
                      {/* A unit number (#03-03A) never breaks at its hyphen. */}
                      {item.text.split(/(#\d+-\w+)/).map((part, index) =>
                        index % 2 ? (
                          <span key={index}>
                            {/* Phones: the unit starts the second line. */}
                            <br className="trials-proof-break" />
                            <span className="whitespace-nowrap">{part}</span>
                          </span>
                        ) : (
                          part
                        ),
                      )}
                    </p>
                  ) : null}
                  <a
                    className="trials-proof-link"
                    {...(item.link.external
                      ? { href: item.link.href, target: "_blank", rel: "noopener noreferrer" }
                      : linkProps(item.link.href))}
                  >
                    {"rating" in item && item.rating ? (
                      <>
                        <Stars rating={item.rating.score} className="trials-proof-stars" />
                        <span>({item.rating.count})</span>
                        <span className="sr-only">: {item.link.label}</span>
                      </>
                    ) : (
                      <>
                        <span>{item.link.label}</span> <Arrow />
                      </>
                    )}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        <header className="trials-head">
          <h2 className="trials-heading" id={`${id}-heading`}>
            {guide ? guide.heading : ORCHARD_TRIALS.heading}
          </h2>
          <p className="trials-intro">
            {guide ? (
              guide.intro
            ) : (
              <>
                {ORCHARD_TRIALS.intro[0]}
                <br />
                {ORCHARD_TRIALS.intro[1]}
              </>
            )}
          </p>
        </header>

        <TrialCollection items={orchardTrials} sizes={PHOTO_SIZES}>
          {(trial) => {
            const words = guide?.cards[trial.id];
            const nameLines = words?.nameLines ?? trial.nameLines;
            return (
              <>
                <h3 className="trials-name">
                  <TrialName lines={nameLines} />
                </h3>
                <TrialTime duration={trial.duration} />
                <p className="trials-description">{words?.description ?? trial.description}</p>
                {/* The offer: the trial price large, "first visit" beside
                  it; the usual price and the length beneath. */}
                <div className="trials-price trials-offer">
                  <p className="trials-offer-main">
                    <strong>{trial.trialPrice.split(" ")[0]}</strong>
                    <span>{ui.firstVisitPrice}</span>
                  </p>
                  <p className="trials-offer-usual">
                    {SHOW_USUAL_PRICES && `${trial.usualPrice} · `}
                    {trial.duration.replace(/\bmin$/, "minutes")}
                  </p>
                </div>
                <div className="trials-action">
                  {/* To the treatment's own page. */}
                  <a
                    className="arrange-button arrange-button--outline trials-choose"
                    {...linkProps(trial.page)}
                  >
                    {words?.action ?? trial.cta.label}
                    <Arrow />
                  </a>
                </div>
              </>
            );
          }}
        </TrialCollection>

        {/* Under the cards (Phase 1 field guide). */}
        {guide && terms ? (
          <div className="trials-terms">
            <h3 className="trials-proof-heading">{guide.terms.heading}</h3>
            <p className="trials-proof-text">
              {/* Its own element, so Chinese words stay whole (zhTypeset.ts). */}
              <span>{guide.terms.text}</span>{" "}
              <a className="trials-proof-link" {...linkProps(guide.terms.link.href)}>
                <span>{guide.terms.link.label}</span> <Arrow />
              </a>
            </p>
          </div>
        ) : null}
      </div>
      </div>
    </section>
  );
}

/** The stage held on screen beneath the hero's steam (index.css). */
const heldStage = (stage: HTMLElement) => getComputedStyle(stage).position === "sticky";
