/* ---------------------------------------------------------------------------
 * The outlet pages: /locations/landmark-orchard/ (P1-07) and
 * /locations/one-holland-village/ (P1-08), one layout for both.
 *
 *   1. The opening (PageHero): status, H1, paragraph, address, action.
 *   2. The outlet's photographs: the homepage gallery's, in a row that
 *      scrolls sideways, each with its label.
 *   3. Orchard: "Which sessions can I request here?", the homepage's trial
 *      collection, on natural sand.
 *      Holland Village: "Where is KOMO Holland Village?", beside the street
 *      map, on linen.
 *   4. Getting here, on ivory under the soft leaf ground (the homepage's
 *      Botanical Veil): one card per mode of travel, and "Get directions"
 *      (Orchard: beside the street map).
 *   5. The closing sections, on botanical mist (Arrange your visit's
 *      colour): Before you travel; Holland Village also "Which outlet can I
 *      visit today?".
 *   The street map always carries the building in a circle and the address.
 *   The bands ease into one another (the homepage's tonal transitions,
 *   KOMO_COLOUR_STYLE_GUIDE.md section 6).
 *   Then the homepage's closing invitation and footer.
 *
 * Copy: src/content/outletPages.ts. Styles: src/styles/outlet-page.css
 * (with the directory's, locations-page.css).
 * ------------------------------------------------------------------------- */
