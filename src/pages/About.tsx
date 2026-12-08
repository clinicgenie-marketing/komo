/* ---------------------------------------------------------------------------
 * /about/ — About KOMO (P002, Phase 02).
 *
 * An editorial page in P002's order: the opening (H1, short introduction,
 * the outlet photograph), "Time for your scalp, your hair and yourself",
 * three reasons for visiting, the scalp image scope panel, and the closing
 * visit action. Header and footer are the homepage's.
 *
 * F08: the verified local-experience module follows the introduction. It
 * renders only when its content is supplied (src/content/aboutPage.ts).
 *
 * Copy and links: src/content/aboutPage.ts.
 * Styles: src/styles/about-page.css.
 * ------------------------------------------------------------------------- */
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { HarmonyComposition } from "@/components/HarmonyComposition";
import { LeafGround } from "@/components/LeafGround";
import { aboutPage as page } from "@/content/aboutPage";
import { linkProps } from "@/content/routes";
import { mediaColor, responsive } from "@/lib/media";
import { PageHero } from "@/components/PageHero";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** How wide each photograph is drawn (about-page.css). */
const COLUMN_SIZES = "(max-width: 860px) 100vw, 480px";

export function AboutPage() {
  const local = page.time.localExperience;
  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="abt">
        {/* Opening */}
        <PageHero
          id="abt-h1"
          title={page.h1}
          lead={page.opening.intro}
          image={page.opening.photo}
          focus="50% 46%"
          caption={page.opening.caption}
        />

        {/* 1. Time for your scalp, your hair and yourself */}
        <section className="abt-section abt-split" aria-labelledby="abt-time-heading">
          <h2 className="abt-title" id="abt-time-heading">
            {page.time.heading}
          </h2>
          <div className="abt-split-body">
            <p className="abt-lead">{page.time.body}</p>
          </div>

          {/* F08 INSERTION POINT: the actual KOMO experience. One verified
              detail about the local experience, with a documented photograph
              and factual caption where supplied. Nothing is shown until the
              content owner supplies it (aboutPage.time.localExperience). */}
          {local ? (
            <div className="abt-local">
              {local.photo ? (
                <figure>
                  <div
                    className="abt-photo abt-local-photo"
                    style={{ backgroundColor: mediaColor(local.photo.src) }}
                  >
                    <img
                      {...responsive(local.photo.src, COLUMN_SIZES)}
                      alt={local.photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  {local.caption ? (
                    <figcaption className="abt-caption">{local.caption}</figcaption>
                  ) : null}
                </figure>
              ) : null}
              <div className="abt-local-text">
                {local.heading ? <h3 className="abt-local-heading">{local.heading}</h3> : null}
                <p className="abt-lead">{local.body}</p>
              </div>
            </div>
          ) : null}
        </section>

        {/* 2. Three purposes within one menu: the Harmony Composition */}
        <HarmonyComposition
          eyebrow={page.purposes.eyebrow}
          heading={page.purposes.heading}
          items={page.purposes.items.map((item) => ({
            id: item.reason,
            image: { src: item.image.src, alt: item.image.alt, focalPosition: item.focus },
            heading: item.reason,
            description: item.body,
          }))}
          supportingText={page.purposes.closing}
          cta={page.purposes.link}
        />

        {/* 3. Understanding scalp images: the scope panel */}
        <section className="abt-section" aria-labelledby="abt-imaging-heading">
          <div className="abt-scope">
            <div
              className="abt-photo abt-scope-photo"
              style={{ backgroundColor: mediaColor(page.imaging.photo.src) }}
            >
              <img
                {...responsive(page.imaging.photo.src, COLUMN_SIZES)}
                alt={page.imaging.photo.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="abt-scope-text">
              <h2 className="abt-title" id="abt-imaging-heading">
                {page.imaging.heading}
              </h2>
              {page.imaging.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Meet KOMO in person */}
        <section className="abt-meet has-leaf-ground" aria-labelledby="abt-meet-heading">
          <LeafGround image={7} />
          <div className="abt-meet-inner">
            <h2 className="abt-title" id="abt-meet-heading">
              {page.meet.heading}
            </h2>
            <p className="abt-lead">{page.meet.body}</p>
            <a className="session-request" {...linkProps(page.meet.primary.href)}>
              {page.meet.primary.label} <Arrow />
            </a>
            <ul className="abt-meet-links">
              {page.meet.links.map((link) => (
                <li key={link.label}>
                  <a className="session-detail-link" {...linkProps(link.href)}>
                    {link.label} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
