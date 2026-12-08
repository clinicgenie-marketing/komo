/* ---------------------------------------------------------------------------
 * /first-visit/ 02.03 — The Voucher Ritual V1.0 ("From Choice to
 * Experience").
 *
 * An asymmetric, frameless composition on the page's warm ivory. Left: the
 * eyebrow, heading, P002's paragraph and "Find my voucher". Right: a
 * layered paper voucher (two sheets, HTML and CSS only) in soft sage light,
 * and beneath it a small organic line with a dot and a label for each of
 * three stages. Phones and upright tablets: heading, voucher, stages,
 * paragraph, action, in that order.
 *
 * THE ARTWORK IS AN ILLUSTRATION. It says so on its face ("Voucher preview,
 * Illustrative only"), carries no price, reference or code, is hidden from
 * assistive technology and does nothing when pressed. On a mouse the front
 * sheet lifts a little from the one behind it and one soft light passes
 * across it (CSS; none of it with reduced motion or on touch).
 *
 * THE VOUCHER ITSELF is the page's existing preview card
 * (src/pages/FirstVisit.tsx, <Voucher>), given here as `voucher`: once a
 * trial is chosen and its voucher asked for, the card takes the artwork's
 * place. This section keeps no state of its own.
 *
 * The three stages are an explanation, not steps completed: a plain ordered
 * list, not a progress indicator and not links.
 *
 * Entrance, once (useTrialReveal, as 02.02): the light, the words, the back
 * sheet, the front sheet settling on it, the line drawn from the left with
 * its dots and labels, then one pass of light over the voucher. CSS
 * animations whose resting state is the finished composition.
 *
 * Copy: src/content/firstVisitPage.ts. Styles: src/styles/voucher-ritual.css
 * (the line's own strokes: trial-collection.css).
 * ------------------------------------------------------------------------- */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { archFor, useTrialReveal } from "@/components/TrialCollection";
import { VOUCHER_ID, firstVisitPage as page } from "@/content/firstVisitPage";
import "@/styles/voucher-ritual.css";

/** The journey's line: 02.02's arch at this composition's scale, drawn in a
    600-wide box (three equal columns: dots at 100, 300 and 500) that the
    CSS stretches to the list's width. */
const ARCH = archFor(600, [100, 300, 500]);

export function VoucherRitual({
  voucher,
  onFind,
  missing,
}: {
  /** The chosen trial's voucher card, once it is showing. */
  voucher: ReactNode;
  /** "Find my voucher". */
  onFind: () => void;
  /** The message when it was pressed with no trial chosen. */
  missing: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  const copy = page.voucher;

  return (
    <section
      className="fvv trials-host"
      id={VOUCHER_ID}
      ref={sectionRef}
      aria-labelledby="fvp-voucher-heading"
      data-voucher={voucher ? "" : undefined}
    >
      {/* Soft sage light behind the voucher. Decoration. */}
      <div className="fvv-light" aria-hidden="true" />
      <div className="fvp-section fvv-inner">
        <div className="fvv-head">
          <p className="hero-eyebrow fvv-eyebrow">{copy.eyebrow}</p>
          <h2 className="fvp-title" id="fvp-voucher-heading">
            {copy.heading}
          </h2>
        </div>

        <div className="fvv-stage">
          <div className="fvv-slot" aria-live="polite">
            {voucher ?? (
              <div className="fvv-art" aria-hidden="true">
                <div className="fvv-paper fvv-paper--back" />
                <div className="fvv-paper fvv-paper--front">
                  <span className="wordmark fvv-mark" />
                  <span className="fvv-art-eyebrow">{copy.art.eyebrow}</span>
                  <span className="fvv-art-title">{copy.art.title}</span>
                  <span className="fvv-art-place">{copy.art.place}</span>
                  <span className="fvv-art-foot">
                    <span>{copy.art.tag}</span>
                    <span>{copy.art.note}</span>
                  </span>
                  <span className="fvv-sweep" />
                </div>
              </div>
            )}
          </div>

          <div className="fvv-journey">
            <div
              className="trials-arch fvv-arch"
              aria-hidden="true"
              style={
                { "--fvv-dot-top": `${(ARCH.parts[0].y / ARCH.height) * 100}%` } as CSSProperties
              }
            >
              <svg
                viewBox={`0 0 ${ARCH.width} ${ARCH.height}`}
                preserveAspectRatio="none"
                focusable="false"
              >
                <path className="trials-arch-line" d={ARCH.path} pathLength={1} />
              </svg>
              {ARCH.parts.map((part, index) => (
                <span
                  key={copy.journey[index]}
                  className="fvv-dot"
                  style={{ "--at": part.at.toFixed(3) } as CSSProperties}
                />
              ))}
            </div>
            <ol className="fvv-steps" aria-label={copy.eyebrow}>
              {copy.journey.map((label, index) => (
                <li
                  key={label}
                  className="fvv-step"
                  style={{ "--at": ARCH.parts[index].at.toFixed(3) } as CSSProperties}
                >
                  <span className="fvv-step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="fvv-copy">
          <p className="fvp-lead">{copy.body}</p>
          <div className="fvp-action">
            <button type="button" className="session-request" onClick={onFind}>
              {copy.action} <Arrow />
            </button>
            <p className="fvp-missing" id="fvp-voucher-missing" role="alert">
              {missing}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
