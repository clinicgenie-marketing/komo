/* ---------------------------------------------------------------------------
 * 02 Four treatments: Scalp Care, Deep Scalp Care, Hair Care, Scalp SPA.
 *
 * A treatment menu. From 960px: an editorial two-column layout, the heading,
 * copy and four stacked treatment rows on the left (about 45%), one large
 * arched salon mirror on the right (about 55%) on a linen ledge. The mirror
 * shows the selected treatment (Scalp Care by default); hovering or
 * focusing a row previews its photograph in the stationary arch, marks the
 * row active and plays the mirror's light sweep once. Hover and focus only
 * preview. Below 960px: one vertical menu, each row a small arched
 * photograph, the name and an arrow.
 *
 * Each row is one button: a click, tap or Enter opens that treatment's
 * sessions in Section 03 at once, growing the photograph into the
 * full-screen scene (src/lib/reflection.ts): from the large mirror on
 * desktop, from the tapped row's own thumbnail in the one-column menu.
 * "Back to treatments" in Section 03 reverses it into the same place and
 * returns focus to the same row.
 *
 * After Section 01's scroll sequence the section overlaps the hero's last
 * stretch (see `.hero.is-scrubbed + .concerns` in index.css): its content
 * (.concerns-stage) is held on screen, hidden, until Section 01's steam
 * fully covers the screen, then shown beneath it and revealed as the steam
 * clears, over a calm looping film of the wall and maidenhair.
 * Scrolling stays native throughout.
 *
 * Reduced motion: no overlap and no steam; the menu sits in normal flow,
 * previews switch without a crossfade or sweep, and choosing a treatment
 * moves to Section 03 at once.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CONCERNS_HEADING_ID } from "@/content/concerns";
import {
  TREATMENTS_HEADING,
  TREATMENTS_LEAD,
  treatmentById,
  treatments,
  type Treatment,
  type TreatmentId,
} from "@/content/treatments";
import { chooseTreatment, getTreatment } from "@/lib/treatmentChoice";
import { REFLECTION_ENTERED, enterReflection } from "@/lib/reflection";
import { Arrow } from "@/components/Arrow";
import { SIZES, mediaUrl, responsive } from "@/lib/media";

/** Scroll position of Section 03's scene (the top of the sessions/range journey). */
export function sessionsScrollY() {
  const scene = document.getElementById("sessions");
  return scene ? scene.getBoundingClientRect().top + window.scrollY : window.scrollY;
}

/**
 * Scroll position where Section 02's boxes are in place: its stage at rest,
 * just after the steam hold.
 */
export function treatmentsScrollY() {
  const section = document.getElementById("concerns");
  if (!section) return window.scrollY;
  const overlap = section.querySelector<HTMLElement>(".concerns-overlap");
  const hold = overlap && getComputedStyle(overlap).display !== "none" ? overlap.offsetHeight : 0;
  return section.getBoundingClientRect().top + window.scrollY + hold;
}

/** Section 02's heading, copy, the other rows and the chosen row's name
    and arrow (everything but the photograph that grows), plus the mirror's
    ledge: faded while the chosen photograph grows (and restored on the way
    back). */
export function treatmentsRest(id: string) {
  const section = document.getElementById("concerns");
  if (!section) return [];
  return Array.from(
    section.querySelectorAll<HTMLElement>(
      [
        ".concerns-heading",
        ".concerns-lead",
        ".treatments-skip",
        ".treatment-mirror-ledge",
        `.treatment-item:not(:has([data-treatment="${id}"]))`,
        `.treatment-row[data-treatment="${id}"] > :not(.treatment-thumb)`,
      ].join(", "),
    ),
  );
}

/**
 * Section 02 holds here: the scroll position where its whole stage is on
 * screen (on phones, where the boxes stack taller than the screen, the
 * point that shows the last row).
 */
export function treatmentsLockY() {
  const stage = document.querySelector<HTMLElement>(".concerns-stage");
  const extra = stage ? Math.max(0, stage.offsetHeight - window.innerHeight) : 0;
  return treatmentsScrollY() + extra;
}

/** Releases Section 02's hold once (choosing a box or skipping). */
let releaseLock: () => void = () => {};

/** Starts the safety timeout that ends an opening (set by the component). */
let armFallback: () => void = () => {};

/** Scroll position where Section 04's range photograph has settled. */
function productsScrollY() {
  // The range's crossfade runs from Section 03's foot at 66% of the
  // screen over 1.5 screens of scroll (SessionsAndRange.tsx); land just
  // past its end, with the heading and hotspots in.
  const sessions = document.getElementById("sessions");
  const products = document.getElementById("products");
  if (!sessions || !products) return window.scrollY;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return products.getBoundingClientRect().top + window.scrollY;
  }
  const foot = sessions.getBoundingClientRect().bottom + window.scrollY;
  return foot - window.innerHeight * 0.66 + window.innerHeight * 1.6;
}

