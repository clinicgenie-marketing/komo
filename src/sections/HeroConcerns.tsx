/* ---------------------------------------------------------------------------
 * 01c "Understand your scalp": three concerns over hero-3 (see Hero.tsx,
 * which owns the scroll timeline and plays this block's entrance).
 *
 * Wide screens: the heading above three stacked glass cards on the left,
 * each a square scalp close-up with its title and description. A fine,
 * decorative line runs from a dot on her scalp (where the water lands) to
 * the first card, then down beside the stack with a branch to each card.
 * The dot is anchored to a point ON THE PHOTOGRAPH: its place on screen is
 * worked out from the photograph as actually drawn (its box, transforms,
 * object-fit and object-position), and the line's ends from the rendered
 * card edges; both are redone whenever the layout, crop or fonts change.
 *
 * Hover (mouse or pen, where there is room): after a moment's intent, a
 * copy of the card's photograph grows from its thumbnail into the space
 * beside the stack, left of her head, and leans up to 4px towards the
 * pointer. The thumbnail, card and text never move. One preview at a time.
 *
 * Phones, touch screens, and wherever that side preview would not fit: no
 * line or dot; each thumbnail carries a small expand mark and opens the
 * photograph in a dialog. Every thumbnail is a button in every layout, so
 * Enter or Space opens the same dialog and Escape closes it, with focus
 * (and the scroll position) returned to that thumbnail.
 *
 * Reduced motion: everything is shown at once, the preview opens and closes
 * without growing, and it does not follow the pointer.
 * ------------------------------------------------------------------------- */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Dialog } from "radix-ui";
import { Maximize2, X } from "lucide-react";
import { Motif } from "@/components/Motif";
import { heroConcerns } from "@/content/hero";
import { responsive } from "@/lib/media";

/** The hero's phone layout (photograph above, copy and cards beneath):
    phones and portrait tablets. Matches index.css and App.tsx. */
export const HERO_PHONE = "(orientation: portrait) and (max-width: 1100px)";

/** A mouse or pen that can hover (the side preview's input). */
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * The scalp point on hero-3, as fractions of the photograph: her parting at
 * the crown, where the falling water meets the scalp (on her hair, above
 * the forehead, never on her face).
 */
const SCALP = { x: 0.691, y: 0.272 };
/** The left edge of her head (hair and ear) in hero-3, as a fraction of the
    photograph's width. The side preview stays left of it. */
const HEAD_LEFT = 0.585;

/** The line's vertical run sits this far right of the cards (px). */
const TRUNK = 22;
/** Corner radius where a branch leaves the vertical run (px). */
const CORNER = 12;
/** The line never leaves the dot more steeply than this (rise over run):
    steeper, it would cross her forehead, so it is left out. */
const MAX_SLOPE = 0.32;

/** The side preview: its base size, the least width worth showing, and its
    distance from the cards (px). */
const PREVIEW = { width: 220, height: 160, min: 150, gap: 40 };
/** Hover intent before the preview opens, and the grace to cross from the
    card to the preview before it closes (ms). */
const OPEN_AFTER = 100;
const CLOSE_AFTER = 140;
/** How far the preview leans towards the pointer (px). */
const LEAN = 4;

