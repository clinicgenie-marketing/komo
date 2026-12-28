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
 *   Philosophy   The Living Circle (V1.0, About Us V3.0, 02.03): the
 *                eyebrow, heading and paragraph centred with a KOMO
 *                branch beneath; round them the four pillars as circular
 *                portraits (Health upper left, Joy upper right, Beauty
 *                lower left, Vitality lower right), each with its name
 *                and one sentence beneath, on one fine elliptical line
 *                with a dot beside each portrait; then the original KOMO
 *                line and the brand line. Below 1200px: the words, the
 *                branch, the pillars two by two with a wave under each
 *                row, then the two lines.
 *   The KOMO approach (16 December 2026, in At the basin's place and
 *                layout): the words, three numbered steps, the scalp
 *                imaging note and the treatments link on the left; the
 *                basin photograph in a large organic shape on the right.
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
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import {
  archFor,
  CURVE_DOT,
  CURVE_HALO,
  TrialCollection,
  useTrialReveal,
} from "@/components/TrialCollection";
import {
  aboutPage as page,
  type AboutPhoto,
  type AboutPillar,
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

/** From a pillar's portrait down to its dot on the wave, in px. The names
    sit the same distance beneath the dot (about-page.css,
    .abt-pillar-words). */
const DOT_GAP = 24;

/** The Living Circle's line: how far from a portrait's edge its dot
    sits, in px. */
const ORBIT_DOT_GAP = 12;

// The waves here (under the pillars, under the two details) are the site's
// main curve with its dots (TrialCollection.tsx): this page's pillars are
// its model.

/** How wide each photograph is drawn, its crop included (about-page.css). */
const SIZES = {
  // Our story's leaf, about half the story's stage.
  storyLeaf: "(max-width: 860px) 50vw, min(24vw, 300px)",
  // A pillar's portrait: at most 224px round the Living Circle; half of
  // the gallery (at most 208px) where the pillars stand two by two.
  pillar: "(max-width: 1199px) min(42vw, 208px), 224px",
  // The hero's photograph, from edge to edge of the screen. It is 2.19:1:
  // tablets crop it to 2:1 (drawn about 1.1 times the screen's width) and
  // phones to 4:3 (about 1.65 times).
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
  // At the basin's shape: a 7:8 crop of a 2.19:1 photograph, so it is
  // drawn about 2.5 times its frame (some 0.8 of the inner width on
  // phones; at most some 530px beside the words).
  basin: "(max-width: 600px) 180vw, 1340px",
  // Its circle: about a quarter of the composition's width, a square crop
  // of a 4:3 photograph drawn three times closer.
  // At the basin. The large photograph: a tall arch (about 0.78:1) cut
  // from a 2.19:1 photograph, so it is drawn some 2.8 times its frame's
  // width (some 400px beside the words; on phones a 1.35:1 frame across
  // the inner width).
  scienceMain: "(max-width: 359px) 150vw, (max-width: 699px) 170vw, min(82vw, 1200px)",
  // The waterfall massage, upper right: a 1.25:1 photograph in a pebble of
  // about 1:1 (some 290px; on phones half the width).
  scienceObservation: "(max-width: 359px) 110vw, (max-width: 699px) 66vw, min(34vw, 440px)",
  // The massage: a round stone of a 1.83:1 photograph (some 210px).
  scienceProcess: "(max-width: 359px) 160vw, (max-width: 699px) 62vw, min(30vw, 400px)",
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

/** The Living Circle's line, in the gallery's own pixels: an ellipse
    through the centres of the four portraits, and a dot beside each. */
type Orbit = {
  width: number;
  height: number;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  dots: { x: number; y: number }[];
  portraits: { x: number; y: number; r: number }[];
};

/**
 * The circle through the four portraits' centres (two rows of two, set
 * symmetrically on its diagonals: the owner, 17 December 2026, in place
 * of the earlier wide ellipse), and the place of each dot: on the line,
 * ORBIT_DOT_GAP clear of its portrait, on the side towards the top (upper
 * portraits) or the foot (lower portraits) of the circle.
 */
function orbitFor(
  width: number,
  height: number,
  portraits: { x: number; y: number; r: number }[],
): Orbit | null {
  const cx = portraits.reduce((sum, { x }) => sum + x, 0) / portraits.length;
  const cy = portraits.reduce((sum, { y }) => sum + y, 0) / portraits.length;
  const dx = Math.abs(portraits[0].x - cx);
  const dy = Math.abs(portraits[0].y - cy);
  if (!dx || !dy) return null;
  const rx = Math.hypot(dx, dy);
  const ry = rx;
  const dots = portraits.map(({ x, y, r }) => {
    // Along the line from the portrait's centre towards the ellipse's top
    // or foot, to the first point clear of the portrait.
    let t = Math.atan2((y - cy) / ry, (x - cx) / rx);
    const goal = y < cy ? -Math.PI / 2 : Math.PI / 2;
    const step = x < cx === y < cy ? 0.002 : -0.002;
    let at = { x, y };
    for (let n = 0; n < 2000 && Math.abs(t - goal) > 0.002; n++) {
      t += step;
      at = { x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t) };
      if (Math.hypot(at.x - x, at.y - y) >= r + ORBIT_DOT_GAP) break;
    }
    return at;
  });
  return { width, height, cx, cy, rx, ry, dots, portraits };
}

/**
 * The four pillars: equal circular portraits, each with its name (an H3)
 * and one sentence on what it means here beneath it. In the markup they
 * are one list, in order: Health, Joy, Beauty, Vitality.
 *
 * Wide screens (the Living Circle, about-page.css): the list shares its
 * section's grid, so the portraits stand round the words (Health upper
 * left, Joy upper right, Beauty lower left, Vitality lower right), and
 * one fine ellipse runs through their centres, behind them, with a dot
 * beside each. Narrower screens: two by two, a fine wave beneath each row
 * with a dot exactly under each portrait (the trial collection's arch,
 * archFor), the line running on to both edges of the page.
 *
 * Both lines are drawn in the gallery's own pixels from the measured
 * places of the portraits, and measured again whenever the gallery or its
 * section changes size; which one is drawn follows the layout the styles
 * have chosen (the gallery is a grid only round the circle). They are
 * decoration (hidden from assistive technology). The names and sentences
 * are real text in the list.
 *
 * The portraits are not links: nothing here takes focus. Under a mouse a
 * portrait draws a little closer inside its circle and, on the wave, its
 * dot answers.
 */
function Pillars({
  pillars,
  stageRef,
}: {
  pillars: AboutPillar[];
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [waves, setWaves] = useState<Wave[]>([]);
  const [orbit, setOrbit] = useState<Orbit | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const stage = stageRef.current;
    if (!list || !stage) return;
    const section = list.closest<HTMLElement>(".abt-section");
    const measure = () => {
      const box = list.getBoundingClientRect();
      const photos = Array.from(list.querySelectorAll<HTMLElement>(".abt-pillar-photo"));
      if (!photos.length || !box.width) return;
      const rects = photos.map((photo) => photo.getBoundingClientRect());

      // Round the circle: one circle, and no waves.
      if (getComputedStyle(stage).display === "grid" && rects.length === 4) {
        setWaves([]);
        setOrbit(
          orbitFor(
            box.width,
            box.height,
            rects.map((rect) => ({
              x: rect.left - box.left + rect.width / 2,
              y: rect.top - box.top + rect.height / 2,
              r: rect.width / 2,
            })),
          ),
        );
        return;
      }

      // Two by two: a wave under each row. The section is the page's full
      // width: the line runs to its edges.
      const page = section?.getBoundingClientRect() ?? box;
      const bleed = {
        left: Math.max(0, Math.ceil(box.left - page.left)),
        right: Math.max(0, Math.ceil(page.right - box.right)),
      };
      const rows = new Map<number, { index: number; rect: DOMRect }[]>();
      rects.forEach((rect, index) => {
        const key = Math.round(rect.top - box.top);
        rows.set(key, [...(rows.get(key) ?? []), { index, rect }]);
      });
      setOrbit(null);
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
  }, [stageRef]);

  /** Where a pillar's dot is on its wave: its row, and how far along
      (0–1). Its dot arrives as the line reaches it. */
  const placeOf = (index: number) => {
    for (let row = 0; row < waves.length; row++) {
      const at = waves[row].pillars.indexOf(index);
      if (at >= 0) return { row, at: waves[row].arch.parts[at].at };
    }
    return { row: Math.floor(index / 2), at: ((index % 2) + 0.5) / 2 };
  };

  return (
    <div className="abt-pillars-stage" ref={stageRef}>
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
                {/* The name and sentence beneath say what the portrait stands
                    for: the picture itself is decoration (empty alt), and
                    no one's identity is described. */}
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
              <div className="abt-pillar-words">
                <h3 className="abt-pillar-name">{pillar.name}</h3>
                {pillar.description ? <p className="abt-pillar-text">{pillar.description}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>
      {orbit ? (
        <svg
          className="abt-orbit"
          viewBox={`0 0 ${orbit.width} ${orbit.height}`}
          width={orbit.width}
          height={orbit.height}
          aria-hidden="true"
          focusable="false"
        >
          {/* From its left end, over the top: Health, Joy, Vitality, Beauty. */}
          <path
            className="abt-orbit-line"
            pathLength={1}
            d={
              `M${orbit.cx - orbit.rx} ${orbit.cy}` +
              `A${orbit.rx} ${orbit.ry} 0 1 1 ${orbit.cx + orbit.rx} ${orbit.cy}` +
              `A${orbit.rx} ${orbit.ry} 0 1 1 ${orbit.cx - orbit.rx} ${orbit.cy}`
            }
          />
          {/* One arrowhead midway between each two portraits, all
              pointing clockwise: Health, Joy, Vitality, Beauty and round
              again (the owner, 21 December 2026). */}
          {[-90, 0, 90, 180].map((deg, index) => {
            const t = (deg * Math.PI) / 180;
            const x = orbit.cx + orbit.rx * Math.cos(t);
            const y = orbit.cy + orbit.ry * Math.sin(t);
            return (
              <g key={deg} transform={`translate(${x} ${y}) rotate(${deg + 90})`}>
                <path
                  className="abt-orbit-dot abt-orbit-arrow"
                  d="M-3.5 -5L3.5 0L-3.5 5"
                  style={{ "--i": index } as CSSProperties}
                />
              </g>
            );
          })}
        </svg>
      ) : null}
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
 * Philosophy, The Living Circle (V1.0, About Us V3.0, 02.03): one
 * composition on the cream. In the markup, and so for a screen reader
 * and on phones: the words (eyebrow, heading, paragraph) with a KOMO
 * branch beneath them, the four pillars in order (Health, Joy, Beauty,
 * Vitality), then the original KOMO line. Wide
 * screens set the words in the middle of the pillars by grid placement
 * alone (about-page.css): nothing is written twice.
 *
 * The branch is the site's own KOMO branch motif (Motif), decoration.
 *
 * Three entrances, each once, as it comes into view (useTrialReveal): the
 * words; the pillars from Health to Vitality, then their line and its
 * dots; the closing line (round the circle it follows the pillars' own
 * entrance). With reduced motion, or without the script, everything
 * is simply there.
 */
function Philosophy() {
  const { eyebrow, heading, paragraphs, pillars } = page.philosophy;
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  useTrialReveal(sectionRef);
  useTrialReveal(pillarsRef);
  return (
    <section ref={sectionRef} className="abt-section abt-philosophy" aria-labelledby={id}>
      <div className="abt-circle">
        <div className="abt-copy abt-circle-copy">
          {eyebrow ? <p className="hero-eyebrow abt-eyebrow">{eyebrow}</p> : null}
          <h2 className="abt-title" id={id}>
            {heading}
          </h2>
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="abt-body">
              <Text text={paragraph} />
            </p>
          ))}
          <Motif name="branch" className="abt-circle-branch" />
        </div>
        <Pillars pillars={pillars} stageRef={pillarsRef} />
      </div>
    </section>
  );
}

/** How far each picture drifts inside its stone as the gallery crosses
    the screen, in shares of its own height: the arch slowest, the round
    stone most, as if seen through water at different depths
    (about-page.css, --abt-drift). */
const SCIENCE_DEPTHS = { main: 0.022, observation: 0.03, process: 0.036 } as const;

/**
 * At the basin (the owner's copy, 16 December 2026; recomposed 24
 * December 2026: "a relax way for viewers to feel"): three photographs as
 * river stones in the page's own organic frames (the arch of Our story,
 * the pebble of The KOMO approach): the waterfall at the basin in a tall
 * arch on the left; upper right the waterfall massage in a pebble; lower
 * right the head massage in a round stone. No connecting line (the
 * owner, 24 December 2026: "remove connecting line"). Beside them (beneath on phones and
 * tablets) the eyebrow, heading, paragraphs and the Waterfall link.
 * The page's cream turns softly to pale sage behind the stones and back
 * (about-page.css).
 *
 * In the markup: eyebrow, heading, the three photographs in that order,
 * the paragraphs. The photographs are not links and nothing here takes
 * focus.
 *
 * Motion, all of it slow and none of it looping:
 *   - Entrances, each once, as it comes into view (useTrialReveal): the
 *     words rise; the stones surface one after another, out of a soft
 *     blur, settling as they rise; the paragraphs rise.
 *   - As the page scrolls, each picture drifts inside its stone, the arch
 *     slowest and the round stone most (SCIENCE_DEPTHS), so the three
 *     read as layers seen through water. The stones themselves stay still.
 * With reduced motion, or without the script, everything is simply there
 * and nothing drifts.
 */
function ScalpImaging() {
  const { eyebrow, heading, paragraphs, link, photos } = page.imaging;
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
          {(["main", "observation", "process"] as const).map((key) => (
            <div
              key={key}
              className={`abt-science-stone abt-science-stone-${key}`}
              style={{ "--abt-depth": SCIENCE_DEPTHS[key] } as CSSProperties}
            >
              <Photo
                photo={photos[key]}
                sizes={
                  key === "main"
                    ? SIZES.scienceMain
                    : key === "observation"
                      ? SIZES.scienceObservation
                      : SIZES.scienceProcess
                }
                className={`abt-science-photo abt-science-${key}`}
              />
            </div>
          ))}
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