import { useRef } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import { PageHero } from "@/components/PageHero";
import { Pin } from "@/components/Pin";
import { TravelIcon } from "@/components/TravelIcon";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import type { ImageSlot } from "@/content/images";
import {
  type Cta,
  type OutletPageCopy,
  type OutletSection,
  orchardSessions,
} from "@/content/outletPages";
import { linkProps } from "@/content/routes";
import { mediaColor, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** Drawn widths (outlet-page.css). */
const GALLERY_SIZES = "(max-width: 860px) 78vw, 420px";
const SIDE_SIZES = "(max-width: 860px) 100vw, 50vw";
const TRIAL_SIZES = "(max-width: 860px) 280px, (max-width: 1280px) 28vw, 340px";

function Photo({
  image,
  sizes,
  focus,
  className,
}: {
  image: ImageSlot;
  sizes: string;
  focus?: string;
  className: string;
}) {
  return (
    <div className={className} style={{ backgroundColor: mediaColor(image.src) }}>
      <img
        {...responsive(image.src, sizes)}
        alt={image.alt}
        style={focus ? { objectPosition: focus } : undefined}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

/** A section's actions: the first filled, the rest as text links. */
function Actions({ actions }: { actions: Cta[] }) {
  return (
    <div className="op-actions">
      {actions.map((action, i) => (
        <a
          key={action.href}
          className={i === 0 ? "session-request" : "session-detail-link"}
          {...linkProps(action.href)}
        >
          {action.label} <Arrow />
        </a>
      ))}
    </div>
  );
}

function TextSection({
  section,
  photo,
  focus,
}: {
  section: OutletSection;
  photo?: ImageSlot;
  focus?: string;
}) {
  const headingId = `op-${section.id}-heading`;
  return (
    <section
      className="op-section op-split"
      id={section.id}
      aria-labelledby={headingId}
      data-photo={photo ? "" : undefined}
    >
      <div className="op-copy">
        <h2 className="loc-title" id={headingId}>
          {section.heading}
        </h2>
        {section.paragraphs.map((text) => (
          <p className="loc-lead" key={text}>
            {text}
          </p>
        ))}
        {section.actions ? <Actions actions={section.actions} /> : null}
      </div>
      {photo ? (
        <Photo image={photo} sizes={SIDE_SIZES} focus={focus} className="op-side-photo" />
      ) : null}
    </section>
  );
}

function Sessions() {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  return (
    <section
      className="op-section op-sessions trials-host"
      id={orchardSessions.id}
      ref={sectionRef}
      aria-labelledby="op-sessions-heading"
    >
      <h2 className="loc-title op-center" id="op-sessions-heading">
        {orchardSessions.heading}
      </h2>
      <TrialCollection items={orchardSessions.items} sizes={TRIAL_SIZES}>
        {(item) => (
          <>
            <p className="trials-duration">{item.duration}</p>
            <h3 className="trials-name">
              {item.nameLines[0]}
              <br />
              {item.nameLines[1]}
            </h3>
            <p className="trials-description">{item.description}</p>
            <p className="trials-price">
              <strong>{item.trialPrice}</strong>
              <span>{item.usualPrice}</span>
            </p>
            <div className="trials-action">
              <a
                className="arrange-button arrange-button--outline"
                {...linkProps(item.cta.href)}
              >
                {item.cta.label}
                <Arrow />
              </a>
            </div>
          </>
        )}
      </TrialCollection>
    </section>
  );
}

export function OutletPage({ page }: { page: OutletPageCopy }) {
  const { hero, gallery, where, gettingHere } = page;
  const directions = (
    <a className="session-detail-link" href={page.directions.href} target="_blank" rel="noreferrer">
      <Pin />
      {page.directions.label} <Arrow />
    </a>
  );
  // The street map; under it the building in a circle, overlapping the
  // map's foot, and the address beside it.
  const map = (
    <figure className="op-map">
      <Photo image={page.map} sizes={SIDE_SIZES} className="op-map-photo" />
      <figcaption className="op-map-place">
        <Photo
          image={page.building.image}
          sizes="140px"
          focus={page.building.focus}
          className="op-map-building"
        />
        <span className="op-map-address">
          <strong>{page.address.name}</strong>
          {page.address.line}
        </span>
      </figcaption>
    </figure>
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="loc op">
        {/* 1. The opening */}
        <PageHero
          id="op-h1"
          eyebrow={hero.eyebrow}
          title={hero.h1}
          lead={hero.lead}
          note={hero.note}
          image={hero.image}
          focus={hero.focus}
        >
          <a className="session-request" {...linkProps(hero.primary.href)}>
            {hero.primary.label} <Arrow />
          </a>
        </PageHero>

        {/* 2. The outlet's photographs */}
        <section className="op-gallery" aria-label={gallery.label}>
          <ul className="op-gallery-row">
            {gallery.photos.map(({ image, caption }) => (
              <li key={image.src}>
                <figure>
                  <Photo image={image} sizes={GALLERY_SIZES} className="op-gallery-photo" />
                  {caption ? <figcaption>{caption}</figcaption> : null}
                </figure>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Orchard: the sessions. Holland Village: where it will be. */}
        {where ? (
          <div className="op-band" data-tone="linen">
          <section className="op-section op-split" id={where.id} aria-labelledby="op-where-heading">
            <div className="op-copy">
              <h2 className="loc-title" id="op-where-heading">
                {where.heading}
              </h2>
              {where.paragraphs.map((text) => (
                <p className="loc-lead" key={text}>
                  {text}
                </p>
              ))}
              <div className="op-actions">{directions}</div>
            </div>
            {map}
          </section>
          </div>
        ) : (
          <div className="op-band" data-tone="sand">
            <Sessions />
          </div>
        )}

        {/* 4. Getting here: one card per mode of travel. Orchard keeps its
            street map beside the cards (two by two); Holland Village shows
            its map under "Where", so its four cards share one row. */}
        <div className="op-ground has-leaf-ground">
        <LeafGround image={8} />
        <section
          className={where ? "op-section op-getting-here" : "op-section op-split op-getting-here"}
          id={gettingHere.id}
          aria-labelledby="op-getting-here-heading"
        >
          <div className="op-copy">
            <h2 className="loc-title" id="op-getting-here-heading">
              {gettingHere.heading}
            </h2>
            <ul className="op-ways" data-cols={where ? 4 : 2}>
              {gettingHere.routes.map((route) => (
                <li className="op-way" key={route.by}>
                  <span className="op-way-icon">
                    <TravelIcon label={route.by} />
                  </span>
                  <h3 className="op-way-by">{route.by}</h3>
                  <p className="op-way-key">{route.key}</p>
                  {route.tags?.length ? (
                    <ul className="op-way-tags" aria-label={route.by.includes("bus") ? "Bus services" : undefined}>
                      {route.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="op-way-text">{route.text}</p>
                </li>
              ))}
            </ul>
            {where ? null : <div className="op-actions">{directions}</div>}
          </div>
          {where ? null : map}
        </section>
        </div>

        {/* 5. The closing sections */}
        <div className="op-band" data-tone="mist">
          {page.closing.map((section) => (
            <TextSection key={section.id} section={section} photo={section.photo} focus={section.focus} />
          ))}
        </div>

        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
