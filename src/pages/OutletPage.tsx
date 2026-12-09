/* ---------------------------------------------------------------------------
 * The outlet pages: /locations/landmark-orchard/ (P1-07) and
 * /locations/one-holland-village/ (P1-08), one layout for both.
 *
 *   1. The opening (SplitHero, the treatment pages' hero): a way back to
 *      Locations, status, H1, paragraph, address, action.
 *   2. The outlet's photographs: the homepage's viewer (src/sections/
 *      Outlets.tsx, `only`), without the outlet names, curve or address.
 *      Under the soft leaf ground (the homepage's Botanical Veil, the
 *      page's only one).
 *   3. Orchard only: "Which sessions can I request here?", the homepage's
 *      trial collection, on natural sand.
 *   4. Getting here, one section on the ivory: the building in a circle
 *      before the heading, the address and "Get directions", then one card
 *      per mode of travel beside the street map.
 *   5. Holland Village: "Which outlet can I visit today?", on the ivory:
 *      LANDMARK Orchard large, three photographs inside it beneath.
 *   6. Before you travel, in the homepage's closing invitation (the green,
 *      FinalRitual) in place of its own words.
 *   Section grounds are flat colours: no gradients (the owner, 8 December
 *   2026); the leaves are the only soft edge.
 *   Then the footer.
 *
 * Copy: src/content/outletPages.ts. Styles: src/styles/outlet-page.css
 * (with the directory's, locations-page.css).
 * ------------------------------------------------------------------------- */
import { useRef, useState } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import { SplitHero } from "@/components/SplitHero";
import { Pin } from "@/components/Pin";
import { TravelIcon, travelMode } from "@/components/TravelIcon";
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
import { Outlets } from "@/sections/Outlets";
import { SiteHeader } from "@/sections/SiteHeader";
import { fill, ui } from "@/content/ui";

/** The hero's way back, as the treatment pages' "Back to Treatments". */
const LOCATIONS_BACK = { label: ui.locations.back, href: "/locations/" };

/** Drawn widths (outlet-page.css). */
const SIDE_SIZES = "(max-width: 860px) 100vw, 50vw";
const THUMB_SIZES = "(max-width: 860px) 33vw, 17vw";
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

/** A main photograph with smaller ones beneath. Choosing a small one swaps
    it with the main one, so every photograph can be seen large and the row
    always holds the rest. `focus` frames the first main photograph only. */
