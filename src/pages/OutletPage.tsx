/* ---------------------------------------------------------------------------
 * The outlet pages: /locations/landmark-orchard/ (P1-07) and
 * /locations/one-holland-village/ (P1-08), one layout for both.
 *
 *   1. The opening (SplitHero, the treatment pages' hero): a way back to
 *      Locations, status, H1, paragraph, action; at its lower right corner
 *      the building in a large circle, running off the screen's edge and
 *      down into the next section, with the address in a glass box on its
 *      edge (the owner's drawing, 11 December 2026). Phones: the building
 *      small beside the address, in the copy.
 *   2. The building's photograph, then the field guide's notes: the address
 *      and the opening hours.
 *   3. The field guide's note: the way in ("Inside LANDMARK Orchard").
 *   4. The outlet's photographs: the homepage's viewer (src/sections/
 *      Outlets.tsx, `bare`), without the outlet names, curve or address.
 *   5. Getting here ("Your journey to KOMO"; the field guide's "from the
 *      MRT"): the Arrival Journey, or the building in a circle before the
 *      heading, the address and "Get directions" beside the street map,
 *      then one card per mode of travel.
 *   6. The field guide's notes: bus, taxi or car.
 *   7. The planning questions (FaqSection).
 *   8. What guests say: the Google reviews by outlet (LocationReviews).
 *   9. "What would you like from your first visit?": the homepage's trial
 *      section (OrchardTrials), its terms line beneath the cards.
 *  10. The homepage's "The KOMO experience" (CareJourney.tsx): the six
 *      steps of a visit, one photograph each, moved by the scroll. In
 *      place of the step inside, The Quiet Sanctuary; that section
 *      (QuietSanctuary.tsx) and its copy (`sanctuary`, outletPages.ts)
 *      are kept, not shown.
 *  11. "Ready to visit" (Before you travel on the Chinese site), in the
 *      homepage's closing invitation (the green, FinalRitual) in place of
 *      its own words.
 *   Then the footer.
 *
 * The order began as the Phase 1 field guide's (18 December 2026, W15 and
 * W16). On 28 December 2026 the owner moved the way in and the photographs
 * up to follow the address, and the reviews and offers down to follow the
 * questions. The guide's short sections are rows of notes
 * (src/components/LocationNotes.tsx), as tall as their words. They are
 * English only: the Chinese site has the same order without them, and the
 * earlier words. Before the guide, One Holland Village's page was the
 * template (the owner, 11 December 2026); it still is for both pages.
 * As the individual treatment pages (IndividualTreatment.tsx): one continuous ivory canvas from the hero to
 * the closing invitation. No section has a gradient, a tinted band or a
 * leaf ground, and on wide screens every section, the hero included, is one
 * screen tall (outlet-page.css, --op-screen).
 *
 * Copy: src/content/outletPages.ts. Styles: src/styles/outlet-page.css
 * (with the directory's, locations-page.css).
 * ------------------------------------------------------------------------- */
import { TrialTime } from "@/components/TrialTime";
import { TrialName } from "@/components/TrialName";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LocationNotes } from "@/components/LocationNotes";
import { FaqSection } from "@/sections/GuideParts";
import { faqs } from "@/content/faqs";
import "@/styles/considered-care.css";

/* The leaf ground of First Visit's questions (the homepage concern
   section's, src/sections/Concerns.tsx; the owner, 21 December 2026). */
