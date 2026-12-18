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
 *   02.05 Your Ritual Awaits: the closing invitation in the Final
 *         Ritual's own layout ("Request a visit", and a link back to
 *         02.02).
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
import { Fragment, useEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { Check } from "lucide-react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { Stars } from "@/components/ui/glass-testimonial-swiper";
import { Motif } from "@/components/Motif";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import {
  SELECTOR_ID,
  firstVisitGuide,
  firstVisitPage as page,
  selectorTrials,
  trials,
  type FirstVisitTrial,
  type GuideLink,
} from "@/content/firstVisitPage";
import { linkProps } from "@/content/routes";
import { mediaUrl, responsive } from "@/lib/media";
import { outletById } from "@/content/outlets";
import { CareJourney } from "@/sections/CareJourney";
import { FinalRitual } from "@/sections/FinalRitual";
import { ConsideredCare, GUIDE_ICONS } from "@/sections/first-visit/ConsideredCare";
import { FirstInvitation } from "@/sections/first-visit/FirstInvitation";
import { VoucherRitual } from "@/sections/first-visit/VoucherRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { SHOW_USUAL_PRICES } from "@/content/orchardTrials";

/** Drawn width of an outlet's photograph in "Find KOMO in Singapore". */
const PLACE_SIZES = "(max-width: 860px) 46vw, 460px";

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

/** The maidenhair ground the ticket's botanical detail is cut from (the
    lens section's: fronds down its right edge). */
const TICKET_FERN = "/images/backgrounds/leaf-ground-07.png";

/**
 * The Ritual Ticket V1.0: the voucher for the chosen trial (a preview: no
 * reference is issued), drawn as a printed ticket (first-visit-page.css,
 * "The Ritual Ticket").
 *
 *   back   a sage ticket turned behind it, the same silhouette
 *   main   brand and status, eyebrow, the treatment, the first visit price,
 *          the usual price and length; maidenhair down its right edge
 *   stub   under the perforation: the outlet and address, the reference
 *   then, beneath the ticket and not printed on it, the request
 *
 * The ticket is two pieces of paper meeting at the perforation; each is
 * masked with a quarter circle at its two seam corners, so the notches are
 * real cut-outs, wherever the perforation falls.
 */
function Voucher({
  trial,
  headingRef,
}: {
  trial: FirstVisitTrial;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  const card = page.voucher.card;
  // "LANDMARK Orchard, 501 Orchard Road, …": the outlet, then its address.
  const comma = card.at.indexOf(", ");
  const outlet = comma < 0 ? card.at : card.at.slice(0, comma);
  const address = comma < 0 ? "" : card.at.slice(comma + 2);
  return (
    <div className="fvp-voucher">
      <div className="fvp-ticket">
        <div className="fvp-voucher-back" aria-hidden="true">
          <span className="fvp-ticket-main" />
          <span className="fvp-ticket-stub" />
        </div>
        <article className="fvp-voucher-card" aria-labelledby="fvp-voucher-name">
          <div className="fvp-ticket-main">
            <span
              className="fvp-ticket-fern"
              aria-hidden="true"
              style={{ backgroundImage: `url("${mediaUrl(TICKET_FERN, 1672, 1)}")` }}
            />
            <div className="fvp-ticket-top">
              <span className="wordmark fvp-voucher-mark" aria-hidden="true" />
              <p className="fvp-preview-tag">{card.tag}</p>
            </div>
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
              {SHOW_USUAL_PRICES && `${trial.usual} · `}{trial.duration}
            </p>
          </div>
          {/* The stub: the outlet. */}
          <div className="fvp-ticket-stub">
            <p className="fvp-voucher-at">
              <strong>{outlet}</strong>
              {/* Each part of the address keeps to one line ("#03-03A"
                  never breaks); lines turn at the commas. */}
              {address ? (
                <span>
                  {address.split(", ").map((part, index, parts) => (
                    <Fragment key={part}>
                      <span className="fvp-voucher-at-part">
                        {part}
                        {index < parts.length - 1 ? "," : ""}
                      </span>{" "}
                    </Fragment>
                  ))}
                </span>
              ) : null}
            </p>
            {/* The outlets by name; the dots between them are drawn in CSS. */}
            <ul className="fvp-voucher-outlets">
              {card.outlets.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
      {/* The next step, on the page: not printed on the ticket. */}
      <a className="session-request fvp-voucher-request" {...linkProps(trial.request)}>
        {card.request} <Arrow />
      </a>
    </div>
  );
}

/**
 * Arriving from another page at a section ("/first-visit/#trials", every
 * voucher and compare link): the sections above take their full height
 * only once built, so the browser's own jump lands at the top. Go there
 * again once the page has settled (as the homepage, App.tsx).
 */
function useHashLanding() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const timers = [window.setTimeout(go, 400), window.setTimeout(go, 1200)];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);
}

/** The Chinese page: P002, as it was (its words are translated). */
function P002FirstVisit() {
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

  useHashLanding();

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

        {/* The homepage's "The KOMO experience" (src/sections/CareJourney.tsx),
            the six steps of a first visit, as it is there. */}
        <CareJourney />

        {/* 02.02 The Ritual Selector, set as the homepage's Orchard trials
            (src/sections/OrchardTrials.tsx): P002's line "45 minutes · S$58
            first visit · Usual S$198" becomes the trial price large with
            "first visit" beside it, then the usual price and the length
            beneath. */}
        <section
          className="fvp-section fvp-selector trials-host"
          id={SELECTOR_ID}
          ref={selectorRef}
          aria-labelledby="fvp-selector-heading"
        >
          <h2 className="fvp-title" id="fvp-selector-heading">
            {page.selector.heading}
          </h2>
          <TrialCollection items={selectorTrials} sizes={TRIAL_PHOTO_SIZES} chosen={chosen}>
            {(item) => {
              const on = item.id === chosen;
              return (
                <>
                  <h3 className="trials-name">
                    {item.headingLines[0]}
                    <br />
                    {item.headingLines[1]}
                  </h3>
                  <TrialBody trial={item} />
                  <div className="trials-price trials-offer">
                    <p className="trials-offer-main">
                      <strong>{item.price.split(" ")[0]}</strong>
                      <span>{item.price.split(" ").slice(1).join(" ")}</span>
                    </p>
                    <p className="trials-offer-usual">
                      {SHOW_USUAL_PRICES && `${item.usual} · `}{item.duration}
                    </p>
                  </div>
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

        {/* 02.05 Your Ritual Awaits in 02.06 The Final Ritual: the page's
            closing invitation in the Final Ritual's own layout, as on every
            page; with the footer beneath it, one continuous botanical
            ground. */}
        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}

type Guide = NonNullable<typeof firstVisitGuide>;

/** A guide link: an outside page opens in a new tab; a page of this site
    goes through the site's link helper (inert until its page is live). */
const guideLink = (link: GuideLink) =>
  link.external ? { href: link.href, target: "_blank", rel: "noreferrer" } : linkProps(link.href);

/**
 * The English page: the Phase 1 field guide's W03, in its phone order.
 *   1  The opening (02.01's composition): the H1, the lead with its key
 *      fact, "Choose a treatment".
 *   2  Choose a treatment: the three first visit cards (02.02's trial
 *      collection), each to its treatment's own page; the first visit terms
 *      beneath them.
 *   3  Four short questions in 02.04's accordion, in the guide's order.
 *   4  The six steps of a first visit (the homepage's CareJourney): not in
 *      the guide, kept beside the appointment questions it illustrates.
 *   5  Find KOMO, what guests say about Orchard, how to book.
 *   6  Ready to visit KOMO? and Still deciding? in the Final Ritual's place.
 * The voucher preview (02.03) is P002's and stays on the Chinese page only.
 */
function GuideFirstVisit({ guide }: { guide: Guide }) {
  const cardsRef = useRef<HTMLElement>(null);
  useTrialReveal(cardsRef);
  useHashLanding();
  // Each card's photograph is its trial's (src/content/orchardTrials.ts).
  const cards = guide.cards.items.map((card) => {
    const source = trials.find((item) => item.id === card.id)!;
    return { ...card, image: source.image, focus: source.focus };
  });
  const { closing } = guide;

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="fvp">
        <FirstInvitation copy={guide} />

        <section
          className="fvp-section fvp-selector trials-host"
          id={SELECTOR_ID}
          ref={cardsRef}
          aria-labelledby="fvp-selector-heading"
        >
          <h2 className="fvp-title" id="fvp-selector-heading">
            {guide.cards.heading}
          </h2>
          <TrialCollection items={cards} sizes={TRIAL_PHOTO_SIZES}>
            {(card) => (
              <>
                <h3 className="trials-name">{card.name}</h3>
                {/* The guest's words first, a little stronger. */}
                <p className="trials-description">
                  <strong>{card.need}</strong> {card.body}
                </p>
                {/* "First visit S$58 for 50 minutes.": the price large, as
                    on the homepage's trials; read in order. */}
                <div className="trials-price trials-offer">
                  <p className="trials-offer-main">
                    <span>{card.price[0]}</span> <strong>{card.price[1]}</strong>
                  </p>
                  <p className="trials-offer-usual">{card.price[2]}</p>
                </div>
                <div className="trials-action">
                  <a className="arrange-button fvp-trial-choose" {...guideLink(card.link)}>
                    {card.link.label} <Arrow />
                  </a>
                </div>
              </>
            )}
          </TrialCollection>

          {/* Beside the prices: who qualifies and what the price covers. */}
          <div className="fvp-terms">
            <h3>{guide.terms.heading}</h3>
            <p>
              {guide.terms.body}{" "}
              <a className="fvp-inline-link" {...guideLink(guide.terms.link)}>
                {guide.terms.link.label}
              </a>
            </p>
          </div>
        </section>

        <ConsideredCare copy={guide.questions} icons={GUIDE_ICONS} />

        <CareJourney />

        {/* Find KOMO, what guests say, how to book: three parts one under
            another (the owner, 18 December 2026). */}
        <div className="fvp-section fvp-notes">
          {guide.notes.map((note) => {
            const link = note.link ? (
              <a className="session-detail-link" {...guideLink(note.link)}>
                {note.link.label} <Arrow />
              </a>
            ) : null;
            if (note.places) {
              return (
                <section key={note.heading} className="fvp-note fvp-note--find">
                  <h2 className="fvp-title">{note.heading}</h2>
                  <ul className="fvp-places">
                    {note.places.map((place) => {
                      const outlet = outletById(place.outlet);
                      const photo = outlet.more?.[0] ?? outlet.photo;
                      return (
                        <li key={place.outlet}>
                          {photo ? (
                            <img
                              className="fvp-place-photo"
                              {...responsive(photo.src, PLACE_SIZES)}
                              alt={photo.alt}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : null}
                          <p className="fvp-place-name">{outlet.name}</p>
                          <p className="fvp-place-address">{place.address}</p>
                        </li>
                      );
                    })}
                  </ul>
                  {link}
                </section>
              );
            }
            if (note.rating && note.link) {
              return (
                <section key={note.heading} className="fvp-note fvp-note--guests">
                  <h2 className="fvp-title">{note.heading}</h2>
                  <a className="fvp-rating" {...guideLink(note.link)}>
                    <Stars rating={note.rating.score} className="fvp-rating-stars" />
                    <span className="fvp-rating-count">({note.rating.count})</span>
                    <span className="sr-only">: {note.link.label}</span>
                  </a>
                </section>
              );
            }
            return (
              <section key={note.heading} className="fvp-note fvp-note--book">
                {note.placeholder ? (
                  <PhotoPlaceholder className="fvp-book-photo" label={note.placeholder} ratio="4 / 3" />
                ) : null}
                <div className="fvp-book-words">
                  <h2 className="fvp-title">{note.heading}</h2>
                  {note.body.map((line) => (
                    <p key={line} className="fvp-lead">
                      {line}
                    </p>
                  ))}
                  {note.action ? (
                    <a className="session-request fvp-book-action" {...guideLink(note.action)}>
                      {note.action.label} <Arrow />
                    </a>
                  ) : null}
                  {link}
                </div>
              </section>
            );
          })}
        </div>

        {/* The close, in the Final Ritual's own markup and motion (as its
            invitation draws it), with "Still deciding?" after the action. */}
        <FinalRitual labelledBy="fvp-closing-heading">
          <h2 className="ritual-heading" id="fvp-closing-heading">
            <span className="ritual-line ritual-step" style={{ "--step": 1 } as CSSProperties}>
              {closing.heading}
            </span>
          </h2>
          <div className="ritual-lead ritual-step" style={{ "--step": 2 } as CSSProperties}>
            <p>{closing.body}</p>
          </div>
          <div className="ritual-action ritual-cta-step">
            <span className="ritual-ripples" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <a className="session-request ritual-cta" {...guideLink(closing.cta)}>
              {closing.cta.label} <Arrow />
            </a>
          </div>
          <p className="ritual-micro ritual-micro-step fvp-still">
            <strong>{closing.still.heading}</strong> {closing.still.body}
          </p>
          {closing.still.link ? (
            <a className="ritual-link ritual-micro-step" {...guideLink(closing.still.link)}>
              <span>{closing.still.link.label}</span> <Arrow />
            </a>
          ) : null}
          <Motif name="branch" className="ritual-branch ritual-micro-step" />
        </FinalRitual>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}

/** The field guide's page in English; P002's on the Chinese site. */
export function FirstVisitPage() {
  return firstVisitGuide ? <GuideFirstVisit guide={firstVisitGuide} /> : <P002FirstVisit />;
}
