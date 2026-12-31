/* ---------------------------------------------------------------------------
 * 01c "Understand your scalp": three concerns over hero-3 (see Hero.tsx,
 * which owns the scroll timeline and plays this block's entrance).
 *
 * An editorial annotation of the photograph, with no cards or panels. Wide
 * screens: an eyebrow and the heading, then three open rows in the space
 * left of the guest. Each row reads left to right: its words, then a square
 * scalp close-up. From the right edge of each close-up a fine curved line
 * runs to that concern's own point on her scalp or hairline: three points,
 * three lines, none shared (the points say "we look at the scalp here", not
 * that she has these concerns).
 *
 * Each point is anchored ON THE PHOTOGRAPH: its place on screen is worked
 * out from the photograph as actually drawn (its box, transforms, object-fit
 * and object-position), and each line's other end from the rendered
 * close-up's edge. Both are redone whenever the layout, crop or fonts
 * change.
 *
 * Hover (a row's words or its close-up): the close-up magnifies inside its
 * frame, its line firms and its point brightens. Nothing moves or opens.
 *
 * Phones and portrait tablets: the rows sit beneath the photograph, words
 * first, close-up beside them; no points or lines (there is no clean run
 * for them). Reduced motion: everything is shown at once.
 * ------------------------------------------------------------------------- */
import { Fragment, useLayoutEffect, useRef, type CSSProperties } from "react";
import { heroConcerns } from "@/content/hero";
import { responsive } from "@/lib/media";

/** The hero's phone layout (photograph above, copy and rows beneath):
    phones and portrait tablets. Matches index.css and App.tsx. */
export const HERO_PHONE = "(orientation: portrait) and (max-width: 1100px)";

type Box = { left: number; top: number; width: number; height: number };

/**
 * Where a photograph is actually drawn on screen: the element's box (its
 * transforms included), then object-fit: cover and object-position.
 */
function drawnImage(media: HTMLImageElement | HTMLVideoElement): Box {
  const box = media.getBoundingClientRect();
  const video = media instanceof HTMLVideoElement;
  const naturalW = video ? media.videoWidth : media.naturalWidth;
  const naturalH = video ? media.videoHeight : media.naturalHeight;
  const style = getComputedStyle(media);
  if (!naturalW || !naturalH || !box.width || !box.height || style.objectFit !== "cover") {
    return { left: box.left, top: box.top, width: box.width, height: box.height };
  }
  const scale = Math.max(box.width / naturalW, box.height / naturalH);
  const width = naturalW * scale;
  const height = naturalH * scale;
  // object-position: a percentage places that point of the picture on the
  // same point of the box; a length is an offset (scaled with the box).
  const [posX = "50%", posY = "50%"] = style.objectPosition.split(" ");
  const zoom = media.offsetWidth ? box.width / media.offsetWidth : 1;
  const offset = (value: string, free: number) =>
    value.endsWith("%") ? (free * parseFloat(value)) / 100 : parseFloat(value) * zoom;
  return {
    left: box.left + offset(posX, box.width - width),
    top: box.top + offset(posY, box.height - height),
    width,
    height,
  };
}

const n = (value: number) => value.toFixed(1);

/** "…a **wider parting** or…" → the marked words in semibold. */
function emphasised(text: string) {
  return text
    .split("**")
    .map((part, index) =>
      index % 2 ? <strong key={index}>{part}</strong> : <Fragment key={index}>{part}</Fragment>,
    );
}

