/* ---------------------------------------------------------------------------
 * /first-visit/ 02.05 Your Ritual Awaits V1.0 ("The Moment of Choice").
 *
 * Centred on the page's warm ivory: the eyebrow, "Already know your
 * choice?", P002's line, then one continuous frosted-glass selection dock
 * holding the three Orchard trials (the KOMO treatment icon, the compact
 * name, "45 min · S$58"), and "Choose my Orchard trial".
 *
 * The dock is one radio group, the page's one trial choice (FirstVisit.tsx:
 * choosing here chooses in 02.02 and 02.03, and the other way round).
 * Nothing is chosen for a new visitor. Once a trial is chosen, a single
 * sage highlight sits behind it and a fine line across the dock rises
 * into a shallow curve above it, a dot at its crest; choosing another
 * glides the highlight and the curve there together (one value, --fvr-pos,
 * in ritual-awaits.css). The first choice, or one restored from elsewhere
 * on the page, appears in place rather than gliding from another option.
 * Phones: the dock stands upright, the highlight moves down it, and each
 * row has a small ring on the right that holds the dot.
 *
 * The CTA is the site's primary button (Water Ritual). With nothing chosen
 * it is inactive (aria-disabled, no water) and says why; pressed anyway,
 * it takes keyboard focus to the first trial. With a trial chosen it
 * carries that trial (full name, Orchard, its category) into the existing
 * visit request on /contact/. No voucher is issued here: the voucher on
 * this page is a preview (see FirstVisit.tsx).
 *
 * Entrance, once, as the section comes into view (useTrialReveal): the
 * light, the heading, the paragraph, the glass, the three options and the
 * CTA in turn. Reduced motion: no entrance, no glide.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useRef, type CSSProperties } from "react";
import { Arrow } from "@/components/Arrow";
import { TreatmentIcon } from "@/components/TreatmentIcon";
import { useTrialReveal } from "@/components/TrialCollection";
import { firstVisitPage as page, trials } from "@/content/firstVisitPage";
import { mediaUrl } from "@/lib/media";
import "@/styles/ritual-awaits.css";

/** The site's maidenhair ground (as 02.01's corner sprig): here its lower
    corners, faint at the section's outer edges. */
const FERN = "/images/backgrounds/leaf-ground-09.png";

/** "S$58 first visit" → "S$58". */
const amount = (price: string) => price.split(" ")[0];

export function RitualAwaits({
  value,
  onChange,
}: {
  /** The page's chosen trial id, or null. */
  value: string | null;
  onChange: (id: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  const name = useId();
  const hintId = useId();
  const firstRef = useRef<HTMLInputElement>(null);
  const { ready } = page;
  const index = trials.findIndex((trial) => trial.id === value);
  const trial = index >= 0 ? trials[index] : null;

  // The highlight glides only from one chosen trial to another: the
  // first choice (or one made elsewhere before this was seen) is placed.
  const shown = useRef(value);
  const glide = shown.current !== null && value !== null;
  useEffect(() => {
    shown.current = value;
  }, [value]);

  const go = () => {
    if (!trial) {
      firstRef.current?.focus();
      return;
    }
    window.location.assign(trial.request);
  };

  return (
    <section ref={sectionRef} className="fvr" aria-labelledby="fvr-heading">
      {/* The light and the fern corners: decoration only. */}
      <div className="fvr-light" aria-hidden="true" />
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          className={`fvr-fern fvr-fern--${side}`}
          aria-hidden="true"
          style={{ backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` }}
        />
      ))}

      <div className="fvp-section fvr-inner">
        <p className="hero-eyebrow fvr-eyebrow">{ready.eyebrow}</p>
        <h2 className="fvp-title fvr-title" id="fvr-heading">
          {ready.heading}
        </h2>
        <p className="fvp-lead fvr-lead">{ready.body}</p>

        <fieldset
          className="fvr-dock"
          data-chosen={trial ? "" : undefined}
          data-glide={glide ? "" : undefined}
          style={{ "--fvr-at": Math.max(index, 0) } as CSSProperties}
        >
          <legend className="visually-hidden">{page.pick.legend}</legend>
          <span className="fvr-glass" aria-hidden="true" />
          <div className="fvr-options">
            {/* The highlight, and the line with its curve and dot: one
                each, moved, never redrawn. */}
            <span className="fvr-slide" aria-hidden="true" />
            <span className="fvr-line" aria-hidden="true" />
            <span className="fvr-crest" aria-hidden="true">
              <svg viewBox="0 0 120 16" focusable="false">
                <path d="M0 15 C 30 15, 36 4, 60 4 S 90 15, 120 15" />
              </svg>
              <span className="fvr-dot" />
            </span>
            {trials.map((item, i) => (
              <label key={item.id} className="fvr-option" style={{ "--i": i } as CSSProperties}>
                <input
                  ref={i === 0 ? firstRef : undefined}
                  className="fvr-input"
                  type="radio"
                  name={name}
                  value={item.id}
                  // What assistive technology hears: the full name, time
                  // and price (the compact words beside it are hidden).
                  aria-label={`${item.name}, ${item.duration}, ${item.price}`}
                  checked={value === item.id}
                  onChange={() => onChange(item.id)}
                />
                <span className="fvr-icon" aria-hidden="true">
                  <TreatmentIcon id={item.category} />
                </span>
                <span className="fvr-words" aria-hidden="true">
                  <span className="fvr-name">{item.short}</span>
                  <span className="fvr-meta">
                    {item.minutes} · {amount(item.price)}
                  </span>
                </span>
                {/* Phones: the ring that holds the dot. */}
                <span className="fvr-ring" aria-hidden="true" />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="fvr-action">
          <button
            type="button"
            className="session-request fvr-cta"
            aria-disabled={trial ? undefined : true}
            aria-describedby={trial ? undefined : hintId}
            onClick={go}
          >
            {ready.action} <Arrow />
          </button>
          <p className="fvr-hint" id={hintId} aria-live="polite">
            {trial ? "" : page.pick.missing}
          </p>
        </div>
      </div>
    </section>
  );
}