type Box = { left: number; top: number; width: number; height: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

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

export function HeroConcerns() {
  const blockRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const previewRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stemRef = useRef<SVGPathElement>(null);
  const branchRefs = useRef<(SVGPathElement | null)[]>([]);
  const liveRefs = useRef<(SVGPathElement | null)[]>([]);

  /** Where each card's side preview settles (block coordinates); null when
      the side preview is off (phones, touch, no room). */
  const previewBoxes = useRef<Box[] | null>(null);

  // The photograph open in the dialog (index), and the last one opened (so
  // the dialog keeps its picture while it closes, and focus goes back).
  const [viewer, setViewer] = useState<number | null>(null);
  const lastViewer = useRef(0);
  const scrollAtOpen = useRef(0);

  /* ---- Geometry: stack position, scalp dot, line, preview boxes ---- */
  useLayoutEffect(() => {
    const block = blockRef.current;
    const box = block?.parentElement;
    const list = listRef.current;
    if (!block || !box || !list) return;
    const media = box.querySelector<HTMLImageElement | HTMLVideoElement>(".hero-photo-close");

    const layout = () => {
      const origin = block.getBoundingClientRect();
      let connector = false;
      previewBoxes.current = null;

      if (window.matchMedia(HERO_PHONE).matches) {
        // The stack sits in the flow set in CSS.
        list.style.top = list.style.translate = "";
      } else {
        // The stack, centred, never under the header nor past the foot
        // (short landscape screens).
        const header = document.querySelector(".site-header")?.getBoundingClientRect();
        const minTop = Math.max(0, header ? header.bottom - origin.top : 0) + 14;
        const maxTop = origin.height - list.offsetHeight - 12;
        const top = Math.max(minTop, Math.min((origin.height - list.offsetHeight) / 2, maxTop));
        list.style.top = `${top}px`;
        list.style.translate = "0 0";

        const cards = cardRefs.current.filter((card): card is HTMLDivElement => !!card);
        if (media && cards.length === heroConcerns.cards.length) {
          const image = drawnImage(media);
          const rects = cards.map((card) => card.getBoundingClientRect());
          // The cards' shared right edge and each card's centre line.
          const edge = Math.max(...rects.map((rect) => rect.right)) - origin.left;
          const ys = rects.map((rect) => rect.top + rect.height / 2 - origin.top);
          const trunk = edge + TRUNK;

          // The scalp dot, from the photograph as drawn.
          const dot = {
            x: image.left + image.width * SCALP.x - origin.left,
            y: image.top + image.height * SCALP.y - origin.top,
          };
          // The line leaves the dot straight for a point just right of the
          // first card's centre line, bends softly once to the horizontal
          // and meets the card's right edge.
          const run = dot.x - trunk;
          const soft = clamp(run * 0.16, 28, 72);
          const corner = { x: trunk + 18 + soft, y: ys[0] };
          const length = Math.hypot(dot.x - corner.x, dot.y - corner.y);
          const slope = Math.abs(dot.y - corner.y) / Math.max(1, dot.x - corner.x);
          connector =
            dot.x - corner.x > 80 &&
            slope <= MAX_SLOPE &&
            dot.y > minTop &&
            dot.y < origin.height &&
            dot.x < origin.width;
          if (connector) {
            const back = soft / length;
            const from = {
              x: corner.x + (dot.x - corner.x) * back,
              y: corner.y + (dot.y - corner.y) * back,
            };
            block.style.setProperty("--dot-x", `${n(dot.x)}px`);
            block.style.setProperty("--dot-y", `${n(dot.y)}px`);
            stemRef.current?.setAttribute(
              "d",
              `M${n(dot.x)} ${n(dot.y)} L${n(from.x)} ${n(from.y)} Q${n(corner.x)} ${n(corner.y)} ${n(corner.x - soft)} ${n(corner.y)} L${n(edge)} ${n(ys[0])}`,
            );
            // Down beside the stack, a rounded branch into each card.
            const into = (y: number) =>
              `L${n(trunk)} ${n(y - CORNER)} Q${n(trunk)} ${n(y)} ${n(trunk - CORNER)} ${n(y)} L${n(edge)} ${n(y)}`;
            const second = `M${n(trunk)} ${n(ys[0])} ${into(ys[1])}`;
            branchRefs.current[0]?.setAttribute("d", second);
            branchRefs.current[1]?.setAttribute(
              "d",
              `M${n(trunk)} ${n(ys[1] - CORNER)} ${into(ys[2])}`,
            );
            // The same branches again, for the hovered card's emphasis.
            liveRefs.current[0]?.setAttribute(
              "d",
              `M${n(trunk)} ${n(ys[0])} L${n(edge)} ${n(ys[0])}`,
            );
            liveRefs.current[1]?.setAttribute("d", second);
            liveRefs.current[2]?.setAttribute("d", `M${n(trunk)} ${n(ys[0])} ${into(ys[2])}`);
          }

          // The side preview: beside the stack, clear of her head and the
          // screen's edge. Too little room (or no hovering pointer): the
          // thumbnail's dialog serves instead.
          const left = edge + PREVIEW.gap;
          const limit = Math.min(image.left + image.width * HEAD_LEFT - origin.left, origin.width);
          const room = limit - 16 - left;
          if (window.matchMedia(FINE_POINTER).matches && room >= PREVIEW.min) {
            const width = Math.min(room, clamp(origin.width * 0.16, PREVIEW.width, 300));
            const height = (width * PREVIEW.height) / PREVIEW.width;
            const lowest = Math.max(minTop, origin.height - height - 12);
            previewBoxes.current = ys.map((y) => ({
              left,
              top: clamp(y - height / 2, minTop, lowest),
              width,
              height,
            }));
          }
        }
      }
      block.dataset.connector = connector ? "on" : "off";
      block.dataset.preview = previewBoxes.current ? "side" : "tap";
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(box);
    observer.observe(list);
    if (media) observer.observe(media);
    window.addEventListener("resize", layout);
    // The photograph's own size (object-fit) and the fonts (card heights).
    media?.addEventListener("load", layout);
    media?.addEventListener("loadedmetadata", layout);
    document.fonts?.ready.then(layout).catch(() => {});
    document.fonts?.addEventListener?.("loadingdone", layout);
    const pointer = window.matchMedia(FINE_POINTER);
    pointer.addEventListener("change", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      media?.removeEventListener("load", layout);
      media?.removeEventListener("loadedmetadata", layout);
      document.fonts?.removeEventListener?.("loadingdone", layout);
      pointer.removeEventListener("change", layout);
    };
  }, []);

  /* ---- Side preview: one at a time, grown from its thumbnail ---- */
  const hover = useRef<{
    active: number | null;
    openTimer: number;
    closeTimer: number;
    /** The open preview's centre on screen, measured once as it opens. */
    centre: { x: number; y: number };
    lean: { x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null;
  }>({ active: null, openTimer: 0, closeTimer: 0, centre: { x: 0, y: 0 }, lean: null });

  /** The thumbnail's box in the block's coordinates. */
  const thumbBox = (index: number): Box | null => {
    const block = blockRef.current;
    const thumb = thumbRefs.current[index];
    if (!block || !thumb) return null;
    const origin = block.getBoundingClientRect();
    const rect = thumb.getBoundingClientRect();
    return {
      left: rect.left - origin.left,
      top: rect.top - origin.top,
      width: rect.width,
      height: rect.height,
    };
  };

  const hidePreview = (index: number, instant = false) => {
    const state = hover.current;
    const preview = previewRefs.current[index];
    if (state.active === index) {
      state.active = null;
      state.lean?.x(0);
      state.lean?.y(0);
      state.lean = null;
      delete blockRef.current?.dataset.branch;
    }
    delete cardRefs.current[index]?.dataset.active;
    if (!preview || !("open" in preview.dataset)) return;
    delete preview.dataset.open;
    gsap.killTweensOf(preview);
    const to = thumbBox(index);
    if (instant || !to || window.matchMedia(REDUCED_MOTION).matches) {
      gsap.set(preview, { autoAlpha: 0 });
      return;
    }
    // Back towards the thumbnail it came from.
    gsap.to(preview, { ...to, duration: 0.24, ease: "power2.inOut" });
    gsap.to(preview, { autoAlpha: 0, duration: 0.14, delay: 0.1, ease: "sine.in" });
  };

  const showPreview = (index: number) => {
    const state = hover.current;
    const block = blockRef.current;
    const preview = previewRefs.current[index];
    const to = previewBoxes.current?.[index];
    const from = thumbBox(index);
    if (!block || !preview || !to || !from) return;
    if (state.active !== null && state.active !== index) hidePreview(state.active);
    state.active = index;
    preview.dataset.open = "";
    block.dataset.branch = String(index);
    const card = cardRefs.current[index];
    if (card) card.dataset.active = "";
    const origin = block.getBoundingClientRect();
    state.centre = {
      x: origin.left + to.left + to.width / 2,
      y: origin.top + to.top + to.height / 2,
    };
    gsap.killTweensOf(preview);
    if (window.matchMedia(REDUCED_MOTION).matches) {
      // Opened directly; no growing and no pointer tracking.
      gsap.set(preview, { ...to, autoAlpha: 1 });
      return;
    }
    const inner = preview.firstElementChild;
    state.lean = inner
      ? {
          x: gsap.quickTo(inner, "x", { duration: 0.15, ease: "power2.out" }),
          y: gsap.quickTo(inner, "y", { duration: 0.15, ease: "power2.out" }),
        }
      : null;
    gsap.fromTo(
      preview,
      { ...from, autoAlpha: 1 },
      { ...to, autoAlpha: 1, duration: 0.28, ease: "power3.out" },
    );
  };

  const enterCard = (index: number, event: React.PointerEvent) => {
    if (event.pointerType === "touch" || !previewBoxes.current) return;
    const state = hover.current;
    window.clearTimeout(state.openTimer);
    if (state.active === index) {
      window.clearTimeout(state.closeTimer);
      return;
    }
    // A stale timer for another card was cancelled above: only the card
    // the pointer rests on opens.
    state.openTimer = window.setTimeout(() => {
      window.clearTimeout(state.closeTimer);
      showPreview(index);
    }, OPEN_AFTER);
  };

  const leave = (index: number) => {
    const state = hover.current;
    window.clearTimeout(state.openTimer);
    if (state.active !== index) return;
    window.clearTimeout(state.closeTimer);
    state.closeTimer = window.setTimeout(() => hidePreview(index), CLOSE_AFTER);
  };

  const enterPreview = (index: number) => {
    if (hover.current.active === index) window.clearTimeout(hover.current.closeTimer);
  };

  /** The open preview leans towards the pointer (no measuring here: the
      preview's centre was taken once, as it opened). */
  const track = (event: React.PointerEvent) => {
    const { active, lean, centre } = hover.current;
    if (active === null || !lean) return;
    lean.x(clamp((event.clientX - centre.x) / 160, -1, 1) * LEAN);
    lean.y(clamp((event.clientY - centre.y) / 160, -1, 1) * LEAN);
  };

  useEffect(() => {
    const state = hover.current;
    const previews = previewRefs.current;
    return () => {
      window.clearTimeout(state.openTimer);
      window.clearTimeout(state.closeTimer);
      gsap.killTweensOf(previews.filter(Boolean));
    };
  }, []);

  /* ---- The photograph in a dialog (tap, click, Enter or Space) ---- */
  const openViewer = (index: number) => {
    const state = hover.current;
    window.clearTimeout(state.openTimer);
    window.clearTimeout(state.closeTimer);
    if (state.active !== null) hidePreview(state.active, true);
    lastViewer.current = index;
    scrollAtOpen.current = window.scrollY;
    setViewer(index);
  };

  const viewed = heroConcerns.cards[viewer ?? lastViewer.current];

  return (
    <div className="hero-concerns" ref={blockRef} data-preview="tap" data-connector="off">
      {/* The scalp dot and its line: decorative, and clicks pass through. */}
      <div className="hero-connector" aria-hidden="true">
        <svg focusable="false">
          <g className="hero-connector-rest">
            <path ref={stemRef} pathLength={1} />
            {[0, 1].map((index) => (
              <path
                key={index}
                pathLength={1}
                ref={(element) => {
                  branchRefs.current[index] = element;
                }}
              />
            ))}
          </g>
          <g className="hero-connector-live">
            {heroConcerns.cards.map((card, index) => (
              <path
                key={card.title}
                ref={(element) => {
                  liveRefs.current[index] = element;
                }}
              />
            ))}
          </g>
        </svg>
        <span className="hero-connector-dot" />
      </div>

      <div className="hero-concern-list" ref={listRef}>
        <h2 className="hero-concern-heading" id="scalp-concerns-heading">
          {heroConcerns.heading}
        </h2>
        <ul aria-labelledby="scalp-concerns-heading">
          {heroConcerns.cards.map((card, index) => (
            <li className="hero-concern-item" key={card.title}>
              <div
                className="hero-concern"
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                onPointerEnter={(event) => enterCard(index, event)}
                onPointerLeave={() => leave(index)}
                onPointerMove={track}
              >
                {card.image ? (
                  /* The square scalp close-up: a button that opens the
                     larger photograph. */
                  <button
                    type="button"
                    className="hero-concern-thumb"
                    ref={(element) => {
                      thumbRefs.current[index] = element;
                    }}
                    aria-haspopup="dialog"
                    aria-label={`Enlarge photograph: ${card.title}`}
                    onClick={() => openViewer(index)}
                  >
                    <img
                      {...responsive(
                        card.image.src,
                        "(orientation: portrait) and (max-width: 1100px) 68px, 96px",
                      )}
                      alt=""
                      width={96}
                      height={96}
                      decoding="async"
                    />
                    <span className="hero-concern-expand" aria-hidden="true">
                      <Maximize2 />
                    </span>
                  </button>
                ) : (
                  /* No photograph yet: a labelled placeholder of the same
                     size (src/content/hero.ts). */
                  <div className="hero-concern-thumb" data-placeholder={card.file}>
                    <Motif name="sprig" className="hero-concern-thumb-motif" />
                    <span className="hero-concern-thumb-label" aria-hidden="true">
                      Photo to come
                    </span>
                  </div>
                )}
                <div className="hero-concern-text">
                  <p className="hero-concern-title">{card.title}</p>
                  <p className="hero-concern-body">{card.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* The side previews (wide screens with a mouse or pen): copies of
          the photographs, so the thumbnails stay where they are. */}
      <div className="hero-concern-previews" aria-hidden="true">
        {heroConcerns.cards.map((card, index) => (
          <div
            key={card.title}
            className="hero-concern-preview"
            ref={(element) => {
              previewRefs.current[index] = element;
            }}
            onPointerEnter={() => enterPreview(index)}
            onPointerLeave={() => leave(index)}
            onPointerMove={track}
          >
            <div className="hero-concern-preview-inner">
              {card.image ? (
                <img
                  {...responsive(card.image.src, "300px")}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <Dialog.Root
        open={viewer !== null}
        onOpenChange={(open) => {
          if (!open) setViewer(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="concern-viewer-scrim" />
          <Dialog.Content
            className="concern-viewer"
            aria-describedby={undefined}
            // Closing: focus and the scroll position go back to the same
            // thumbnail.
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              thumbRefs.current[lastViewer.current]?.focus({ preventScroll: true });
              if (Math.abs(window.scrollY - scrollAtOpen.current) > 1) {
                window.scrollTo({ top: scrollAtOpen.current, behavior: "instant" });
              }
            }}
          >
            {viewed.image ? (
              <img
                className="concern-viewer-photo"
                {...responsive(viewed.image.src, "(max-width: 640px) 92vw, 560px")}
                alt={viewed.image.alt}
                width={560}
                height={560}
              />
            ) : null}
            <div className="concern-viewer-foot">
              <Dialog.Title className="concern-viewer-title">{viewed.title}</Dialog.Title>
              <Dialog.Close className="concern-viewer-close">
                <X aria-hidden="true" />
                Close
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