/** A treatment's row in the menu (the button; focus returns here). */
export function treatmentBox(id: string) {
  return document.querySelector<HTMLButtonElement>(`.treatment-row[data-treatment="${id}"]`);
}

const shown = (element: HTMLElement | null | undefined) =>
  element && element.getClientRects().length ? element : null;

/**
 * The visible photograph a treatment's zoom starts from (and lands back
 * on): the large mirror's glass in the two-column layout, the row's own
 * arched thumbnail in the one-column menu (the other is display: none).
 */
function treatmentSource(id: string) {
  return (
    shown(document.querySelector<HTMLElement>(".treatment-mirror-glass")) ??
    shown(treatmentBox(id)?.querySelector<HTMLElement>(".treatment-thumb"))
  );
}

/** Puts a treatment's photograph in the mirror at once, without the
    crossfade (set by the component while it is mounted). */
let showInMirror: (id: TreatmentId) => void = () => {};

/** The treatment's visible photograph, showing that treatment, brought into
    view first if it is off screen (the one-column menu on short screens). */
export function treatmentPhoto(id: TreatmentId) {
  showInMirror(id);
  const photo = treatmentSource(id);
  if (!photo) return null;
  const rect = photo.getBoundingClientRect();
  const top = 80;
  if (rect.top < top || rect.bottom > window.innerHeight) {
    window.scrollTo({
      top: window.scrollY + rect.top - Math.max(top, (window.innerHeight - rect.height) / 2),
      behavior: "instant",
    });
  }
  return photo;
}

/** Full-screen copies already requested (one prefetch per photograph). */
const prefetched = new Set<string>();

/**
 * On hover or focus, fetch the full-screen size of a box's photograph, so
 * the zoom into Section 03 (reflection.ts) lands on a loaded picture.
 */
function prefetchFull(src: string) {
  if (prefetched.has(src)) return;
  prefetched.add(src);
  const props = responsive(src, SIZES.full);
  if (!props.srcSet) return;
  const img = new Image();
  img.sizes = props.sizes;
  img.srcset = props.srcSet;
  img.decode().catch(() => {});
}

/**
 * One treatment row: the whole row is one button. Hover (mouse or pen) and
 * keyboard focus preview it in the mirror; a click, tap or Enter opens it.
 */
function TreatmentRow({
  treatment,
  active,
  onPreview,
  onOpen,
}: {
  treatment: Treatment;
  active: boolean;
  onPreview: (id: TreatmentId) => void;
  onOpen: (id: TreatmentId) => void;
}) {
  return (
    <li className="treatment-item">
      <button
        type="button"
        className="treatment-row"
        data-treatment={treatment.id}
        data-active={active || undefined}
        aria-controls="sessions"
        onPointerEnter={(event) => {
          // A touch has no hover: the tap itself opens the treatment.
          if (event.pointerType === "touch") return;
          onPreview(treatment.id);
        }}
        onFocus={() => onPreview(treatment.id)}
        onTouchStart={() => prefetchFull(treatment.image.src)}
        onClick={() => onOpen(treatment.id)}
      >
        {/* One-column menu only: the treatment's own arched photograph,
            where its zoom starts. */}
        <span className="treatment-thumb">
          <img
            {...responsive(treatment.image.src, SIZES.thumb)}
            alt=""
            style={{ objectPosition: treatment.focus }}
            loading="lazy"
            decoding="async"
          />
        </span>
        <span className="treatment-row-name">{treatment.name}</span>
        <Arrow />
      </button>
    </li>
  );
}

/**
 * The large arched salon mirror (two-column layout only). All four
 * photographs stay mounted, stacked in the glass; the previewed one fades
 * in over the last. `instant` skips the crossfade (a treatment being
 * opened, or the way back), so the photograph that grows is always the one
 * chosen. Decorative: the rows carry the names and the navigation; the
 * caption on the ledge is a second way in for pointer users.
 */