const FAQ_GROUND = "/images/backgrounds/leaf-ground-08-komo.png";
import { LocationReviews } from "@/sections/LocationReviews";
import { SplitHero } from "@/components/SplitHero";
import { Pin } from "@/components/Pin";
import { TravelIcon, travelMode } from "@/components/TravelIcon";
import { TrialCollection, useTrialReveal } from "@/components/TrialCollection";
import type { ImageSlot } from "@/content/images";
import {
  type Cta,
  type OutletPageCopy,
  type OutletSection,
  type OutletSessions,
} from "@/content/outletPages";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";
import { ArrivalJourney } from "@/sections/ArrivalJourney";
import { CareJourney } from "@/sections/CareJourney";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { Outlets } from "@/sections/Outlets";
import { OrchardTrials } from "@/sections/OrchardTrials";
// The outlets' names with their addresses, as the homepage sets them.
import "@/styles/find-komo.css";
import { SiteHeader } from "@/sections/SiteHeader";
import { fill, ui } from "@/content/ui";
import { SHOW_USUAL_PRICES } from "@/content/orchardTrials";

/** The hero's way back, as the treatment pages' "Back to Treatments". */
const LOCATIONS_BACK = { label: ui.locations.back, href: "/locations/" };

/** The arrival maps are drawn from OpenStreetMap's street data: its
    licence asks for this credit wherever they are shown. Words only, no
    link (head office, point 21, 31 December 2026: no links to other
    companies' own websites). */
const MAP_CREDIT = { label: "© OpenStreetMap contributors, ODbL" };

/** Drawn widths (outlet-page.css). */
const SIDE_SIZES = "(max-width: 860px) 100vw, 50vw";
const THUMB_SIZES = "(max-width: 860px) 33vw, 17vw";
const TRIAL_SIZES = "(max-width: 860px) 280px, (max-width: 1280px) 28vw, 340px";
/** The cursor's photograph: drawn up to about twice the circle's width
    (300px at most), so this covers it. */
const LANDMARK_SIZES = "800px";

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

/** Where the building's name sits in the cursor's circle (shares of the
    circle): a little above its centre. */
const LANDMARK_AT = { x: 0.5, y: 0.42 };

/** Where the hero's circle is the cursor: the wide composition, with a
    mouse or trackpad, motion allowed (outlet-page.css). */
const FOLLOW_WIDE = "(min-width: 861px) and (orientation: landscape), (min-width: 1101px)";
const FOLLOW_POINTER =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** The building as the hero's cursor (the owner, 11 December 2026): no
    resting place of its own. When the pointer comes over the hero the
    circle grows in beneath it, the arrow hidden, and trails it with a
    little lag, kept inside the hero; meeting an edge it squashes against
    it and wobbles back to round. Over a link or button it shrinks and
    steps aside, and the arrow returns, so the action stays clear. When the
    pointer leaves, it shrinks away. Clicks pass through it. */
