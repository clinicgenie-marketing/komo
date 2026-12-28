import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import { komoLinks, komoOutlets, komoWorld, type KomoPlace } from "@/content/komoWorld";
import "@/styles/komo-globe.css";

/**
 * KOMO around the world (the owner, 21 December 2026): a dotted globe
 * (cobe, WebGL) with a pin on each country KOMO is in, after the owner's
 * map (green pins, the names fanned out on fine lines). Drag to turn it;
 * choose a country (its pin, its name or the buttons beneath) and the
 * globe turns to face it, its line shown beneath.
 *
 * The pins are ordinary elements laid over the canvas: cobe places one
 * empty anchor per marker (inside the wrapper it puts round the canvas, in
 * marker order) and lists the markers facing us in a style it adds to the
 * page (`--cobe-visible-<id>`); both are read after each frame.
 *
 * On first sight the globe turns from Brazil to Singapore; with reduced
 * motion it simply faces Singapore and turns at once.
 */

const RAD = Math.PI / 180;
const FIRST = "singapore";

/** The globe's turn (phi) and tilt (theta) that face a place. */
function anglesFor([lat, lon]: [number, number]) {
  return { phi: Math.PI - (lon * RAD - Math.PI / 2), theta: lat * RAD * 0.85 + 0.12 };
}

/** The turn nearest `from` that faces the same way as `to`. */
function nearest(from: number, to: number) {
  const turn = Math.PI * 2;
  return to + Math.round((from - to) / turn) * turn;
}

/** The site's colours, 0 to 1 (palette-ivory.css). */
const SOFT_CREAM: [number, number, number] = [254 / 255, 253 / 255, 249 / 255];
const WARM_IVORY: [number, number, number] = [253 / 255, 248 / 255, 238 / 255];
const GREY_SAGE: [number, number, number] = [142 / 255, 147 / 255, 139 / 255];
const GREEN: [number, number, number] = [39 / 255, 63 / 255, 49 / 255];

