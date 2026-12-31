/* ---------------------------------------------------------------------------
 * /about/ — About KOMO Wellness (P002), About Page Content V2.0
 * (15 December 2026).
 *
 * Eight sections on the page's warm cream, then the shared closing:
 *
 *   Hero         The Editorial Opening (V1.0, About Us V3.0, 02.01): the
 *                eyebrow (the page's H1), an oversized headline and the
 *                introduction centred on the cream, a KOMO leaf branch
 *                entering at the upper left, and the photograph of the
 *                consultant and a guest beneath, from edge to edge of the
 *                screen under one shallow arch. Phones: the words on the
 *                left axis, then the photograph at 4:3.
 *   Our story    The Organic Narrative (V1.0, About Us V3.0, 02.02): an
 *                open outlet in a tall arch on the left, a treatment
 *                detail in a circle over its lower right, a fine line
 *                round them and a KOMO leaf branch; the words on the
 *                right. Phones and tablets: the heading, the photographs,
 *                then the paragraphs.
 *   Philosophy   The eyebrow, heading and the four pillars' names on the
 *                left; one photograph for all four, in an irregular
 *                shape, on the right.
 *   The KOMO approach (16 December 2026, in At the basin's place and
 *                layout): the words, three numbered steps, the scalp
 *                imaging note and the treatments link on the right;
 *                the basin photograph in a large organic shape on the left
 *                (31 December 2026).
 *   At the basin (16 December 2026; recomposed 24 December 2026): three
 *                photographs as river stones in the page's organic frames
 *                (the waterfall at the basin in a tall arch; the waterfall
 *                massage and the head massage in two smaller stones),
 *                each picture drifting slowly
 *                inside its stone; the words and the Waterfall link beside
 *                them.
 *   (Our people was removed, the owner, 16 December 2026.)
 *   Meet KOMO    The Destination Showcase (V1.0, About Us V3.0, 02.07):
 *                the homepage's "Find your KOMO" section itself
 *                (src/sections/Outlets.tsx, with its outlets from
 *                src/content/outlets.ts), one photograph for each
 *                outlet, under this page's own words; then the
 *                invitation, a line with the contact link and two links
 *                (the outlets, the first visit).
 *   First visit  The Shared Ritual Selector (About Us V3.0, 02.08): this
 *                page's centred words, the site's trial collection (the
 *                three first visit trials, as on the homepage) and one
 *                link to /first-visit/.
 *
 * The shared Final Ritual closes the page, as on the other pages, and
 * carries the booking action; its headline here is this page's own
 * (aboutPage.closing; About Us V3.0, 02.09).
 *
 * In the markup each section's words come before its photograph, which is
 * the order on phones; wide screens place them side by side. On phones
 * the eyebrow, heading and paragraphs of a section share one wrapper
 * (.abt-copy) at the site's mobile copy width (--copy-w, 90% of the inner
 * width); photographs and actions use the full inner width.
 *
 * Headings: the hero's eyebrow is the page's one H1; each section's
 * heading is an H2; the four pillars' names are H3s.
 *
 * Copy, links and crops: src/content/aboutPage.ts.
 * Styles: src/styles/about-page.css.
 * Canonical address, Open Graph and structured data: written into the
 * built page by vite.config.ts (aboutSeo), from src/content/aboutSeo.ts.
 * ------------------------------------------------------------------------- */
