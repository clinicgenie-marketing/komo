/* ---------------------------------------------------------------------------
 * /about/ — About KOMO Wellness (P002).
 *
 * Five sections on the page's warm cream, then the shared closing:
 *
 *   Hero         The Framed Conversation (V1.0, 11 December 2026): the
 *                eyebrow, H1 and introduction centred on the cream, a
 *                KOMO leaf branch entering at the upper left, and one
 *                panoramic photograph of the consultant and a guest
 *                beneath, rounded, with no frame. Phones: the words on the
 *                left axis, then the photograph at 4:3.
 *   Philosophy   The Circle of Wellbeing (V2.0, 11 December 2026): the
 *                eyebrow, heading and two paragraphs centred, a
 *                botanical still life (a leafy branch, a beaker and a
 *                KOMO vial) at the upper right; the four pillars (Health,
 *                Joy, Beauty, Vitality) as equal circular portraits over
 *                one fine wave with a dot and a name for each; then the
 *                original KOMO line. Phones: the words on the left axis,
 *                the pillars two by two, a wave under each row.
 *   At the basin The Art of Touch (V1.0, 11 December 2026): the words on
 *                the left (about 40%), one large photograph of the
 *                therapist's hands at the basin on the right (about 60%),
 *                a small botanical still life (bowls and a wooden
 *                scoop) above the words. Phones: the still life, the
 *                words, the photograph, then the text link.
 *   Scalp imaging The Connected Observation (V1.0, 11 December 2026): one
 *                large photograph of a consultation on the left (about
 *                58%); on the right the eyebrow, heading and first
 *                paragraph, two equal circular details with a fine wave
 *                and a dot under each, then the second paragraph. No
 *                leaf. Below 1024px: the words, the photograph, then the
 *                circles and their wave.
 *   Invitation   A Place for Yourself (V1.0, 11 December 2026), the hero's
 *                counterpart: "Meet KOMO in person" centred, one
 *                panoramic photograph of the Orchard storefront, then the
 *                invitation and two links (the outlets, the first visit).
 *                The homepage's close follows (its three trials), and
 *                carries the booking action.
 *
 * In the markup each section's words come before its photograph, which is
 * the order on phones; wide screens place them side by side. On phones
 * the eyebrow, heading and paragraphs of a section share one wrapper
 * (.abt-copy) at the site's mobile copy width (--copy-w, 90% of the inner
 * width); photographs and actions use the full inner width.
 *
 * Copy, links and crops: src/content/aboutPage.ts.
 * Styles: src/styles/about-page.css.
 * ------------------------------------------------------------------------- */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { archFor, CURVE_DOT, CURVE_HALO, useTrialReveal } from "@/components/TrialCollection";
import { type ImageSlot } from "@/content/images";
import {
  aboutPage as page,
  type AboutDetail,
  type AboutPhoto,
  type AboutPillar,
} from "@/content/aboutPage";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import { OrchardTrials } from "@/sections/OrchardTrials";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** The hero's leaf: the upper-left branch of the site's leaf ground
    (public/images/backgrounds), from its optimised copy. */
// leaf-ground-08 toned to the deep greens of the official KOMO leaves (the
// owner, 11 December 2026).
const LEAF = "/images/backgrounds/leaf-ground-08-komo.png";

/** From a pillar's portrait down to its dot on the wave, in px. The names
    sit the same distance beneath the dot (about-page.css,
    .abt-pillar-name). */
const DOT_GAP = 24;

// The waves here (under the pillars, under the two details) are the site's
// main curve with its dots (TrialCollection.tsx): this page's pillars are
// its model.

