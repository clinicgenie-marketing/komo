/* ---------------------------------------------------------------------------
 * /first-visit/ — Your First Visit (P002, Phase 1).
 *
 * Compare the three Orchard trials, see the voucher for the one chosen and
 * carry it into a visit request:
 *   02.01 The First Invitation: the hero (src/sections/first-visit/
 *         FirstInvitation.tsx); its action leads to 02.02.
 *   02.02 The Ritual Selector V2.0: the homepage's trial collection
 *         (src/components/TrialCollection.tsx: circular photographs, one
 *         fine line with a dot for each) on the page's warm cream, with
 *         P002's own words. Each trial's "Choose …" selects it and shows
 *         its voucher (02.03).
 *   02.03 The Voucher Ritual V1.0 (src/sections/first-visit/
 *         VoucherRitual.tsx): how the voucher works, an illustrative
 *         paper voucher and "Find my voucher", which shows the voucher for
 *         the trial chosen or, with none chosen, leads back to 02.02.
 *   02.04 Considered Care V2.1 (src/sections/first-visit/
 *         ConsideredCare.tsx): four questions as an editorial accordion.
 *   02.05 Your Ritual Awaits V1.0 (src/sections/first-visit/
 *         RitualAwaits.tsx): the same choice in one frosted-glass dock,
 *         carried into the visit request on /contact/ (src/pages/
 *         Contact.tsx).
 *   02.06 The Final Ritual and the footer, as on every page.
 * One choice runs through the page: picking a trial anywhere picks it
 * everywhere.
 *
 * THE VOUCHER IS A PREVIEW. There is no voucher system yet: the card shows
 * the chosen trial's price, time and outlet, says plainly that no reference
 * is issued, and leads to the visit request. Nothing is stored or sent.
 *
 * Copy: src/content/firstVisitPage.ts (P002, word for word). Links to pages
 * that are not built yet render as plain text (src/content/routes.ts).
 * Styles: src/styles/first-visit-page.css.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef, useState, type Ref } from "react";
import { Check } from "lucide-react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import {
  SELECTOR_ID,
  firstVisitPage as page,
  trials,
  type FirstVisitTrial,
} from "@/content/firstVisitPage";
import { linkProps } from "@/content/routes";
import { FinalRitual } from "@/sections/FinalRitual";
import { ConsideredCare } from "@/sections/first-visit/ConsideredCare";
import { FirstInvitation } from "@/sections/first-visit/FirstInvitation";
import { RitualAwaits } from "@/sections/first-visit/RitualAwaits";
import { VoucherRitual } from "@/sections/first-visit/VoucherRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** Drawn width of a trial's photograph: a circle, three across, one once
    stacked (first-visit-page.css, .fvp-selector). */
const TRIAL_PHOTO_SIZES = "(max-width: 860px) 280px, (max-width: 1280px) 28vw, 340px";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const byId = (id: string | null) => trials.find((trial) => trial.id === id) ?? null;

/** A trial's description, P002's paragraph word for word, with the
    session's full name (which it always contains) set a little stronger. */
function TrialBody({ trial }: { trial: FirstVisitTrial }) {
  const at = trial.body.indexOf(trial.name);
  if (at < 0) return <p className="trials-description">{trial.body}</p>;
  return (
    <p className="trials-description">
      {trial.body.slice(0, at)}
      <strong>{trial.name}</strong>
      {trial.body.slice(at + trial.name.length)}
    </p>
  );
}