function TreatmentMirror({
  preview,
  instant,
  sweep,
  onOpen,
}: {
  preview: TreatmentId;
  instant: boolean;
  sweep: number;
  onOpen: (id: TreatmentId) => void;
}) {
  const current = treatmentById(preview);
  return (
    <div className="treatment-mirror" data-instant={instant || undefined}>
      <div className="treatment-mirror-frame" aria-hidden="true">
        <div className="treatment-mirror-glass">
          {treatments.map((treatment) => (
            <img
              key={treatment.id}
              className="treatment-mirror-photo"
              data-treatment={treatment.id}
              data-active={treatment.id === preview || undefined}
              {...responsive(treatment.image.src, SIZES.mirror)}
              alt=""
              style={{ objectPosition: treatment.focus }}
              loading="lazy"
              decoding="async"
            />
          ))}
          {/* The light sweep: re-mounted (key) to play once per preview. */}
          <span key={sweep} className="treatment-sweep" data-play={sweep > 0 || undefined} />
        </div>
      </div>
      <div className="treatment-mirror-ledge">
        <button
          type="button"
          className="treatment-mirror-explore"
          aria-controls="sessions"
          // The rows already give keyboard and screen-reader access.
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onOpen(preview)}
        >
          Explore {current.name}
          <Arrow />
        </button>
      </div>
    </div>
  );
}

const TREATMENTS_VIDEO = "/videos/treatments-wall.mp4";
const TREATMENTS_POSTER = "/videos/treatments-wall.jpg";