import { TrialTime } from "@/components/TrialTime";
import { TrialName } from "@/components/TrialName";
import { orchardWhatsAppHref } from "@/content/contact";
import {
  Fragment,
  useId,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import {
  TrialCollection,
  useTrialReveal,
} from "@/components/TrialCollection";
import {
  aboutPage as page,
  type AboutPhoto,
  type AboutText,
} from "@/content/aboutPage";
import { images } from "@/content/images";
import { linkProps } from "@/content/routes";
import { ui } from "@/content/ui";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { Outlets } from "@/sections/Outlets";
import { FindKomo } from "@/sections/FindKomo";
import { KomoGlobe } from "@/sections/KomoGlobe";
import { isZh, tr } from "@/content/i18n";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { SHOW_USUAL_PRICES } from "@/content/orchardTrials";

/** The hero's leaf: the upper-left branch of the site's leaf ground
    (public/images/backgrounds), from its optimised copy. */
// leaf-ground-08 toned to the deep greens of the official KOMO leaves (the
// owner, 11 December 2026).
const LEAF = "/images/backgrounds/leaf-ground-08-komo.png";

/** Our story's leaf: the botanical still life this page used before (a
    leafy branch with a glass beaker and a KOMO-tagged vial, cut out on a
    transparent ground: src/content/images.ts, about.botanicalBeaker),
    behind the arch's upper left shoulder. */
const STORY_LEAF = images.about.botanicalBeaker;

const SIZES = {
  // Our story's leaf, about half the story's stage.
  storyLeaf: "(max-width: 860px) 50vw, min(24vw, 300px)",
  // The philosophy's photograph: a 5:6 crop of a 0.57:1 one, so it is
  // drawn at its frame's own width.
  philosophy: "(max-width: 600px) 88vw, 520px",
  // The hero's photograph, from edge to edge of the screen. It is 1.81:1:
  // shown whole across tablets and up; phones crop it to 4:3 (drawn about
  // 1.5 times the screen's width).
  hero: "(max-width: 600px) 165vw, (max-width: 1023px) 110vw, 100vw",
  // A first visit trial's circle (the trial collection): 280px stacked,
  // 340px at most side by side.
  trial: "(max-width: 719px) 280px, (max-width: 1280px) 28vw, 340px",
  // Our story's arch: a 4:5 crop of a 1.41:1 photograph, so it is drawn
  // about 1.8 times its frame (some 0.8 of the inner width on phones; at
  // most some 520px beside the words).
  story: "(max-width: 600px) 130vw, 920px",
  // Its circle: under a third of the composition's width, a square crop
  // of a 1.49:1 photograph, drawn closer.
  // At the basin's shape: a 7:8 crop of a 1.78:1 photograph, so it is
  // drawn about 2 times its frame (some 0.8 of the inner width on
  // phones; at most some 530px beside the words).
  basin: "(max-width: 600px) 180vw, 1340px",
  // Its circle: about a quarter of the composition's width, a square crop
  // of a 4:3 photograph drawn three times closer.
  // At the basin: a 4:5 crop of a 0.74:1 photograph, so it is drawn at its
  // frame's own width, a little larger for the drift.
  science: "(max-width: 600px) 96vw, 590px",
  // The panorama, as the hero's. The photograph is 2.5:1: a little wider
  // than its 2.4:1 frame, 1.25 times a tablet's 2:1 frame and 1.9 times a
  // phone's 4:3 frame.
};

function Photo({
  photo,
  sizes,
  className,
  figureRef,
  lead = false,
}: {
  photo: AboutPhoto;
  sizes: string;
  className: string;
  figureRef?: RefObject<HTMLElement | null>;
  /** The page's first photograph: loaded at once, ahead of the others. */
  lead?: boolean;
}) {
  const { image, focus, mobileFocus, zoom } = photo;
  const entry = mediaEntry(image.src);
  return (
    <figure
      ref={figureRef}
      className={`abt-photo ${className}`}
      style={
        {
          backgroundColor: mediaColor(image.src),
          "--abt-focus": focus,
          "--abt-focus-tall": mobileFocus ?? focus,
          "--abt-zoom": zoom,
        } as CSSProperties
      }
    >
      <img
        {...responsive(image.src, sizes)}
        width={entry?.width}
        height={entry?.height}
        alt={image.alt}
        loading={lead ? "eager" : "lazy"}
        fetchPriority={lead ? "high" : undefined}
        decoding="async"
      />
    </figure>
  );
}

/**
 * The hero, The Editorial Opening (V1.0, About Us V3.0, 02.01): the
 * opening spread on the cream. The leaf is decoration (hidden from
 * assistive technology); the words are the page's H1 (the eyebrow), the
 * oversized headline and the introduction; the photograph is the page's
 * first (not lazy, fetched ahead) and runs from edge to edge under a
 * shallow arch (about-page.css). The entrance is CSS alone; with reduced
 * motion everything is simply there.
 */
function Hero() {
  const { h1, headline, lead, photo } = page.hero;
  const photoRef = useRef<HTMLElement>(null);

  // The photograph's parallax: as the page scrolls, the picture moves a
  // little slower than its frame (about-page.css, .abt-hero-photo img and
  // --abt-shift: -1 as the frame enters at the screen's foot, 1 as it
  // leaves at the top). Not with reduced motion.
  useEffect(() => {
    const figure = photoRef.current;
    if (!figure || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = figure.getBoundingClientRect();
      const view = window.innerHeight;
      if (rect.bottom < 0 || rect.top > view) return;
      const progress = (view - rect.top) / (view + rect.height);
      figure.style.setProperty("--abt-shift", (progress * 2 - 1).toFixed(4));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section className="abt-hero" aria-labelledby="abt-h1" data-header-tone="dark">
      <div
        className="abt-hero-leaf"
        aria-hidden="true"
        style={{ backgroundImage: `url("${mediaUrl(LEAF, 1672, 1)}")` }}
      />
      {/* While the page is at its top the header stays clear over the leaf
          (SiteHeader: [data-header-clear]); once the words scroll beneath
          the bar it turns solid as usual. */}
      <div className="abt-hero-top" data-header-clear="" aria-hidden="true" />
      <div className="abt-hero-copy">
        {/* The page's one H1 is the eyebrow; the large line beneath it is
            a paragraph in the display face, not a second heading. */}
        <h1 className="hero-eyebrow abt-eyebrow" id="abt-h1">
          {h1}
        </h1>
        <p className="abt-hero-title">
          {headline.map((line, index) => (
            <Fragment key={line}>
              {/* A space joins the lines where they run on (phones); Chinese
                  takes none between its characters. */}
              {index > 0 && !isZh && " "}
              <span>{line}</span>
            </Fragment>
          ))}
        </p>
        <p className="abt-hero-lead">
          {lead.map((line, index) => (
            <Fragment key={line}>
              {/* A space joins the lines where they run on (phones); Chinese
                  takes none between its characters. */}
              {index > 0 && !isZh && " "}
              <span>{line}</span>
            </Fragment>
          ))}
        </p>
      </div>
      <Photo
        photo={photo}
        sizes={SIZES.hero}
        className="abt-hero-photo"
        figureRef={photoRef}
        lead
      />
    </section>
  );
}

/** A paragraph's words: plain, or with its links set in them (a link
    whose page is not live is shown as words: linkProps). */
function Text({ text }: { text: AboutText }) {
  if (typeof text === "string") return <>{text}</>;
  return (
    <>
      {text.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <a key={index} className="abt-link" {...linkProps(part.href)}>
            {part.label}
          </a>
        ),
      )}
    </>
  );
}

/** A section's words: one wrapper for the eyebrow, heading and paragraphs
    (on phones, the site's mobile copy width). */
function Copy({
  id,
  eyebrow,
  heading,
  paragraphs,
  headingRef,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: AboutText[];
  headingRef?: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <div className="abt-copy">
      {eyebrow ? <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p> : null}
      <h2 className="abt-title" id={id} ref={headingRef}>
        {heading}
      </h2>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="abt-body">
          <Text text={paragraph} />
        </p>
      ))}
    </div>
  );
}