function SideGallery({
  photo,
  focus,
  photos,
}: {
  photo: ImageSlot;
  focus?: string;
  photos: ImageSlot[];
}) {
  const [order, setOrder] = useState<ImageSlot[]>(() => [photo, ...photos]);
  // Once a photograph has been chosen, the section's entrance never replays
  // on the swapped photographs (outlet-page.css).
  const [touched, setTouched] = useState(false);
  const [main, ...rest] = order;
  const show = (image: ImageSlot) => {
    setTouched(true);
    setOrder((current) => {
      const i = current.indexOf(image);
      const next = [...current];
      [next[0], next[i]] = [next[i], next[0]];
      return next;
    });
  };
  return (
    <div className="op-side-gallery" data-touched={touched ? "" : undefined}>
      <Photo
        key={main.src}
        image={main}
        sizes={SIDE_SIZES}
        focus={main === photo ? focus : undefined}
        className="op-side-photo op-side-main"
      />
      <div className="op-side-thumbs">
        {rest.map((image) => (
          <button
            type="button"
            key={image.src}
            className="op-side-choice"
            onClick={() => show(image)}
            aria-label={fill(ui.locations.showLarger, { alt: image.alt })}
          >
            <Photo
              image={image}
              sizes={THUMB_SIZES}
              focus={image === photo ? focus : undefined}
              className="op-side-thumb"
            />
          </button>
        ))}
      </div>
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
  photos,
}: {
  section: OutletSection;
  photo?: ImageSlot;
  focus?: string;
  photos?: ImageSlot[];
}) {
  const headingId = `op-${section.id}-heading`;
  // Entrance, once (outlet-page.css): the words rise in turn, the
  // photographs settle beside them.
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  return (
    <section
      ref={sectionRef}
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
        {section.offers?.length ? (
          <ul className="loc-offers">
            {section.offers.map((offer) => (
              <li key={offer.label}>
                <a className="loc-offer" {...linkProps(offer.href)}>
                  <span className="loc-offer-price">{offer.price}</span>
                  <span className="loc-offer-label">
                    {offer.label} <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {section.actions ? <Actions actions={section.actions} /> : null}
      </div>
      {photo && photos?.length ? (
        <SideGallery photo={photo} focus={focus} photos={photos} />
      ) : photo ? (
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
            <h3 className="trials-name">
              {item.nameLines[0]}
              <br />
              {item.nameLines[1]}
            </h3>
            <p className="trials-description">{item.description}</p>
            {/* The offer, as the homepage sets it (OrchardTrials.tsx): the
                trial price large, "first visit" beside it; the usual price
                and the length beneath. */}
            <div className="trials-price trials-offer">
              <p className="trials-offer-main">
                <strong>{item.trialPrice.split(" ")[0]}</strong>
                <span>{ui.firstVisitPrice}</span>
              </p>
              <p className="trials-offer-usual">
                {item.usualPrice} · {item.duration.replace(/\bmin$/, "minutes")}
              </p>
            </div>
            <div className="trials-action">
              <a className="arrange-button arrange-button--outline" {...linkProps(item.cta.href)}>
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
  const { hero, gettingHere } = page;
  const hollandVillage = page.outletId === "hollandVillage";
  // Before you travel closes the page in the green invitation; any other
  // closing section keeps its place on the mist.
  const travel = page.closing.find((section) => section.id === "before-you-travel");
  const others = page.closing.filter((section) => section !== travel);
  // Getting here enters in two beats as it comes into view (once; never
  // with reduced motion): the heading, address and map, then the four
  // travel cards in turn (outlet-page.css).
  const gettingTopRef = useRef<HTMLDivElement>(null);
  const waysRef = useRef<HTMLUListElement>(null);
  useTrialReveal(gettingTopRef);
  useTrialReveal(waysRef);
  const directions = (
    <a className="session-detail-link" href={page.directions.href} target="_blank" rel="noreferrer">
      <Pin />
      {page.directions.label} <Arrow />
    </a>
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="loc op">
        {/* 1. The opening: the treatment pages' split hero (SplitHero.tsx),
            its way back to the Locations page above the eyebrow. */}
        <SplitHero
          id="op-h1"
          eyebrow={hero.eyebrow}
          title={hero.h1}
          lead={hero.lead}
          note={hero.note}
          back={LOCATIONS_BACK}
          photo={{ image: hero.image, focus: hero.focus }}
        >
          <a className="session-request" {...linkProps(hero.primary.href)}>
            {hero.primary.label} <Arrow />
          </a>
        </SplitHero>

        {/* 2. The outlet's photographs, under the soft leaf ground (the
            page's one): the homepage's viewer (Find your KOMO) for this
            outlet alone, just the photographs: one large photograph playing
            on its own, the glass dock of thumbnails beneath, full screen from
            the corner button. */}
        {/* Orchard: on the light cream, running into the sessions below.
            Holland Village: on the ivory under the soft leaves (leaf-ground-08,
            fronds from the top left). */}
        <div
          className={hollandVillage ? "op-ground has-leaf-ground" : "op-band op-ground"}
          data-tone={hollandVillage ? undefined : "cream"}
        >
          {hollandVillage ? <LeafGround image={8} /> : null}
          <Outlets only={page.outletId} />
        </div>

        {/* 3. Orchard: the sessions, on the light cream. */}
        {page.outletId === "orchard" ? (
          <div className="op-band" data-tone="cream">
            <Sessions />
          </div>
        ) : null}

        {/* 4. Getting here, one section: the building in a circle before the
            heading, the address and the directions link, with the street map
            beside them, then one card per mode of travel. */}
        <div
          className="op-getting-ground has-leaf-ground"
          // Holland Village: the top left leaves are the photographs' above,
          // so here only the bottom right fronds show.
          data-leaves={hollandVillage ? "bottom" : undefined}
        >
          <LeafGround image={3} />
          <section
            className="op-section op-getting-here"
            id={gettingHere.id}
            aria-labelledby="op-getting-here-heading"
          >
            <div className="op-getting-top" ref={gettingTopRef}>
              <div className="op-getting-intro">
                <div className="op-getting-head">
                  <Photo
                    image={page.building.image}
                    sizes="120px"
                    focus={page.building.focus}
                    className="op-head-building"
                  />
                  <h2 className="loc-title" id="op-getting-here-heading">
                    {gettingHere.heading}
                  </h2>
                </div>
                <p className="loc-lead op-getting-lead">{gettingHere.lead}</p>
                <div className="op-actions op-getting-actions">{directions}</div>
              </div>
              <figure className="op-map">
                <Photo image={page.map} sizes={SIDE_SIZES} className="op-map-photo" />
              </figure>
            </div>
            <ul className="op-ways" ref={waysRef}>
              {gettingHere.routes.map((route) => (
                <li className="op-way" key={route.by}>
                  <span className="op-way-icon">
                    <TravelIcon label={route.by} />
                  </span>
                  <h3 className="op-way-by">{route.by}</h3>
                  <p className="op-way-key">{route.key}</p>
                  {route.tags?.length ? (
                    <ul
                      className="op-way-tags"
                      aria-label={travelMode(route.by) === "bus" ? ui.locations.busServices : undefined}
                    >
                      {route.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
                  <p className="op-way-text">{route.text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 5. Holland Village: "Which outlet can I visit today?", on the
            plain ivory of the homepage. */}
        {others.map((section) => (
          <TextSection
            key={section.id}
            section={section}
            photo={section.photo}
            focus={section.focus}
            photos={section.photos}
          />
        ))}

        {/* 6. Before you travel, as the homepage's closing invitation (its
            words in place of "Let everything else wait a little"); with the
            footer beneath it, one continuous botanical ground
            (FinalRitual.tsx). */}
        <FinalRitual
          invitation={
            // This branch's FinalRitual words (body, cta, link); hero-music's
            // were lead and actions.
            travel?.actions?.length
              ? {
                  heading: [travel.heading],
                  body: travel.paragraphs,
                  cta: travel.actions[0],
                  link: travel.actions[1],
                }
              : undefined
          }
        />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
