/* ---------------------------------------------------------------------------
 * /about/scalp-imaging/ (Phase 2 build pack, P2-11): How Scalp Imaging
 * Works. PRIVATE REVIEW (launch phase 3, src/content/launch.ts).
 *
 *   1. At the consultation: the concern articles' full-screen split hero
 *      (SplitHero.tsx, concern-pages.css), with a way back to /about/.
 *   2. From your parting to the screen: three captioned stills in order,
 *      on one fine sage line with a point for each (the concern articles'
 *      line). Phones: one beneath another, photograph then caption.
 *   3. What can an image tell me?: the words beside a circular screen
 *      detail (/about/'s motif), and the scope line beneath the paragraph
 *      on a fine rule, in plain text.
 *   4. Where the conversation goes next: a paragraph and a link on the
 *      homepage's closing ground (FinalRitual.tsx), the footer beneath it.
 *
 * Every link goes through the route registry (routes.ts, linkProps).
 *
 * Copy, photographs and links: src/content/scalpImagingPage.ts.
 * Styles: src/styles/scalp-imaging.css (.sim), on the concern articles'
 * own (src/styles/concern-pages.css, .shc).
 * ------------------------------------------------------------------------- */
import { useId, useRef, type CSSProperties } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { SplitHero } from "@/components/SplitHero";
import { useTrialReveal } from "@/components/TrialCollection";
import { linkProps } from "@/content/routes";
import { scalpImagingPage as page, type ImagingPhoto } from "@/content/scalpImagingPage";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** One still: 3:2, cropped about its focal point, closer with `zoom`. */
function Still({ photo }: { photo: ImagingPhoto }) {
  const { image, focus = "50% 50%", zoom = 1 } = photo;
  const entry = mediaEntry(image.src);
  // A third of the row on wide screens, the full width on phones; a closer
  // crop asks for a larger file by as much.
  const sizes = `(max-width: 860px) ${Math.round(100 * zoom)}vw, (orientation: portrait) and (max-width: 1100px) ${Math.round(100 * zoom)}vw, min(${Math.round(45 * zoom)}vw, ${Math.round(640 * zoom)}px)`;
  return (
    <figure
      className="sim-still"
      style={
        {
          backgroundColor: mediaColor(image.src),
          "--sim-focus": focus,
          "--sim-zoom": zoom,
        } as CSSProperties
      }
    >
      <img
        {...responsive(image.src, sizes)}
        width={entry?.width}
        height={entry?.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

/** 02: the three stills, in order. */
function Steps() {
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  useTrialReveal(ref);
  const { heading, items } = page.steps;
  return (
    <section ref={ref} className="sim-steps" aria-labelledby={id}>
      <div className="shc-wrap">
        <h2 className="shc-title" id={id}>
          {heading}
        </h2>
        <ol className="sim-steps-list" role="list">
          {items.map((item, index) => (
            <li key={item.id} className="sim-step" style={{ "--sim-step": index } as CSSProperties}>
              <Still photo={item.photo} />
              {/* One group at the mobile copy width. */}
              <div className="sim-step-words">
                <div className="shc-words">
                  <h3 className="shc-point-label">{item.title}</h3>
                  <p className="shc-point-text">{item.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** 03: what an image shows, and what it does not. */
function Reading() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useTrialReveal(ref);
  const { heading, paragraphs, scope, detail } = page.reading;
  const entry = mediaEntry(detail.src);
  return (
    <section className="sim-read" aria-labelledby={id}>
      <div ref={ref} className="shc-wrap sim-read-grid">
        <div className="sim-read-copy">
          <div className="shc-words">
            <h2 className="shc-title" id={id}>
              {heading}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="sim-read-text">
                {paragraph}
              </p>
            ))}
            <p className="sim-scope">{scope}</p>
          </div>
        </div>
        <figure className="sim-lens" style={{ backgroundColor: mediaColor(detail.src) }}>
          <img
            {...responsive(detail.src, "(max-width: 860px) 220px, 280px")}
            width={entry?.width}
            height={entry?.height}
            alt={detail.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}

export function ScalpImagingPage() {
  const { parent, hero, next } = page;
  const nextId = useId();
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="shc shc--article sim">
        {/* 01 At the consultation */}
        <SplitHero
          id="sim-h1"
          back={parent}
          eyebrow={hero.eyebrow}
          title={hero.h1}
          lead={hero.lead}
          photo={hero.photo}
        />

        <Steps />
        <Reading />

        {/* 04 Where the conversation goes next, on the homepage's closing
            ground; with the footer beneath it, one botanical ground. */}
        <FinalRitual labelledBy={nextId}>
          <h2
            className="ritual-heading ritual-step"
            id={nextId}
            style={{ "--step": 0 } as CSSProperties}
          >
            {next.heading}
          </h2>
          <p className="ritual-lead ritual-step" style={{ "--step": 1 } as CSSProperties}>
            {next.body}
          </p>
          <ul className="shc-next ritual-step" role="list" style={{ "--step": 2 } as CSSProperties}>
            {next.links.map((link) => (
              <li key={link.href}>
                <a className="ritual-link" {...linkProps(link.href)}>
                  <span>{link.label}</span> <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </FinalRitual>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