function useLandmarkCursor(cornerRef: RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    const circle = enabled ? cornerRef.current : null;
    const hero = circle?.closest<HTMLElement>(".fvi");
    if (!circle || !hero) return;
    const wide = window.matchMedia(FOLLOW_WIDE);
    const fine = window.matchMedia(FOLLOW_POINTER);
    const allowed = () => wide.matches && fine.matches;

    let frame = 0;
    let last = 0;
    let inside = false;
    let overAction = false;
    let pointer = { x: 0, y: 0 };
    // The circle's centre (relative to the hero) and its scale (0: gone).
    let at: { x: number; y: number } | null = null;
    let grow = 0;
    // The squash: each axis's stretch from round, and its speed.
    const squash = { x: 0, y: 0, vx: 0, vy: 0 };
    // The circle's own speed (pixels a second), for the spring.
    const velocity = { x: 0, y: 0 };
    const pinned = { x: 0, y: 0 };

    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const box = hero.getBoundingClientRect();
      const full = circle.offsetWidth;
      // Over an action it steps aside, below and right of the arrow.
      const aside = overAction ? 30 : 0;
      const goal = { x: pointer.x - box.left + aside, y: pointer.y - box.top + aside };
      if (!at) {
        at = { ...goal };
        velocity.x = velocity.y = 0;
      }

      const before = { ...at };
      // The drag: a soft spring, so it glides after the pointer, a beat
      // behind, and settles with the faintest overshoot. Stepped in small
      // slices so a slow frame cannot throw it.
      for (let left = dt; left > 0; left -= 1 / 240) {
        const step = Math.min(left, 1 / 240);
        for (const axis of ["x", "y"] as const) {
          velocity[axis] += ((goal[axis] - at[axis]) * 70 - velocity[axis] * 14) * step;
          at[axis] += velocity[axis] * step;
        }
      }
      const goalGrow = inside ? (overAction ? 0.3 : 1) : 0;
      grow += (goalGrow - grow) * (1 - Math.exp(-dt * 9));

      // The walls: the hero's edges.
      const r = (full * grow) / 2;
      const walls = { x: [r, box.width - r], y: [r, box.height - r] } as const;
      for (const axis of ["x", "y"] as const) {
        const [low, high] = walls[axis];
        const wall = at[axis] < low ? -1 : at[axis] > high ? 1 : 0;
        if (wall && inside) {
          const speed = Math.abs(at[axis] - before[axis]) / dt;
          if (!pinned[axis] && speed > 60) {
            // Flattened against the wall, swelling along it.
            const amount = Math.min(0.28, 0.08 + speed / 5000);
            squash[axis] = -amount;
            squash[axis === "x" ? "y" : "x"] = amount * 0.6;
          }
          pinned[axis] = wall;
          at[axis] = wall < 0 ? low : high;
          if (Math.sign(velocity[axis]) === wall) velocity[axis] = 0;
        } else if (!wall || !inside) {
          pinned[axis] = 0;
        }
      }

      // The wobble back to round: a soft spring.
      for (const axis of ["x", "y"] as const) {
        const v = axis === "x" ? "vx" : "vy";
        squash[v] += (-420 * squash[axis] - 14 * squash[v]) * dt;
        squash[axis] += squash[v] * dt;
      }

      // Squashed against a wall, its edge stays on the wall.
      const shift = {
        x: pinned.x * r * -Math.min(0, squash.x),
        y: pinned.y * r * -Math.min(0, squash.y),
      };
      circle.style.translate = `${(at.x + shift.x - full / 2).toFixed(2)}px ${(at.y + shift.y - full / 2).toFixed(2)}px`;
      circle.style.scale = `${(grow * (1 + squash.x)).toFixed(4)} ${(grow * (1 + squash.y)).toFixed(4)}`;

      if (!inside && grow < 0.01) {
        circle.style.scale = "0";
        hero.removeAttribute("data-follow");
        at = null;
        grow = 0;
        frame = 0;
        last = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      if (!allowed() || event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      overAction = !!(event.target as Element).closest("a, button, [role='button']");
      hero.toggleAttribute("data-over-action", overAction);
      if (!inside) {
        inside = true;
        hero.setAttribute("data-follow", "");
      }
      run();
    };
    const leave = () => {
      if (!inside) return;
      inside = false;
      hero.removeAttribute("data-over-action");
      run();
    };
    const change = () => {
      if (!allowed()) leave();
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    wide.addEventListener("change", change);
    fine.addEventListener("change", change);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      wide.removeEventListener("change", change);
      fine.removeEventListener("change", change);
      cancelAnimationFrame(frame);
      circle.style.translate = "";
      circle.style.scale = "";
      hero.removeAttribute("data-follow");
      hero.removeAttribute("data-over-action");
    };
  }, [cornerRef, enabled]);
}

/** The hero's landmark on phones and upright tablets: the outlet's
    building, small, beside its address, in the copy (outlet-page.css). */