export function KomoGlobe({ className }: { className?: string }) {
  const { heading, lead, places } = komoWorld;
  /** Open outlets per country (those opening soon are listed, not counted). */
  const openCount = (id: string) => (komoOutlets[id] ?? []).filter((outlet) => !outlet.soon).length;
  const [active, setActive] = useState(FIRST);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const placeRefs = useRef<(HTMLDivElement | null)[]>([]);
  /** Set by the effect: turns the globe to face a place. */
  const turnTo = useRef<(place: KomoPlace) => void>(() => {});
  const headingId = "abt-globe-heading";

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const home = anglesFor(places.find((place) => place.id === FIRST)!.location);
    const away = anglesFor(places.find((place) => place.id === "brazil")!.location);
    const view = {
      phi: still ? home.phi : nearest(home.phi, away.phi) - Math.PI * 2,
      theta: still ? home.theta : away.theta,
      targetPhi: home.phi,
      targetTheta: home.theta,
      started: still,
      drag: null as null | { x: number; y: number; phi: number; theta: number; id: number },
      frame: 0,
      last: 0,
      size: 0,
      onScreen: false,
    };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // A little larger than the canvas's own fit, still whole and round.
    const SCALE = 1.12;
    const sizeOf = () => Math.max(1, Math.round(stage.clientWidth));
    view.size = sizeOf();
    stage.style.setProperty("--kg-s", String(view.size / 640));

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: view.size,
      height: view.size,
      phi: view.phi,
      theta: view.theta,
      dark: 0,
      diffuse: 1,
      shading: 0,
      scale: SCALE,
      mapSamples: 16000,
      mapBrightness: 2.2,
      mapColor: GREY_SAGE,
      mapFade: 0.4,
      // The globe's surface a shade warmer than the ground, so it reads as a sphere.
      baseColor: WARM_IVORY,
      markerColor: GREEN,
      glowColor: SOFT_CREAM,
      markers: places.map((place) => ({ location: place.location, size: 0.001, id: `komo-${place.id}` })),
    });
    // cobe's own style, listing the markers that face us.
    const visibleStyle = Array.from(document.head.querySelectorAll("style")).at(-1) ?? null;
    const wrapper = canvas.parentElement;

    const placePins = () => {
      if (!wrapper) return;
      const anchors = Array.from(wrapper.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement && child !== canvas,
      );
      const listed = visibleStyle?.textContent ?? "";
      places.forEach((place, index) => {
        const element = placeRefs.current[index];
        const anchor = anchors[index];
        if (!element || !anchor) return;
        element.style.left = anchor.style.left;
        element.style.top = anchor.style.top;
        const facing = !listed.includes("--cobe-visible") || listed.includes(`--cobe-visible-komo-${place.id}:`);
        element.toggleAttribute("data-hidden", !facing);
      });
    };

    const draw = () => {
      globe.update({ phi: view.phi, theta: view.theta });
      placePins();
    };

    const tick = (time: number) => {
      const step = view.last ? Math.min(64, time - view.last) : 16;
      view.last = time;
      let moving = Boolean(view.drag);
      if (!view.drag) {
        // Ease out: a fixed share of the way each moment.
        const ease = 1 - Math.pow(0.04, step / 1000);
        const dPhi = view.targetPhi - view.phi;
        const dTheta = view.targetTheta - view.theta;
        view.phi += dPhi * ease;
        view.theta += dTheta * ease;
        moving = Math.abs(dPhi) > 0.0005 || Math.abs(dTheta) > 0.0005;
        if (!moving) {
          view.phi = view.targetPhi;
          view.theta = view.targetTheta;
        }
      }
      draw();
      view.frame = moving && view.onScreen ? requestAnimationFrame(tick) : 0;
      if (!view.frame) view.last = 0;
    };
    const wake = () => {
      if (!view.frame && view.onScreen) view.frame = requestAnimationFrame(tick);
    };

    turnTo.current = (place) => {
      const angles = anglesFor(place.location);
      view.targetPhi = nearest(view.phi, angles.phi);
      view.targetTheta = angles.theta;
      view.started = true;
      if (still) {
        view.phi = view.targetPhi;
        view.theta = view.targetTheta;
        draw();
      } else wake();
    };

    // First sight: the turn from Brazil to Singapore.
    const seen = new IntersectionObserver(
      ([entry]) => {
        view.onScreen = entry.isIntersecting;
        if (entry.isIntersecting && entry.intersectionRatio > 0.2 && !view.started) view.started = true;
        if (view.onScreen && view.started) wake();
      },
      { threshold: [0, 0.2, 0.4] },
    );
    seen.observe(stage);

    // Drag to turn (sideways; up and down too with a mouse or pen).
    const onDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("button")) return;
      view.drag = { x: event.clientX, y: event.clientY, phi: view.phi, theta: view.theta, id: event.pointerId };
      view.started = true;
      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        // A pointer the page can't hold (rare): the drag still follows it.
      }
      stage.toggleAttribute("data-dragging", true);
      wake();
    };
    const onMove = (event: PointerEvent) => {
      const drag = view.drag;
      if (!drag || drag.id !== event.pointerId) return;
      const perPixel = Math.PI / view.size;
      view.phi = drag.phi + (event.clientX - drag.x) * perPixel;
      view.theta = Math.max(-0.7, Math.min(0.9, drag.theta + (event.clientY - drag.y) * perPixel * 0.6));
      view.targetPhi = view.phi;
      view.targetTheta = view.theta;
      wake();
    };
    const onUp = (event: PointerEvent) => {
      if (!view.drag || view.drag.id !== event.pointerId) return;
      view.drag = null;
      stage.toggleAttribute("data-dragging", false);
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    // As wide as its column; the globe redrawn to match.
    const resized = new ResizeObserver(() => {
      const size = sizeOf();
      if (size === view.size) return;
      view.size = size;
      stage.style.setProperty("--kg-s", String(size / 640));
      globe.update({ width: size, height: size });
      draw();
    });
    resized.observe(stage);

    draw();
    return () => {
      cancelAnimationFrame(view.frame);
      seen.disconnect();
      resized.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      globe.destroy();
    };
  }, [places]);

  const choose = (place: KomoPlace) => {
    setActive(place.id);
    turnTo.current(place);
  };
  const current = places.find((place) => place.id === active) ?? places[0];

  const outlets = komoOutlets[current.id] ?? [];
  const links = komoLinks[current.id] ?? [];
  const count = openCount(current.id);
  const soon = outlets.filter((outlet) => outlet.soon).length;
  const panelId = "abt-globe-panel";

  return (
    <section ref={sectionRef} className={["kg", className].filter(Boolean).join(" ")} aria-labelledby={headingId}>
      <div className="kg-inner">
        <div className="kg-stage" ref={stageRef}>
          <canvas ref={canvasRef} className="kg-canvas" aria-hidden="true" />
          {places.map((place, index) => {
            const [dx, dy] = place.label;
            return (
              <div
                key={place.id}
                ref={(element) => {
                  placeRefs.current[index] = element;
                }}
                className="kg-place"
                data-active={place.id === active ? "" : undefined}
                data-hidden=""
                style={
                  {
                    "--dx": dx,
                    "--dy": dy,
                    "--len": Math.hypot(dx, dy),
                    "--angle": `${Math.atan2(dy, dx)}rad`,
                  } as React.CSSProperties
                }
              >
                <span className="kg-leader" aria-hidden="true" />
                {/* The pin and the name answer a pointer; the buttons on the
                    right are the way in for a keyboard or a screen reader. */}
                <button type="button" className="kg-pin" tabIndex={-1} aria-hidden="true" onClick={() => choose(place)}>
                  <svg viewBox="0 0 24 30">
                    <path d="M12 29s-10-9.6-10-17a10 10 0 0 1 20 0c0 7.4-10 17-10 17Z" />
                    <circle cx="12" cy="12" r="4.2" />
                  </svg>
                </button>
                {/* The owner's map label: the country and its outlet count. */}
                <button type="button" className="kg-label" tabIndex={-1} aria-hidden="true" onClick={() => choose(place)}>
                  {place.name}
                  <span className="kg-label-count">{openCount(place.id)}</span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="kg-info">
          <div className="kg-head">
            <h2 className="abt-title" id={headingId}>
              {heading}
            </h2>
            <p className="abt-body">{lead}</p>
          </div>

          <ul className="kg-list">
            {places.map((place) => (
              <li key={place.id}>
                <button
                  type="button"
                  className="kg-chip"
                  aria-pressed={place.id === active}
                  aria-controls={panelId}
                  onClick={() => choose(place)}
                >
                  {place.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="kg-panel" id={panelId} aria-live="polite">
            <div className="kg-panel-head">
              <h3 className="kg-country">
                {current.name}
                {current.hq ? <span className="kg-hq">{komoWorld.hq}</span> : null}
              </h3>
              <p className="kg-count">
                {(count === 1 ? komoWorld.outlet : komoWorld.outlets).replace("{n}", String(count))}
                {soon ? komoWorld.soonCount.replace("{n}", String(soon)) : ""}
              </p>
              <p className="kg-cities">{current.cities}</p>
            </div>

            <ul className="kg-outlets">
              {outlets.map((outlet) => (
                <li key={outlet.name} data-soon={outlet.soon ? "" : undefined}>
                  <p className="kg-outlet-name">
                    {outlet.name}
                    {outlet.soon ? <span className="kg-soon">{komoWorld.soon}</span> : null}
                  </p>
                  <p className="kg-outlet-address">{outlet.address}</p>
                </li>
              ))}
            </ul>

            {links.length ? (
              <div className="kg-links">
                <p className="kg-links-heading">{komoWorld.linksHeading}</p>
                <ul>
                  {links.map((link) => (
                    <li key={link.kind}>
                      <a
                        href={link.href}
                        {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      >
                        {komoWorld.linkNames[link.kind]}
                        {link.text ? <span className="kg-link-text"> {link.text}</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <p className="kg-asof">{komoWorld.asOf}</p>
        </div>
      </div>
    </section>
  );
}