export function Concerns() {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // The treatment shown in the mirror and marked active: the one already
  // selected (Scalp Care by default), then whichever row was last hovered
  // or focused.
  const [preview, setPreview] = useState<TreatmentId>(getTreatment);
  // No crossfade: the mirror shows `preview` outright.
  const [instant, setInstant] = useState(false);
  // Counts previews; each one replays the mirror's light sweep.
  const [sweep, setSweep] = useState(0);
  // True from a treatment being opened until Section 03 has taken over:
  // further previews and clicks are ignored, so nothing can swap the
  // photograph mid-zoom.
  const opening = useRef(false);

  useEffect(() => {
    let fallback = 0;
    showInMirror = (id) => {
      flushSync(() => {
        setPreview(id);
        setInstant(true);
      });
    };
    const settled = () => {
      opening.current = false;
      window.clearTimeout(fallback);
    };
    window.addEventListener(REFLECTION_ENTERED, settled);
    // Exposed for open() below: a safety net if the zoom never reports in.
    armFallback = () => {
      window.clearTimeout(fallback);
      fallback = window.setTimeout(settled, 4000);
    };
    return () => {
      showInMirror = () => {};
      armFallback = () => {};
      window.clearTimeout(fallback);
      window.removeEventListener(REFLECTION_ENTERED, settled);
    };
  }, []);

  const previewTreatment = (id: TreatmentId) => {
    if (opening.current) return;
    prefetchFull(treatmentById(id).image.src);
    setPreview(id);
    setInstant(false);
    setSweep((count) => count + 1);
  };

  const openTreatment = (id: TreatmentId) => {
    if (opening.current) return;
    const treatment = treatmentById(id);
    // Commit the choice to the screen first: the mirror shows this
    // treatment outright (even mid-crossfade from a rapid change of row),
    // so the photograph that grows and the destination always match.
    flushSync(() => {
      setPreview(id);
      setInstant(true);
    });
    const photo = treatmentSource(id);
    chooseTreatment(id);
    // Section 03 may be hidden (App.tsx): nothing to enter then.
    if (!photo || !document.getElementById("sessions")) return;
    opening.current = true;
    armFallback();
    releaseLock();
    // The zoom starts from the pixels already on screen when they are
    // sharp enough (the mirror), so its first frame matches exactly.
    const img =
      photo.querySelector<HTMLImageElement>(`img[data-treatment="${id}"]`) ??
      photo.querySelector<HTMLImageElement>("img");
    const poster = img && img.complete && img.naturalWidth >= 480 ? img.currentSrc : undefined;
    enterReflection({
      photo,
      src: treatment.image.src,
      focus: treatment.focus,
      poster,
      fade: treatmentsRest(id),
      targetY: sessionsScrollY,
      focusTarget: () => document.getElementById("sessions-heading"),
    });
  };

  // Lock on arrival: scrolling down stops where the grid has settled, until
  // a treatment is chosen or "Skip to products" is used. Scrolling up is
  // never held; back above the lock it re-arms. Jumps (in-page links, the
  // header's anchors, the zoom into Section 03) pass straight through.
  useEffect(() => {
    let armed = true;
    let lastY: number | null = null;
    const limit = () => treatmentsLockY();
    const held = () => armed && window.scrollY >= limit() - 1;
    // A release holds for the length of the zoom: the sessions below change
    // height as a treatment is chosen, which fires a scroll event while the
    // page is still above the lock and would otherwise re-arm it.
    let releasedAt = -Infinity;
    releaseLock = () => {
      armed = false;
      releasedAt = performance.now();
    };
    const onScroll = () => {
      const y = window.scrollY;
      const at = limit();
      if (!armed && y < at - 2 && performance.now() - releasedAt > 2000) armed = true;
      const jump = lastY !== null && Math.abs(y - lastY) > window.innerHeight * 1.5;
      if (jump && y > at) armed = false;
      if (armed && lastY !== null && lastY <= at + 2 && y > at + 1) {
        window.scrollTo({ top: at, behavior: "instant" });
      }
      lastY = window.scrollY;
    };
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0 && held()) event.preventDefault();
    };
    let touchY = 0;
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      if ((event.touches[0]?.clientY ?? 0) < touchY && held()) event.preventDefault();
    };
    const DOWN_KEYS = new Set(["ArrowDown", "PageDown", "End", " ", "Spacebar"]);
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      // Space and Enter on a box or link belong to it.
      if (event.key === " " && target?.closest("button, a, input, textarea")) return;
      if (DOWN_KEYS.has(event.key) && !event.shiftKey && held()) event.preventDefault();
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      if (link) armed = false;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick, true);
    onScroll();
    return () => {
      releaseLock = () => {};
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const skip = (event: React.MouseEvent) => {
    if (!document.getElementById("products")) return;
    event.preventDefault();
    releaseLock();
    window.scrollTo({
      top: productsScrollY(),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  // The background film plays only while it can be seen: on screen, the
  // stage revealed (it waits hidden under the hero's steam until Hero.tsx
  // fades it in) and the tab visible. Not at all for visitors who prefer
  // reduced motion (they see its still). It starts buffering a screen
  // before it is reached; until then, or if it fails, the poster shows.
  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let inView = false;
    const sync = () => {
      const show =
        inView && !document.hidden && getComputedStyle(stage).visibility !== "hidden";
      if (show && video.paused) video.play().catch(() => {});
      else if (!show && !video.paused) video.pause();
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && video.preload !== "auto") video.preload = "auto";
      },
      { rootMargin: "100% 0px" },
    );
    const seen = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    // GSAP reveals the stage through its inline style.
    const revealed = new MutationObserver(sync);
    near.observe(video);
    seen.observe(video);
    revealed.observe(stage, { attributes: true, attributeFilter: ["style"] });
    document.addEventListener("visibilitychange", sync);
    return () => {
      near.disconnect();
      seen.disconnect();
      revealed.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  // The stage's height, so a stage taller than the screen (phones: the
  // boxes stack) is held by its top edge rather than its foot (index.css).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => {
      stage.style.setProperty("--stage-h", `${stage.offsetHeight}px`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="concerns"
      className="concerns"
      aria-labelledby={CONCERNS_HEADING_ID}
      // The header stays a solid bar over the box photographs.
      data-header-solid
    >
      {/* After the hero's sequence: scroll room over the hero's last stretch,
          while the stage below is held on screen beneath the steam. */}
      <div className="concerns-overlap" aria-hidden="true" />
      {/* The section's content. In normal flow this box has no effect
          (display: contents); after the hero's sequence it is held on
          screen and revealed through the steam (Hero.tsx, index.css). */}
      <div className="concerns-stage" ref={stageRef}>
        <div className="concerns-ivory" aria-hidden="true">
          {/* A calm, looping film of the wall, leaf shadows and maidenhair
              (the hero's own light), playing only while on screen. Reduced
              motion: its still frame. */}
          <video
            className="concerns-video"
            ref={videoRef}
            src={TREATMENTS_VIDEO}
            poster={mediaUrl(TREATMENTS_POSTER, window.innerWidth)}
            muted
            loop
            playsInline
            preload="none"
          />
        </div>
        <div className="treatment-menu">
          <div className="treatment-menu-copy">
            <h2 className="concerns-heading" id={CONCERNS_HEADING_ID}>
              {TREATMENTS_HEADING}
            </h2>
            <p className="concerns-lead">{TREATMENTS_LEAD}</p>
            <ul className="treatments">
              {treatments.map((treatment) => (
                <TreatmentRow
                  key={treatment.id}
                  treatment={treatment}
                  active={treatment.id === preview}
                  onPreview={previewTreatment}
                  onOpen={openTreatment}
                />
              ))}
            </ul>
            {/* The hold's way out: straight on to the product range. */}
            <a className="treatments-skip" href="#products" onClick={skip}>
              Skip to products <Arrow />
            </a>
          </div>
          <TreatmentMirror
            preview={preview}
            instant={instant}
            sweep={sweep}
            onOpen={openTreatment}
          />
        </div>
      </div>
    </section>
  );
}