function Landmark({
  building,
  address,
}: {
  building: OutletPageCopy["building"];
  address?: string;
}) {
  const { image, focus } = building;
  return (
    <div className="op-landmark">
      <div className="op-landmark-photo" style={{ backgroundColor: mediaColor(image.src) }}>
        <img
          {...responsive(image.src, "96px")}
          alt={image.alt}
          style={{ objectPosition: focus }}
          // Only on phones and upright tablets is it shown and fetched.
          loading="lazy"
          decoding="async"
        />
      </div>
      {address ? (
        <p className="op-landmark-address">
          <Pin />
          <span>
            {/* A unit number ("#03-03A") never breaks at its hyphen. */}
            {address.split(/(#[\w-]+)/).map((part, index) =>
              index % 2 ? (
                <span className="op-landmark-unit" key={part}>
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </span>
        </p>
      ) : null}
    </div>
  );
}

/** On wide screens the building is the hero's cursor (useLandmarkCursor):
    a plain circle of the photograph, no border, shadow or address. The
    photograph is placed in it, not simply cropped: drawn `zoom` times the
    circle's height, with the point `hero` names (the building's name on
    its facade) brought to LANDMARK_AT, as far as the photograph's own
    edges allow. Decoration: the building is named in the words. */
function LandmarkCursor({ building }: { building: OutletPageCopy["building"] }) {
  const ref = useRef<HTMLDivElement>(null);
  useLandmarkCursor(ref, true);
  const { image, focus, hero } = building;
  const entry = mediaEntry(image.src);
  const zoom = hero?.zoom ?? 1;
  const height = zoom;
  const width = zoom * (entry ? entry.width / entry.height : 16 / 9);
  const within = (value: number, least: number) => Math.min(0, Math.max(least, value));
  const placed = hero
    ? ({
        "--op-lm-w": `${(width * 100).toFixed(1)}%`,
        "--op-lm-h": `${(height * 100).toFixed(1)}%`,
        "--op-lm-l": `${(within(LANDMARK_AT.x - hero.x * width, 1 - width) * 100).toFixed(1)}%`,
        "--op-lm-t": `${(within(LANDMARK_AT.y - hero.y * height, 1 - height) * 100).toFixed(1)}%`,
      } as CSSProperties)
    : undefined;
  return (
    <div
      ref={ref}
      className="op-cursor"
      aria-hidden="true"
      data-placed={hero ? "" : undefined}
      style={{ backgroundColor: mediaColor(image.src), ...placed }}
    >
      <img
        {...responsive(image.src, LANDMARK_SIZES)}
        alt=""
        style={{ objectPosition: focus }}
        loading="lazy"
        decoding="async"
        draggable={false}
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

function Sessions({ sessions }: { sessions: OutletSessions }) {
  const sectionRef = useRef<HTMLElement>(null);
  useTrialReveal(sectionRef);
  return (
    <section
      className="op-section op-sessions trials-host"
      id={sessions.id}
      ref={sectionRef}
      aria-labelledby="op-sessions-heading"
    >
      <h2 className="loc-title op-center" id="op-sessions-heading">
        {sessions.heading}
      </h2>
      <TrialCollection items={sessions.items} sizes={TRIAL_SIZES}>
        {(item) => (
          <>
            <h3 className="trials-name">
              <TrialName lines={item.nameLines} />
            </h3>
            <TrialTime duration={item.duration} />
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
                {SHOW_USUAL_PRICES && `${item.usualPrice} · `}{item.duration.replace(/\bmin$/, "minutes")}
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
  const { hero, gettingHere, notes } = page;
  // Before you travel closes the page in the green invitation; any other
  // closing section keeps its place on the ivory.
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
          title={hero.h1.replace(" | ", "\u00a0| ")}
          lead={hero.lead}
          back={LOCATIONS_BACK}
          aside={<Landmark building={page.building} address={hero.note} />}
          /* No building cursor over the hero (the owner, 21 December
             2026: "turn off the mouse becoming a round image"). */
          photo={{ image: hero.image, focus: hero.focus }}
        >
          <a className="session-request" {...linkProps(hero.primary.href)}>
            {hero.primary.label} <Arrow />
          </a>
        </SplitHero>

        {/* 2. The building, then the address and opening hours. */}
        {notes?.building ? (
          <div className="op-parts op-parts--reviews">
            {notes.building ? (
              <img
                className="op-building"
                {...responsive(notes.building.src, "(max-width: 860px) 92vw, 760px")}
                alt={notes.building.alt}
                loading="lazy"
                decoding="async"
              />
            ) : null}
          </div>
        ) : null}
        {notes ? <LocationNotes id="op-glance" notes={notes.glance} /> : null}

        {/* 3. The way in, right after the address and hours (the owner,
            28 December 2026). The first visit terms are under the offers. */}
        {notes ? (
          <LocationNotes
            id="op-visit"
            notes={notes.visit.filter((note) => note.id !== "op-first-visit-terms")}
          />
        ) : null}

        {/* 4. The outlet's photographs, close under "Inside LANDMARK
            Orchard" (the owner, 28 December 2026): the homepage's viewer
            (Find your KOMO) for this outlet alone, just the photographs: one large
            photograph playing on its own, the glass dock of thumbnails
            beneath, full screen from the corner button. */}
        <Outlets bare start={page.outletId} />

        {/* Any other paragraph section of the outlet's copy (none now). */}
        {others.map((section) => (
          <TextSection
            key={section.id}
            section={section}
            photo={section.photo}
            focus={section.focus}
            photos={section.photos}
          />
        ))}

        {/* 5. Getting here. With the outlet's Arrival Journey settings (One
            Holland Village): the Arrival Journey, its ways of travelling the
            outlet's own routes. Otherwise the earlier section: the building
            in a circle before the heading, the address and the directions
            link beside the street map, then one card per mode of travel. */}
        {page.arrival ? (
          <ArrivalJourney
            id={gettingHere.id}
            eyebrow={page.arrival.eyebrow}
            heading={gettingHere.heading}
            lead={gettingHere.lead}
            directions={page.directions}
            question={page.arrival.question}
            map={{
              image: page.arrival.map,
              credit: MAP_CREDIT,
              destination: page.arrival.destination,
              focus: page.arrival.focus,
            }}
            ways={gettingHere.routes.map((route) => ({
              id: travelMode(route.by) ?? route.by,
              label: route.label ?? route.by,
              by: route.by,
              heading: route.key,
              facts: route.facts ?? route.tags,
              text: [route.text],
              nav: route.nav,
              markers: route.markers,
              route: route.route,
            }))}
          />
        ) : (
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
                      aria-label={
                        travelMode(route.by) === "bus" ? ui.locations.busServices : undefined
                      }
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
        )}

        {/* 6. The field guide's: the other ways of arriving, and a question
            about timing. */}
        {notes ? <LocationNotes id="op-travel" notes={notes.travel} /> : null}

        {/* The field guide's "A closer look at your scalp" is not shown
            (the owner, 21 December 2026: out of place here). Its words stay
            in outletPages.ts. */}

        {/* 7. The field guide's timing questions, in the homepage's
            question list (the owner, 18 December 2026). */}
        <FaqSection
          block={page.outletId === "orchard" ? faqs.orchard : faqs.hollandVillage}
          className="op-faq"
          ground={FAQ_GROUND}
        />

        {/* 8. What guests say, together with the first visit offers, after
            the questions (the owner, 28 December 2026): the homepage's
            reviews by outlet (21 December 2026). */}
        {notes?.reviews ? <LocationReviews id={notes.reviews.id} /> : null}

        {/* 9. The trial sessions: on the English site the field guide's
            three offer cards, each to its treatment's page; on the Chinese
            site each request opens the visit form with this outlet chosen. */}
        {/* The homepage's own section (the owner, 28 December 2026:
            "follow main page ... consistency"); its terms line is beneath
            its cards, so the notes after it leave theirs out. */}
        <OrchardTrials closing={false} proof={false} anchor={page.sessions.id} />

        {/* 10. The homepage's "The KOMO experience" (CareJourney.tsx), the
            six steps of a visit, as it is there and on Your First Visit. */}
        <CareJourney />

        {/* 11. The closing: "Ready to visit" (the field guide's; Before you
            travel on the Chinese site), as the homepage's closing invitation
            (its words in place of "Let everything else wait a little"); with the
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