/**
 * Our story, The Organic Narrative (V1.0, About Us V3.0, 02.02): on wide
 * screens the photographs on the left and the words on the right, set
 * about the middle of the photograph. The composition: an open outlet in
 * a tall arch, with a KOMO leaf branch at the arch's upper left (the
 * leaf is decoration, hidden from assistive technology). The treatment
 * circle and the fine line round it were removed (the owner, 16 December
 * 2026).
 *
 * In the markup the eyebrow and heading, then the photographs, then the
 * paragraphs: the order on phones and tablets (about-page.css).
 *
 * Two entrances, each once, as it comes into view (useTrialReveal): the
 * words, and the photograph (the arch unveiled, the leaf faded in). With reduced motion, or without the script, everything
 * is simply there.
 */
function Story() {
  const { eyebrow, heading, paragraphs, points, photo } = page.story;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(mediaRef);
  return (
    <section ref={sectionRef} className="abt-section abt-story" aria-labelledby={id}>
      <div className="abt-story-grid">
        <div className="abt-copy abt-story-head">
          {eyebrow ? <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p> : null}
          <h2 className="abt-title" id={id}>
            {heading}
          </h2>
        </div>
        <div className="abt-story-media" ref={mediaRef}>
          <img
            className="abt-story-leaf"
            {...responsive(STORY_LEAF.src, SIZES.storyLeaf)}
            width={mediaEntry(STORY_LEAF.src)?.width}
            height={mediaEntry(STORY_LEAF.src)?.height}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <div className="abt-story-arch">
            <Photo photo={photo} sizes={SIZES.story} className="abt-story-photo" />
          </div>
        </div>
        <div className="abt-copy abt-story-body">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="abt-body">
              <Text text={paragraph} />
            </p>
          ))}
          {points.map((point) => (
            <p key={point.title} className="abt-body">
              <strong>{point.title}</strong>
              <br />
              {point.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Philosophy: the eyebrow and heading with the four pillars' names (Health,
 * Joy, Beauty, Vitality) on the left, and one photograph standing for all
 * four, in an irregular shape, on the right (the owner, 31 December 2026,
 * in place of the four portraits round a circle). The page's photographs
 * so run left, right, left. Phones and tablets: the words, then the
 * photograph.
 *
 * Two entrances, each once, as it comes into view (useTrialReveal): the
 * words, and the photograph. With reduced motion, or without the script,
 * everything is simply there.
 */
function Philosophy() {
  const { eyebrow, heading, pillars, photo } = page.philosophy;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(mediaRef);
  return (
    <section ref={sectionRef} className="abt-section abt-philosophy" aria-labelledby={id}>
      <div className="abt-rhythm">
        <div className="abt-copy">
          <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p>
          <h2 className="abt-title" id={id}>
            {heading}
          </h2>
          <ul className="abt-pillars">
            {pillars.map(({ id: key, name }) => (
              <li key={key}>
                <h3 className="abt-pillar-name">{name}</h3>
              </li>
            ))}
          </ul>
        </div>
        <div className="abt-rhythm-media" ref={mediaRef}>
          <Photo photo={photo} sizes={SIZES.philosophy} className="abt-rhythm-photo" />
        </div>
      </div>
    </section>
  );
}

/** How far the picture drifts inside its shape as it crosses the screen,
    in shares of its own height (about-page.css, --abt-drift). */
const SCIENCE_DEPTH = 0.022;

/**
 * At the basin (the owner's copy, 16 December 2026): one photograph in the
 * page's own organic frame (31 December 2026, the owner: "just 1 image
 * will do", in place of three): the guest at the basin under the falling
 * water. Beside it (beneath on phones and tablets) the eyebrow, heading,
 * paragraphs and the Waterfall link.
 *
 * In the markup: eyebrow, heading, the photograph, the paragraphs. The
 * photograph is not a link and nothing here takes focus but the link.
 *
 * Motion, slow and never looping: the words rise and the photograph
 * surfaces out of a soft blur, once, as each comes into view
 * (useTrialReveal); as the page scrolls the picture drifts a little inside
 * its shape. With reduced motion, or without the script, everything is
 * simply there and nothing drifts.
 */
function ScalpImaging() {
  const { eyebrow, heading, paragraphs, link, photo } = page.imaging;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(galleryRef);
  useTrialReveal(textRef);

  // The drift: --abt-drift runs from -1, as the gallery enters at the
  // screen's foot, to 1 as it leaves at the top. One read per frame, only
  // while scrolling and only while it is on screen.
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = gallery.getBoundingClientRect();
      const view = window.innerHeight;
      if (rect.bottom < 0 || rect.top > view) return;
      const progress = (view - rect.top) / (view + rect.height);
      gallery.style.setProperty("--abt-drift", (progress * 2 - 1).toFixed(4));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <section ref={sectionRef} className="abt-section abt-science" aria-labelledby={id}>
      <div className="abt-science-inner">
        <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={[]} />
        <div className="abt-science-gallery" ref={galleryRef}>
          <div className="abt-science-stone" style={{ "--abt-depth": SCIENCE_DEPTH } as CSSProperties}>
            <Photo photo={photo} sizes={SIZES.science} className="abt-science-photo" />
          </div>
        </div>
        <div className="abt-science-text" ref={textRef}>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="abt-body">
              <Text text={paragraph} />
            </p>
          ))}
          <div className="abt-actions">
            <a className="session-detail-link" {...linkProps(link.href)}>
              {link.label} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * At the basin, The Intimate Ritual (V1.0, About Us V3.0, 02.04): the
 * words beside one composition of two photographs.
 *
 * In the markup: the words (eyebrow, heading, paragraphs), the text
 * link, then the composition. That is the order on phones and tablets.
 * Wide screens set the words and the link in the left column and the
 * composition in the right (about-page.css).
 *
 * The composition (.abt-basin-media) is one stage of fixed proportions:
 * the therapist's hands at the basin in a large irregular organic shape
 * (a mask). The circle of falling water and the fine line round it were
 * removed (the owner, 16 December 2026). Nothing here takes focus but
 * the link.
 *
 * Two entrances, each once, as it comes into view (useTrialReveal): the
 * words and the link; and the photograph in its shape. With reduced motion, or without the script,
 * everything is simply there.
 */
function Basin() {
  const { eyebrow, heading, steps, note, link, photo } = page.basin;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [openStep, setOpenStep] = useState<number | null>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(mediaRef);
  return (
    <section ref={sectionRef} className="abt-section abt-basin" aria-labelledby={id}>
      <div className="abt-touch">
        <div className="abt-copy">
          {eyebrow ? <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p> : null}
          <h2 className="abt-title" id={id}>
            {heading}
          </h2>
          {/* Titles only, each with "Read more"; its words open on a
              rollover, or a tap or a key (the owner, 21 December 2026). */}
          <ol className="abt-steps">
            {steps.map((step, index) => {
              const isOpen = openStep === index;
              const moreId = `${id}-step-${index}`;
              return (
                <li
                  key={step.title}
                  className="abt-step"
                  data-open={isOpen ? "" : undefined}
                  style={{ "--step": index } as CSSProperties}
                >
                  <span className="abt-step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="abt-step-text">
                    <h3 className="abt-step-title">
                      <button
                        type="button"
                        className="abt-step-toggle"
                        aria-expanded={isOpen}
                        aria-controls={moreId}
                        onClick={() => setOpenStep(isOpen ? null : index)}
                      >
                        {step.title}
                        <span className="abt-step-read">
                          <span className="abt-step-read-label">{tr("Read more")}</span>
                          <svg className="abt-step-read-arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                            <path d="M6 1.5v8.5M2.5 6.5 6 10l3.5-3.5" />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div className="abt-step-more" id={moreId}>
                      <div>
                        {step.paragraphs.map((paragraph) => (
                          <p key={paragraph} className="abt-body">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="abt-note">{note}</p>
        </div>
        <div className="abt-actions">
          <a className="session-detail-link" {...linkProps(link.href)}>
            {link.label} <Arrow />
          </a>
        </div>
        <div className="abt-basin-media" ref={mediaRef}>
          <div className="abt-basin-shape">
            <Photo photo={photo} sizes={SIZES.basin} className="abt-basin-photo" />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Meet KOMO in person: The Destination Showcase (V1.0, About Us V3.0,
 * 02.07). The homepage's "Find your KOMO" section itself
 * (src/sections/Outlets.tsx: the outlets' names, the curve and the
 * photograph, from src/content/outlets.ts), with one photograph for each
 * outlet, its first (`leadOnly`: no dock of the others, and no map,
 * address or actions beneath; the owner, 15 December 2026), under this
 * page's own words in place of its heading, and with this page's
 * invitation beneath: a paragraph, a line with the contact link (to the
 * visit request form) and two links, the outlined button to the outlets
 * and a text link to the first visit.
 *
 * Two entrances of this page's own, each once, as it comes into view
 * (useTrialReveal): the words, and the invitation with its links. The
 * showcase between them behaves as it does on the homepage. With reduced
 * motion, or without the script, everything is simply there.
 */
function Meet() {
  const { eyebrow, heading, lead, welcome, primary, whatsapp } = page.meet;
  const id = useId();
  const wordsRef = useRef<HTMLDivElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  useTrialReveal(wordsRef);
  useTrialReveal(inviteRef);
  return (
    <Outlets
      className="abt-meet"
      labelledBy={id}
      leadOnly
      words={
        <div className="abt-meet-words" ref={wordsRef}>
          <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={[]} />
        </div>
      }
    >
      <div className="abt-meet-invite" ref={inviteRef}>
        <p className="abt-meet-welcome abt-meet-lead">{lead}</p>
        <p className="abt-body abt-meet-welcome">{welcome}</p>
        <div className="abt-meet-actions">
          <a className="arrange-button" {...linkProps(primary.href)}>
            {primary.label} <Arrow />
          </a>
          <a
            className="session-detail-link"
            href={orchardWhatsAppHref(whatsapp.message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {whatsapp.label} <Arrow />
          </a>
        </div>
      </div>
    </Outlets>
  );
}

/**
 * Your first visit: the Shared Ritual Selector (About Us V3.0, 02.08).
 * This page's own words, centred (phones: on the left axis), then the
 * site's trial collection (src/components/TrialCollection.tsx, as on the
 * homepage, /first-visit/ and the outlet pages): the three first visit
 * trials from the trial set (src/content/orchardTrials.ts), each a
 * circular photograph over its dot on the one fine line, then its name,
 * description, first visit price, usual price and length, and its own
 * action. The words under each dot are set as the homepage sets them
 * (src/sections/OrchardTrials.tsx), and each action leads where the
 * homepage's does: the treatment's own page. Beneath, this page's link to
 * /first-visit/, as a text link: the three trials keep the only buttons.
 *
 * Two entrances, each once, as it comes into view (useTrialReveal): this
 * page's words, then the collection's own Organic Reveal
 * (trial-collection.css). With reduced motion, or without the script,
 * everything is simply there.
 */
/**
 * Our team: the team photograph from edge to edge of the screen, its
 * eyebrow, heading and line over its lower left on a deep green shade.
 */
function Team() {
  const { eyebrow, heading, line, photo } = page.team;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  return (
    <section ref={sectionRef} className="abt-section abt-team" aria-labelledby={id}>
      <Photo photo={photo} sizes="100vw" className="abt-team-photo" />
      <div className="abt-team-copy">
        {eyebrow ? <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p> : null}
        <h2 className="abt-title" id={id}>
          {heading}
        </h2>
        <p className="abt-body">{line}</p>
      </div>
    </section>
  );
}

// Kept for now: "What brings you to KOMO?", no longer on the page.
export function FirstVisit() {
  const { eyebrow, heading, paragraphs, link, trials, cards } = page.firstVisit;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(selectorRef);
  return (
    <section ref={sectionRef} className="abt-section abt-first" aria-labelledby={id}>
      <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} />
      <div className="abt-first-selector trials-host" ref={selectorRef}>
        <TrialCollection items={trials} sizes={SIZES.trial}>
          {(trial) => (
            <>
              {cards[trial.id] ? (
                <p className="abt-first-feeling">{cards[trial.id].feeling}</p>
              ) : null}
              <h3 className="trials-name">
                <TrialName lines={trial.nameLines} />
              </h3>
              <TrialTime duration={trial.duration} />
              <p className="trials-description">
                {cards[trial.id]?.description ?? trial.description}
              </p>
              <div className="trials-price trials-offer">
                <p className="trials-offer-main">
                  <strong>{trial.trialPrice.split(" ")[0]}</strong>
                  <span>{ui.firstVisitPrice}</span>
                </p>
                <p className="trials-offer-usual">
                  {SHOW_USUAL_PRICES && `${trial.usualPrice.replace(/^Usual\b/, "Usual price")} · `}
                  {trial.duration.replace(/\bmin$/, "minutes")}
                </p>
              </div>
              <div className="trials-action">
                {/* To the treatment's own page, as on the homepage. */}
                <a className="arrange-button arrange-button--outline" {...linkProps(trial.page)}>
                  {cards[trial.id]?.action ?? trial.cta.label}
                  <Arrow />
                </a>
              </div>
            </>
          )}
        </TrialCollection>
      </div>
      <div className="abt-actions abt-first-actions">
        <a className="session-detail-link" {...linkProps(link.href)}>
          {link.label} <Arrow />
        </a>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="abt">
        {/* Hero */}
        <Hero />

        {/* Our story */}
        <Story />

        {/* Philosophy */}
        <Philosophy />

        {/* The KOMO approach (in At the basin's layout) */}
        <Basin />

        {/* At the basin (in The Science of Care's layout) */}
        <ScalpImaging />

        {/* Our team (in place of "What brings you to KOMO?", the owner,
            21 December 2026; FirstVisit below is kept, unused) */}
        <Team />

        {/* The questions (W02) were removed (the owner, 28 December 2026):
            one was left, and Our team above already answers it. */}

        {/* Invitation */}
        {/* Find KOMO in Singapore: the homepage's locations section, the
            same on every page and in both languages (the owner, 18 and 20
            December 2026). Great World stays off: its notice is the
            Locations page's alone (field guide). */}
        <FindKomo className="abt-find" />

        {/* KOMO around the world: the globe, before the close (the owner,
            21 December 2026; src/sections/KomoGlobe.tsx). */}
        <KomoGlobe className="abt-globe" />

        {/* The shared Final Ritual, as on the other pages: with the footer
            beneath it, one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual invitation={page.closing} />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