export function HeroConcerns() {
  const blockRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLElement | null)[]>([]);
  const lineRefs = useRef<(SVGPathElement | null)[]>([]);
  const spotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const endRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /* ---- Geometry: the stack's place, the scalp points and their lines ---- */
  useLayoutEffect(() => {
    const block = blockRef.current;
    const box = block?.parentElement;
    const list = listRef.current;
    if (!block || !box || !list) return;
    const media = box.querySelector<HTMLImageElement | HTMLVideoElement>(".hero-photo-close");

    const layout = () => {
      const origin = block.getBoundingClientRect();
      let connector = false;

      if (window.matchMedia(HERO_PHONE).matches) {
        // The stack sits in the flow set in CSS.
        list.style.top = list.style.translate = "";
      } else {
        // The stack, a little above centre in the space beneath the
        // header, never under it nor past the foot (short landscape
        // screens).
        const header = document.querySelector(".site-header")?.getBoundingClientRect();
        const minTop = Math.max(0, header ? header.bottom - origin.top : 0) + 14;
        const maxTop = origin.height - list.offsetHeight - 12;
        const centred = minTop + (origin.height - minTop - list.offsetHeight) * 0.4;
        const top = Math.max(minTop, Math.min(centred, maxTop));
        list.style.top = `${top}px`;
        list.style.translate = "0 0";

        const thumbs = thumbRefs.current.filter((thumb): thumb is HTMLElement => !!thumb);
        if (media && thumbs.length === heroConcerns.cards.length) {
          const image = drawnImage(media);
          // Each line: from its point on the photograph to the exact
          // middle of its close-up's right edge.
          const runs = heroConcerns.cards.map((card, index) => {
            const rect = thumbs[index].getBoundingClientRect();
            return {
              dot: {
                x: image.left + image.width * card.spot.x - origin.left,
                y: image.top + image.height * card.spot.y - origin.top,
              },
              end: { x: rect.right - origin.left, y: rect.top + rect.height / 2 - origin.top },
            };
          });
          // Shown only where every point is on screen, clear of the header,
          // with a real run back to its close-up.
          connector = runs.every(
            ({ dot, end }) =>
              dot.x - end.x > 90 && dot.y > minTop && dot.y < origin.height && dot.x < origin.width,
          );
          if (connector) {
            runs.forEach(({ dot, end }, index) => {
              // One smooth S: level as it leaves the scalp and level as it
              // meets the close-up, so three of them never cross.
              const reach = (dot.x - end.x) * 0.5;
              lineRefs.current[index]?.setAttribute(
                "d",
                `M${n(dot.x)} ${n(dot.y)} C${n(dot.x - reach)} ${n(dot.y)} ${n(end.x + reach)} ${n(end.y)} ${n(end.x)} ${n(end.y)}`,
              );
              const spot = spotRefs.current[index];
              if (spot) {
                spot.style.left = `${n(dot.x)}px`;
                spot.style.top = `${n(dot.y)}px`;
              }
              const tip = endRefs.current[index];
              if (tip) {
                tip.style.left = `${n(end.x)}px`;
                tip.style.top = `${n(end.y)}px`;
              }
            });
          }
        }
      }
      block.dataset.connector = connector ? "on" : "off";
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(box);
    observer.observe(list);
    if (media) observer.observe(media);
    window.addEventListener("resize", layout);
    window.addEventListener("orientationchange", layout);
    // The photograph's own size (object-fit) and the fonts (row heights).
    media?.addEventListener("load", layout);
    media?.addEventListener("loadedmetadata", layout);
    document.fonts?.ready.then(layout).catch(() => {});
    document.fonts?.addEventListener?.("loadingdone", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("orientationchange", layout);
      media?.removeEventListener("load", layout);
      media?.removeEventListener("loadedmetadata", layout);
      document.fonts?.removeEventListener?.("loadingdone", layout);
    };
  }, []);

  /** The row under the pointer: its line and point answer (index.css). */
  const setHot = (index: number | null) => {
    const block = blockRef.current;
    if (!block) return;
    if (index === null) delete block.dataset.hot;
    else block.dataset.hot = String(index);
  };

  return (
    <div
      className="hero-concerns"
      ref={blockRef}
      data-connector="off"
      /* More than three concerns (head office's six, 24 December 2026):
         an icon and words, in two columns on a phone; the pictures, points and lines are for
         three (index.css, "hero-concerns[data-plain]"). */
      data-plain={heroConcerns.cards.length > 3 ? "" : undefined}
    >
      {/* The scalp points and their lines: decorative, and clicks pass
          through. */}
      <div className="hero-connector" aria-hidden="true">
        <svg focusable="false">
          {heroConcerns.cards.map((card, index) => (
            <path
              key={card.title}
              className="hero-line"
              data-at={index}
              pathLength={1}
              ref={(element) => {
                lineRefs.current[index] = element;
              }}
            />
          ))}
        </svg>
        {heroConcerns.cards.map((card, index) => (
          <Fragment key={card.title}>
            <span
              className="hero-line-end"
              data-at={index}
              ref={(element) => {
                endRefs.current[index] = element;
              }}
            />
            <span
              className="hero-hotspot"
              data-at={index}
              ref={(element) => {
                spotRefs.current[index] = element;
              }}
            />
          </Fragment>
        ))}
      </div>

      <div className="hero-concern-list" ref={listRef}>
        <p className="hero-concern-eyebrow">{heroConcerns.eyebrow}</p>
        <h2 className="hero-concern-heading" id="scalp-concerns-heading">
          {heroConcerns.heading}
        </h2>
        <ul aria-labelledby="scalp-concerns-heading">
          {heroConcerns.cards.map((card, index) => (
            <li className="hero-concern-item" key={card.title}>
              <div
                className="hero-concern"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch") setHot(index);
                }}
                onPointerLeave={() => setHot(null)}
              >
                <div className="hero-concern-text">
                  {/* Decorative: the name beside it says the same. */}
                  <span
                    className="hero-concern-icon"
                    style={{ "--icon": `url("${card.icon}")` } as CSSProperties}
                    aria-hidden="true"
                  />
                  <h3 className="hero-concern-title">{card.title}</h3>
                  <p className="hero-concern-body">{emphasised(card.body)}</p>
                </div>
                <div
                  className="hero-concern-thumb"
                  ref={(element) => {
                    thumbRefs.current[index] = element;
                  }}
                >
                  <img
                    {...responsive(
                      card.image.src,
                      "(orientation: portrait) and (max-width: 1100px) 84px, 120px",
                    )}
                    alt={card.image.alt}
                    width={120}
                    height={120}
                    decoding="async"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