/** The voucher for the chosen trial (a preview: no reference is issued). */
function Voucher({
  trial,
  headingRef,
}: {
  trial: FirstVisitTrial;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  const card = page.voucher.card;
  return (
    <article className="fvp-voucher-card" aria-labelledby="fvp-voucher-name">
      <Motif name="sprig" className="fvp-voucher-motif" />
      <p className="fvp-preview-tag">{card.tag}</p>
      <p className="fvp-voucher-eyebrow">{card.eyebrow}</p>
      <h3 className="fvp-voucher-name" id="fvp-voucher-name" ref={headingRef} tabIndex={-1}>
        {trial.name}
      </h3>
      {/* "S$58 first visit": the amount large, the words beside it. */}
      <p className="fvp-voucher-price">
        <span className="fvp-voucher-amount">{trial.price.split(" ")[0]}</span>{" "}
        {trial.price.split(" ").slice(1).join(" ")}
      </p>
      <p className="fvp-voucher-usual">
        {trial.usual} · {trial.duration}
      </p>
      <p className="fvp-voucher-at">{card.at}</p>
      {/* The stub: the reference, once a real voucher issues one. */}
      <dl className="fvp-voucher-stub">
        <dt>{card.referenceLabel}</dt>
        <dd>{card.reference}</dd>
      </dl>
      <p className="fvp-voucher-note">{card.note}</p>
      <a className="session-request" {...linkProps(trial.request)}>
        {card.request} <Arrow />
      </a>
    </article>
  );
}

export function FirstVisitPage() {
  // The one trial choice on the page, and whether its voucher is showing.
  const [chosen, setChosen] = useState<string | null>(null);
  const [voucherShown, setVoucherShown] = useState(false);
  // "Find my voucher" was pressed with nothing chosen: its message shows.
  const [missing, setMissing] = useState(false);
  const voucherHeadingRef = useRef<HTMLHeadingElement>(null);
  // 02.02's entrance, once, as it comes into view.
  const selectorRef = useRef<HTMLElement>(null);
  useTrialReveal(selectorRef);
  const focusVoucher = useRef(false);
  const trial = byId(chosen);

  const choose = (id: string) => {
    setChosen(id);
    setMissing(false);
  };

  // Once the voucher is on the page, bring keyboard focus to it; from
  // 02.02's "Choose …", also bring the card itself into view (on phones it
  // sits below the choice, so the section's top is not enough).
  const scrollToVoucher = useRef(false);
  useEffect(() => {
    if (!voucherShown || !focusVoucher.current) return;
    focusVoucher.current = false;
    const heading = voucherHeadingRef.current;
    heading?.focus({ preventScroll: true });
    if (!scrollToVoucher.current) return;
    scrollToVoucher.current = false;
    const smooth = !window.matchMedia(REDUCED_MOTION).matches;
    heading
      ?.closest(".fvp-voucher-card")
      ?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
  }, [voucherShown, chosen]);

  /** 02.02: choose a trial, show its voucher and go to it. */
  const chooseFromSelector = (id: string) => {
    choose(id);
    setVoucherShown(true);
    focusVoucher.current = true;
    scrollToVoucher.current = true;
  };

  /** 02.03: "Find my voucher". With a trial chosen: its voucher (shown,
      brought into view and given keyboard focus). With none: back to
      02.02 to choose one, clear of the header (the page's scroll-padding),
      keyboard focus on the first choice. */
  const findVoucher = () => {
    if (!trial) {
      setMissing(true);
      const smooth = !window.matchMedia(REDUCED_MOTION).matches;
      const selector = document.getElementById(SELECTOR_ID);
      selector?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
      selector?.querySelector<HTMLElement>(".fvp-trial-choose")?.focus({ preventScroll: true });
      return;
    }
    setVoucherShown(true);
    focusVoucher.current = true;
    scrollToVoucher.current = true;
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="fvp">
        {/* 02.01 The First Invitation */}
        <FirstInvitation />

        {/* 02.02 The Ritual Selector: P002's line "45 minutes · S$58 first
            visit · Usual S$198" is set as the duration above each heading
            and the two prices beneath its description. */}
        <section
          className="fvp-section fvp-selector trials-host"
          id={SELECTOR_ID}
          ref={selectorRef}
          aria-labelledby="fvp-selector-heading"
        >
          <h2 className="fvp-title" id="fvp-selector-heading">
            {page.selector.heading}
          </h2>
          <TrialCollection items={trials} sizes={TRIAL_PHOTO_SIZES} chosen={chosen}>
            {(item) => {
              const on = item.id === chosen;
              return (
                <>
                  <p className="trials-duration">{item.duration}</p>
                  <h3 className="trials-name">{item.heading}</h3>
                  <TrialBody trial={item} />
                  <p className="trials-price">
                    <strong>{item.price}</strong>
                    <span>{item.usual}</span>
                  </p>
                  <div className="trials-action">
                    <button
                      type="button"
                      className="arrange-button fvp-trial-choose"
                      aria-pressed={on}
                      onClick={() => chooseFromSelector(item.id)}
                    >
                      {on ? <Check className="fvp-trial-tick" aria-hidden="true" /> : null}
                      {item.choose}
                    </button>
                  </div>
                </>
              );
            }}
          </TrialCollection>
        </section>

        {/* 02.03 The Voucher Ritual */}
        <VoucherRitual
          voucher={
            voucherShown && trial ? (
              <Voucher key={trial.id} trial={trial} headingRef={voucherHeadingRef} />
            ) : null
          }
          onFind={findVoucher}
          missing={missing ? page.pick.missing : ""}
        />

        {/* 02.04 Considered Care */}
        <ConsideredCare />

        {/* 02.05 Your Ritual Awaits: the same choice, carried into the
            visit request. */}
        <RitualAwaits value={chosen} onChange={choose} />

        {/* 02.06 The Final Ritual: the homepage's closing invitation; with
            the footer beneath it, one continuous botanical ground. */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