/** How wide each photograph is drawn, its crop included (about-page.css). */
const SIZES = {
  // A pillar's portrait: a quarter of the gallery, or half of it where the
  // pillars stand two by two.
  pillar: "(max-width: 860px) 45vw, min(22vw, 320px)",
  // The panorama: the page's inner width (the screen less its gutters),
  // never more than 1680px. Phones: a 4:3 crop of a 2.19:1 photograph, so
  // it is drawn about 1.6 times its frame's width.
  hero: "(max-width: 600px) 150vw, (max-width: 1023px) 100vw, min(92vw, 1680px)",
  // A 4:3 crop of a 2.19:1 photograph: drawn about 1.65 times its frame
  // (the wider column, at most some 690px; phones, the inner width).
  basin: "(max-width: 860px) 150vw, 1140px",
  // The two still lifes on the cream (about-page.css).
  botanicalBeaker: "(max-width: 860px) 48vw, min(27vw, 500px)",
  botanicalBowls: "(max-width: 860px) 42vw, min(17vw, 240px)",
  // A 1.83:1 photograph in a frame of about 11:10 beside the words (the
  // wider column, at most some 660px), 3:2 on tablets and 4:3 on phones.
  lensMain: "(max-width: 600px) 130vw, (max-width: 1023px) 115vw, min(87vw, 1100px)",
  // The two circles: at most 200px, a square photograph each.
  lensDetail: "(max-width: 600px) 42vw, 200px",
  // The panorama, as the hero's. The photograph is 2.5:1: a little wider
  // than its 2.4:1 frame, 1.25 times a tablet's 2:1 frame and 1.9 times a
  // phone's 4:3 frame.
  meet: "(max-width: 600px) 170vw, (max-width: 1023px) 115vw, min(94vw, 1750px)",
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

/** A botanical still life standing on the cream: a cut-out with a
    transparent ground. Decoration (empty alt, hidden from assistive
    technology); its place and size are the section's (about-page.css). */
function Botanical({
  image,
  sizes,
  className,
}: {
  image: ImageSlot;
  sizes: string;
  className: string;
}) {
  const entry = mediaEntry(image.src);
  return (
    <img
      className={`abt-botanical ${className}`}
      {...responsive(image.src, sizes)}
      width={entry?.width}
      height={entry?.height}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

/**
 * The hero, The Framed Conversation: one composition on the cream. The
 * leaf is decoration (hidden from assistive technology); the words are
 * the page's H1 and introduction; the photograph is the page's first
 * (not lazy, fetched ahead). Entrance and scroll drift are CSS alone
 * (about-page.css); with reduced motion everything is simply there.
 */
function Hero() {
  const { eyebrow, h1, paragraphs, photo } = page.hero;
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
        <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p>
        <h1 className="abt-hero-title" id="abt-h1">
          {h1}
        </h1>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="abt-hero-lead">
            {paragraph}
          </p>
        ))}
      </div>
      <Photo photo={photo} sizes={SIZES.hero} className="abt-hero-photo" lead />
    </section>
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
  paragraphs: string[];
  headingRef?: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <div className="abt-copy">
      <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p>
      <h2 className="abt-title" id={id} ref={headingRef}>
        {heading}
      </h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="abt-body">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/** A wave of the pillars: the homepage's Shallow Harmony Arch (archFor)
    under one row of portraits. */
type Wave = {
  /** Its top, from the top of the gallery. */
  top: number;
  /** How far the page runs on past the gallery, each side: the line goes
      to both edges of the page. */
  bleed: { left: number; right: number };
  arch: ReturnType<typeof archFor>;
  /** The pillars of this row, by their place in the list. */
  pillars: number[];
};

/**
 * The four pillars: equal circular portraits in one row (two by two on
 * phones and upright tablets), a fine wave beneath each row with a dot
 * exactly under each portrait, and each pillar's name under its dot.
 *
 * The wave is the trial collection's arch (archFor), drawn in the
 * gallery's own pixels from the measured centres of the portraits, so a
 * dot is always on the line and under its portrait; measured again
 * whenever the gallery or its section changes size. The line runs on,
 * in the same rhythm, to both edges of the page (the section is as wide as
 * the page and clips what passes its edges). It is decoration (hidden from
 * assistive technology) and stays inside this section. The names are real
 * text in the list.
 *
 * The portraits are not links: nothing here takes focus. Under a mouse a
 * portrait draws a little closer inside its circle and its dot answers.
 */
function Pillars({ pillars }: { pillars: AboutPillar[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [waves, setWaves] = useState<Wave[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const section = list.closest<HTMLElement>(".abt-section");
    const measure = () => {
      const box = list.getBoundingClientRect();
      const photos = Array.from(list.querySelectorAll<HTMLElement>(".abt-pillar-photo"));
      if (!photos.length || !box.width) return;
      // The section is the page's full width: the line runs to its edges.
      const page = section?.getBoundingClientRect() ?? box;
      const bleed = {
        left: Math.max(0, Math.ceil(box.left - page.left)),
        right: Math.max(0, Math.ceil(page.right - box.right)),
      };
      // The portraits, row by row.
      const rows = new Map<number, { index: number; rect: DOMRect }[]>();
      photos.forEach((photo, index) => {
        const rect = photo.getBoundingClientRect();
        const key = Math.round(rect.top - box.top);
        rows.set(key, [...(rows.get(key) ?? []), { index, rect }]);
      });
      setWaves(
        [...rows.values()].map((row) => {
          const arch = archFor(
            box.width,
            row.map(({ rect }) => rect.left - box.left + rect.width / 2),
            undefined,
            bleed,
          );
          return {
            // The dots sit at the arch's apexes (parts[].y).
            top: row[0].rect.bottom - box.top + DOT_GAP - arch.parts[0].y,
            bleed,
            arch,
            pillars: row.map(({ index }) => index),
          };
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /** Where a pillar's dot is: its row, and how far along the wave (0–1).
      Its dot and its name arrive as the line reaches them. */
  const placeOf = (index: number) => {
    for (let row = 0; row < waves.length; row++) {
      const at = waves[row].pillars.indexOf(index);
      if (at >= 0) return { row, at: waves[row].arch.parts[at].at };
    }
    return { row: 0, at: (index + 0.5) / pillars.length };
  };

  return (
    <div className="abt-pillars-stage">
      <ul className="abt-pillars-list" ref={listRef}>
        {pillars.map((pillar, index) => {
          const { row, at } = placeOf(index);
          const image = pillar.photo?.image;
          const entry = image ? mediaEntry(image.src) : undefined;
          return (
            <li
              key={pillar.id}
              className="abt-pillar"
              style={{ "--i": index, "--row": row, "--at": at.toFixed(3) } as CSSProperties}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerLeave={() => setActive((current) => (current === index ? null : current))}
            >
              <div
                className="abt-pillar-photo"
                data-placeholder={image ? undefined : ""}
                style={
                  image
                    ? ({
                        backgroundColor: mediaColor(image.src),
                        "--abt-focus": pillar.photo?.focus,
                      } as CSSProperties)
                    : undefined
                }
              >
                {/* The name beneath says what the portrait stands for: the
                    picture itself is decoration (empty alt). */}
                {image ? (
                  <img
                    {...responsive(image.src, SIZES.pillar)}
                    width={entry?.width}
                    height={entry?.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : null}
              </div>
              <p className="abt-pillar-name">{pillar.name}</p>
            </li>
          );
        })}
      </ul>
      <div className="abt-pillars-waves" aria-hidden="true">
        {waves.map((wave, row) => (
          <svg
            key={wave.pillars.join("-")}
            className="abt-pillars-wave"
            viewBox={`${-wave.bleed.left} 0 ${wave.bleed.left + wave.arch.width + wave.bleed.right} ${wave.arch.height}`}
            width={wave.bleed.left + wave.arch.width + wave.bleed.right}
            height={wave.arch.height}
            focusable="false"
            style={{ top: wave.top, left: -wave.bleed.left, "--row": row } as CSSProperties}
          >
            <path className="abt-wave-line" d={wave.arch.path} pathLength={1} />
            {wave.arch.parts.map((part, at) => (
              <g
                key={pillars[wave.pillars[at]].id}
                data-on={active === wave.pillars[at] || undefined}
                style={{ "--at": part.at.toFixed(3) } as CSSProperties}
              >
                <circle className="abt-wave-halo" cx={part.x} cy={part.y} r={CURVE_HALO} />
                <circle className="abt-wave-dot" cx={part.x} cy={part.y} r={CURVE_DOT} />
              </g>
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

/**
 * Philosophy, The Circle of Wellbeing: one composition on the cream. Two
 * entrances, each once, as it comes into view (useTrialReveal): the words,
 * then the pillars with their wave and the closing line, so the pillars
 * do not play out below the fold. With reduced motion, or without the
 * script, everything is simply there.
 */
function Philosophy() {
  const { eyebrow, heading, paragraphs, pillars, tagline, botanical } = page.philosophy;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(pillarsRef);
  return (
    <section ref={sectionRef} className="abt-section abt-philosophy" aria-labelledby={id}>
      <Botanical
        image={botanical}
        sizes={SIZES.botanicalBeaker}
        className="abt-philosophy-botanical"
      />
      <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} />
      <div className="abt-pillars" ref={pillarsRef}>
        <Pillars pillars={pillars} />
        <p className="abt-tagline">{tagline}</p>
      </div>
    </section>
  );
}

/**
 * The two circular details of scalp imaging, side by side and equal, with
 * one fine wave beneath them and a dot exactly under each.
 *
 * The wave is the trial collection's arch (archFor), as under the four
 * pillars, drawn in the row's own pixels from the measured centres of the
 * circles, so each dot is on the line and under its photograph; measured
 * again whenever the row changes size. It is decoration (hidden from
 * assistive technology) and belongs to these two photographs only.
 *
 * The photographs are not links: nothing here takes focus. Under a mouse a
 * photograph draws a little closer inside its circle and its dot answers.
 */
function Details({
  details,
  blockRef,
}: {
  details: AboutDetail[];
  blockRef: RefObject<HTMLDivElement | null>;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [arch, setArch] = useState<ReturnType<typeof archFor> | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const box = row.getBoundingClientRect();
      if (!box.width) return;
      const centres = Array.from(row.children).map((frame) => {
        const rect = frame.getBoundingClientRect();
        return rect.left - box.left + rect.width / 2;
      });
      setArch(archFor(box.width, centres));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="abt-lens-details" ref={blockRef}>
      <div className="abt-lens-row" ref={rowRef}>
        {details.map(({ id, image }, index) => {
          const entry = mediaEntry(image.src);
          return (
            <figure
              key={id}
              className="abt-lens-detail"
              style={{ backgroundColor: mediaColor(image.src), "--i": index } as CSSProperties}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerLeave={() => setActive((current) => (current === index ? null : current))}
            >
              <img
                {...responsive(image.src, SIZES.lensDetail)}
                width={entry?.width}
                height={entry?.height}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </figure>
          );
        })}
      </div>
      {arch ? (
        <svg
          className="abt-lens-wave"
          viewBox={`0 0 ${arch.width} ${arch.height}`}
          width={arch.width}
          height={arch.height}
          aria-hidden="true"
          focusable="false"
          // The dots sit at the arch's apexes (parts[].y), DOT_GAP under
          // the circles.
          style={{ marginTop: DOT_GAP - arch.parts[0].y }}
        >
          <path className="abt-wave-line" d={arch.path} pathLength={1} />
          {arch.parts.map((part, index) => (
            <g
              key={details[index].id}
              data-on={active === index || undefined}
              style={{ "--at": part.at.toFixed(3) } as CSSProperties}
            >
              <circle className="abt-wave-halo" cx={part.x} cy={part.y} r={CURVE_HALO} />
              <circle className="abt-wave-dot" cx={part.x} cy={part.y} r={CURVE_DOT} />
            </g>
          ))}
        </svg>
      ) : null}
    </div>
  );
}

/**
 * Scalp imaging, The Connected Observation: one large photograph of a
 * consultation beside the words, with two circular details and their fine
 * wave between the two paragraphs.
 *
 * In the markup: the words (eyebrow, heading, both paragraphs), the main
 * photograph, then the details. That is the order on phones and upright
 * tablets. Wide screens lay the photograph on the left and set the
 * details between the two paragraphs on the right, by grid placement
 * alone (about-page.css): nothing is written twice.
 *
 * Three entrances, each once, as it comes into view (useTrialReveal): the
 * words, the main photograph (the hero's soft unveiling) and the details
 * with their wave. With reduced motion, or without the script, everything
 * is simply there.
 */
function ScalpImaging() {
  const { eyebrow, heading, paragraphs, photos } = page.imaging;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(photoRef);
  useTrialReveal(detailsRef);

  return (
    <section ref={sectionRef} className="abt-section abt-lens-section" aria-labelledby={id}>
      <div className="abt-observe">
        <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} />
        <Photo
          photo={photos.main}
          sizes={SIZES.lensMain}
          className="abt-lens-main"
          figureRef={photoRef}
        />
        <Details details={photos.details} blockRef={detailsRef} />
      </div>
    </section>
  );
}

/**
 * At the basin, The Art of Touch: the words beside one large photograph.
 * In the markup the words, then the photograph, then the text link: the
 * order on phones. Wide screens set the words and the link in the left
 * column and the photograph in the right (about-page.css).
 *
 * The still life above the words is decoration (hidden from assistive
 * technology). Two
 * entrances, each once, as it comes into view (useTrialReveal): the words
 * and the link, and the photograph (the hero's soft unveiling). With
 * reduced motion, or without the script, everything is simply there.
 */
function Basin() {
  const { eyebrow, heading, paragraphs, link, photo, botanical } = page.basin;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(photoRef);
  return (
    <section ref={sectionRef} className="abt-section abt-basin" aria-labelledby={id}>
      <div className="abt-touch">
        <Botanical image={botanical} sizes={SIZES.botanicalBowls} className="abt-basin-botanical" />
        <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={paragraphs} />
        <Photo photo={photo} sizes={SIZES.basin} className="abt-basin-photo" figureRef={photoRef} />
        <div className="abt-actions">
          <a className="session-detail-link" {...linkProps(link.href)}>
            {link.label} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * The invitation, A Place for Yourself: the page's close before the Final
 * Ritual, echoing the hero. The words are centred (phones: on the left
 * axis); the photograph is the Orchard storefront as a panorama; beneath
 * it the invitation and two links, the outlined button to the outlets and
 * a text link to the first visit. No booking action here: the closing
 * trials that follow have it.
 *
 * Three entrances, each once, as it comes into view (useTrialReveal): the
 * words, the photograph (the hero's soft unveiling) and the invitation
 * with its links. With reduced motion, or without the script, everything
 * is simply there.
 */
function Meet() {
  const { eyebrow, heading, intro, welcome, primary, secondary, photo } = page.meet;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  const inviteRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(photoRef);
  useTrialReveal(inviteRef);
  return (
    <section ref={sectionRef} className="abt-section abt-meet" aria-labelledby={id}>
      <Copy id={id} eyebrow={eyebrow} heading={heading} paragraphs={[intro]} />
      <Photo photo={photo} sizes={SIZES.meet} className="abt-meet-photo" figureRef={photoRef} />
      <div className="abt-meet-invite" ref={inviteRef}>
        <p className="abt-body abt-meet-welcome">{welcome}</p>
        <div className="abt-meet-actions">
          <a className="arrange-button arrange-button--outline" {...linkProps(primary.href)}>
            {primary.label} <Arrow />
          </a>
          <a className="session-detail-link" {...linkProps(secondary.href)}>
            {secondary.label} <Arrow />
          </a>
        </div>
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

        {/* Philosophy */}
        <Philosophy />

        {/* At the basin */}
        <Basin />

        {/* Scalp imaging */}
        <ScalpImaging />

        {/* Invitation */}
        <Meet />

        {/* The homepage's close (the owner, 11 December 2026): its three
            trials, each with its booking action; with the footer beneath
            it, one continuous green ground (OrchardTrials.tsx). */}
        <OrchardTrials />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
