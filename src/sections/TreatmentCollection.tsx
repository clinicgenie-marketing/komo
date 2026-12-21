/* ---------------------------------------------------------------------------
 * The Unfolding Collection V1.0: the treatment catalogue on /treatments/
 * (the owner's brief, 11 December 2026; the design record is
 * instructions/components/UNFOLDING_COLLECTION.md).
 *
 * The five categories of the official menu as one editorial gallery, in
 * place of the four alternating listings. Each category is a photograph, its
 * number, its name, how many treatments it holds and a plus sign. Nothing is
 * open to begin with, nothing opens on hover and nothing rotates.
 *
 *   Wide screens   Closed: an uneven collage in three rows (left, right;
 *                  left, right; one wide photograph), with one fine line
 *                  sweeping down from the section's upper edge between
 *                  them (the owner's drawing: `weave`), a dot where it
 *                  turns beside each photograph. Choosing a category unfolds it: the other
 *                  four close ranks into a row of small photographs above,
 *                  and the chosen photograph itself travels and grows into
 *                  a spread beneath them (photograph 45, words 55): the
 *                  category's introduction, its treatments with durations,
 *                  options and links, and the link to its own page. The
 *                  line now runs between the row and the spread, and from
 *                  the chosen dot down between the photograph and its
 *                  treatments.
 *   Stacked        (760px and under) One column: photograph, name and count.
 *                  A category's treatments unfold directly beneath it and
 *                  the ones after it move down. The line runs down the
 *                  page's left margin.
 *
 * One category is open at a time. It closes from its "Close" control, by
 * choosing it again, by choosing another, or with Escape.
 *
 * How it moves (wide screens, about 850ms; src/styles/
 * unfolding-collection.css):
 *   0 – 150ms    the choice is acknowledged: the dot lights, the photograph
 *                clears, the words that are about to move fade;
 *   150 – 650ms  the layout changes once, and every photograph travels from
 *                where it was to where it now is (motion's layout
 *                animation: transforms only). The photograph is the same
 *                element throughout; its picture keeps its proportions
 *                while its frame changes shape. The gallery's height
 *                follows, so the page beneath moves with it;
 *   350 – 750ms  the line is drawn again to the new places;
 *   450 – 850ms  the words arrive in turn.
 * Reduced motion: the same states, at once.
 *
 * Every category and treatment is in the page from the start (a closed
 * category's treatments are present but inert), so all thirteen names and
 * every link can be read without choosing anything. The open category is
 * kept in the page's history entry (no new entries), so coming back from a
 * treatment page finds it open; a link to "#scalp-spa" opens that category.
 *
 * Menu data: src/content/treatments.ts. Links and copy:
 * src/content/treatmentsPage.ts. Interface words: src/content/ui.ts.
 * ------------------------------------------------------------------------- */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { LazyMotion, cubicBezier, m, useReducedMotion } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { archFor } from "@/components/TrialCollection";
import { linkProps } from "@/content/routes";
import {
  categoryIntro,
  sessionLine,
  type MenuSession,
  type Treatment,
  type TreatmentId,
} from "@/content/treatments";
import {
  treatmentCategories,
  treatmentCategoryLinks,
  treatmentDetailLinks,
  treatmentsPage as page,
} from "@/content/treatmentsPage";
import { fill, ui } from "@/content/ui";
import { mediaColor, mediaEntry, mediaUrl, responsive } from "@/lib/media";
import "@/styles/unfolding-collection.css";

/** Each category's photograph: its frame in the collage (width / height),
    its frame and width when stacked, and how far down its side the line
    turns, where its dot sits (the owner's drawing: see `weave`). Keep in
    step with unfolding-collection.css. */
const SHAPES: Record<TreatmentId, { ar: number; phone: number; phoneWidth: number; dot: number }> =
  {
    // Balance: near square, the largest.
    "scalp-care": { ar: 1, phone: 5 / 4, phoneWidth: 1, dot: 0.36 },
    // Stillness: wide, the water in view.
    "scalp-spa": { ar: 3 / 2, phone: 3 / 2, phoneWidth: 0.88, dot: 0.82 },
    // Texture: square, close.
    "hair-care": { ar: 1, phone: 1, phoneWidth: 1, dot: 0.23 },
    // Precision: upright.
    "deep-scalp-care": { ar: 4 / 5, phone: 1, phoneWidth: 0.88, dot: 0.83 },
    // Renewal: the widest.
    "featured-treatment": { ar: 21 / 9, phone: 16 / 9, phoneWidth: 1, dot: 0 },
  };

/** The site's photograph corner, and the small photographs' in the row. */
const RADIUS = 24;
const RADIUS_SMALL = 16;

/** Stacked: one column (unfolding-collection.css). */
const STACKED = "(max-width: 760px)";
const watchStacked = (notify: () => void) => {
  const query = window.matchMedia(STACKED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const isStacked = () => window.matchMedia(STACKED).matches;

/** The acknowledgement before the layout changes, and the change itself. */
const ACKNOWLEDGE = 150;
const MOVE = 0.5;
/** The site's calm ease, in and out (index.css, --btn-rise-ease). */
const MOVE_EASE = [0.45, 0, 0.25, 1] as const;
const moveEase = cubicBezier(...MOVE_EASE);
const LAYOUT = { layout: { duration: MOVE, ease: MOVE_EASE } } as const;

/** The photographs' travel needs motion's layout animations: fetched once
    the page has drawn (src/lib/motionLayout.ts), not with it. Until they
    arrive a choice still works; the layout simply changes at once. */
const layoutFeatures = () => import("@/lib/motionLayout").then((module) => module.default);

/** The maidenhair ground (public/images/backgrounds), as the Destination
    Gallery's (src/sections/DestinationGallery.tsx). */
const FERN = "/images/backgrounds/leaf-ground-09.png";

const ids = treatmentCategories.map((category) => category.id);
const isId = (value: unknown): value is TreatmentId => ids.includes(value as TreatmentId);

/** The category an address names: its own id ("#hair-care"), or one of its
    sessions' ("#tension-relief-therapy", field guide W09). */
function categoryOf(name: string): TreatmentId | null {
  if (isId(name)) return name;
  const owner = treatmentCategories.find((category) =>
    category.sessions.some((session) => session.id === name),
  );
  return owner ? owner.id : null;
}

/** The category left open in this history entry, or named by the address
    ("#scalp-spa"). */
function rememberedCategory(): TreatmentId | null {
  const kept = (window.history.state as { ucOpen?: string } | null)?.ucOpen;
  const named = categoryOf(decodeURIComponent(window.location.hash.slice(1)));
  const id = kept ?? named;
  return isId(id) ? id : null;
}

/** "60% 40%" as two shares of the spare picture. */
function focusOf(focus: string): [number, number] {
  const [x, y] = focus.split(/\s+/).map((part) => Number.parseFloat(part) / 100);
  return [Number.isFinite(x) ? x : 0.5, Number.isFinite(y) ? y : 0.5];
}

/** How far the floating header reaches down the screen. */
function headerReach() {
  const header = document.querySelector<HTMLElement>(".site-header");
  const foot = header ? header.getBoundingClientRect().bottom : 0;
  return Math.min(Math.max(foot, 0), 140);
}

type Point = { x: number; y: number };
type Line =
  | { kind: "spine"; path: string }
  | { kind: "thread"; path: string; shift: [number, number]; branch: string };

/** The stacked line: down through the dots, which all stand in one column,
    each stretch bowed a little (`sway`) to one side, then the other. */
function spine(points: Point[], sway: number) {
  // From the first dot (Scalp Care), not the section's top (the owner,
  // 21 December 2026: "start from scalp care instead of connect from hero").
  const [first] = points;
  let path = `M${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  let from: Point = first;
  points.forEach((to, index) => {
    if (index === 0) return;
    const middle = (from.y + to.y) / 2;
    const bow = sway * (index % 2 ? 1 : -1);
    path += ` C${(from.x + bow).toFixed(1)} ${middle.toFixed(1)} ${(to.x + bow).toFixed(1)} ${middle.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
    from = to;
  });
  return path;
}

/**
 * The collage's line, after the owner's drawing (11 December 2026): one
 * sweep from the section's upper edge down between the photographs. It
 * turns upright beside each photograph in turn (left, right, left, right:
 * the dots, placed by CSS) and comes to rest on the wide one.
 *
 * `LEAN`: how far to the right of the first dot it sets out, for each
 * pixel it has to come down. `STRETCHES`: each stretch's two handles as
 * shares of its own width and height ([out x, out y, in x, in y]), fitted
 * to the drawing, so the line keeps its shape at every width. A handle
 * with no x share stands upright, which keeps the turns smooth.
 */
const LEAN = 0.66;
const STRETCHES: [number, number, number, number][] = [
  [0.2, 0.15, 0, 0.35],
  // Scalp Care to the next dot: one C curve, no S (the owner, 21 December
  // 2026). It leaves the first dot level and comes down into the next.
  [0.55, 0, 0, 0.55],
  // A long fall from the wide photograph, a tight turn beside Hair Care.
  [0, 0.5, 0, 0.15],
  [0, 0.4, 0, 0.45],
  [0, 0.4, 0.05, 0.45],
];

function weave(points: Point[], above: number) {
  // From the first dot (Scalp Care), not the section's top edge (the
  // owner, 21 December 2026: "start from scalp care instead of connect from
  // hero"). `above` and LEAN shaped the old lead-in from the top, kept for
  // reference.
  void above;
  void LEAN;
  const [first] = points;
  const at = (value: number) => value.toFixed(1);
  let from: Point = first;
  let path = `M${at(from.x)} ${at(from.y)}`;
  points.forEach((to, index) => {
    if (index === 0) return;
    const [ax, ay, bx, by] = STRETCHES[index] ?? [0, 0.5, 0, 0.5];
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    path += ` C${at(from.x + ax * dx)} ${at(from.y + ay * dy)} ${at(to.x - bx * dx)} ${at(to.y - by * dy)} ${at(to.x)} ${at(to.y)}`;
    from = to;
  });
  return path;
}

type Arch = ReturnType<typeof archFor>;

/** How far down its box the arch lies at `x`: the arch's stretches are the
    trial collection's (valley, apex, valley; handles at 45% and 55% of each
    span), so its height at any point is found on the same curve. */
function archAt(arch: Arch, centres: number[], x: number) {
  const top = arch.parts[0].y;
  const foot = arch.height - top;
  const stops: [number, number][] = [[0, foot]];
  centres.forEach((centre, index) => {
    stops.push([centre, top]);
    const next = centres[index + 1];
    stops.push([next === undefined ? arch.width : (centre + next) / 2, foot]);
  });
  for (let index = 0; index < stops.length - 1; index++) {
    const [x0, y0] = stops[index];
    const [x1, y1] = stops[index + 1];
    if (x < x0 || x > x1) continue;
    const span = x1 - x0;
    let low = 0;
    let high = 1;
    for (let step = 0; step < 24; step++) {
      const t = (low + high) / 2;
      const u = 1 - t;
      const at = x0 + span * (3 * u * u * t * 0.45 + 3 * u * t * t * 0.55 + t * t * t);
      if (at < x) low = t;
      else high = t;
    }
    const t = (low + high) / 2;
    const u = 1 - t;
    return y0 * (u * u * u + 3 * u * u * t) + y1 * (3 * u * t * t + t * t * t);
  }
  return foot;
}

function Sign() {
  return (
    <svg className="uc-sign" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 3.5v13M3.5 10h13" />
    </svg>
  );
}

/** One treatment: its name, duration, statement, any options, and its own page
    where it has one. */
function Entry({ session, index }: { session: MenuSession; index: number }) {
  const detail = treatmentDetailLinks[session.name];
  return (
    <li
      className="tp-entry uc-entry"
      id={session.id || undefined}
      style={{ "--i": index + 1 } as CSSProperties}
    >
      <div className="tp-entry-head">
        <h3 className="tp-entry-name">{session.name}</h3>
        {session.minutes ? (
          <p className="tp-entry-time">{fill(ui.minutes, { n: session.minutes })}</p>
        ) : null}
      </div>
      <p className="tp-entry-body">{sessionLine(session)}</p>
      {session.choice ? (
        <>
          <p className="tp-entry-body">{session.choice.label}</p>
          <ul className="session-options">
            {session.choice.options.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
        </>
      ) : null}
      {detail ? (
        <a className="session-detail-link tp-entry-link" {...linkProps(detail.href)}>
          {detail.label} <Arrow />
        </a>
      ) : null}
    </li>
  );
}

export function TreatmentCollection() {
  const uid = useId();
  const reduce = useReducedMotion() ?? false;
  const stacked = useSyncExternalStore(watchStacked, isStacked);
  /** The category that is open (the layout as it stands). */
  const [open, setOpen] = useState<TreatmentId | null>(rememberedCategory);
  /** A choice being acknowledged: where the layout is about to go. */
  const [heading, setHeading] = useState<{ to: TreatmentId | null } | null>(null);
  /** The category that was open just before: its name arrives last. */
  const [returned, setReturned] = useState<TreatmentId | null>(null);
  /** How many times the layout has changed: its parity restarts the
      arrival of the row's dots (unfolding-collection.css). */
  const [moves, setMoves] = useState(0);
  const [line, setLine] = useState<Line | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const anchors = useRef<(HTMLSpanElement | null)[]>([]);
  const toggles = useRef<(HTMLButtonElement | null)[]>([]);
  const openRef = useRef(open);
  const timer = useRef(0);
  /** What the layout change has to carry across: the gallery's height
      before it, and which category the page should keep in view. */
  const carry = useRef<{ height: number; follow: TreatmentId | null; top: number } | null>(null);
  const heightTween = useRef<Animation | null>(null);
  const stopGlide = useRef<(() => void) | null>(null);

  /** Photographs travel only on wide screens, and only with motion. */
  const travel = !reduce && !stacked;
  /** The layout: motion measures the photographs when this changes, and
      the line is drawn afresh. */
  const layoutKey = `${open ?? "none"}|${stacked ? "stack" : "wide"}`;

  /* ---- Choosing ---- */

  const settle = useCallback((to: TreatmentId | null) => {
    const stage = stageRef.current;
    const was = openRef.current;
    if (to === was) {
      setHeading(null);
      return;
    }
    const follow = to ?? was;
    const item = follow ? items.current[ids.indexOf(follow)] : null;
    carry.current = stage
      ? {
          height: stage.getBoundingClientRect().height,
          follow,
          top: item ? item.getBoundingClientRect().top : 0,
        }
      : null;
    openRef.current = to;
    setReturned(was);
    setMoves((count) => count + 1);
    setOpen(to);
    setHeading(null);
    // Kept with this history entry (no new entry): coming back from a
    // treatment page finds the same category open.
    window.history.replaceState({ ...window.history.state, ucOpen: to ?? "" }, "");
  }, []);

  const choose = useCallback(
    (id: TreatmentId) => {
      const current = heading ? heading.to : openRef.current;
      const to = current === id ? null : id;
      // Leaving a category from inside it (its close control, a link):
      // the keyboard goes back to the category's own control.
      const index = ids.indexOf(openRef.current ?? id);
      const active = document.activeElement;
      const toggle = toggles.current[index];
      if (active && active !== toggle && items.current[index]?.contains(active)) {
        toggle?.focus({ preventScroll: true });
      }
      window.clearTimeout(timer.current);
      if (!travel) {
        settle(to);
        return;
      }
      if (to === openRef.current) {
        // Back to where it already is: nothing to move.
        setHeading(null);
        return;
      }
      setHeading({ to });
      timer.current = window.setTimeout(() => settle(to), ACKNOWLEDGE);
    },
    [heading, settle, travel],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Coming back (the browser's Back button): the page is drawn by script,
  // so the browser's own return to the place can come before there is a
  // page to return to. The place is kept with the history entry as the
  // visitor scrolls, and put back here. Arriving by a category's link
  // ("#hair-care"): the gallery is brought just clear of the header.
  useLayoutEffect(() => {
    const kept = window.history.state as { ucOpen?: string; ucScroll?: number } | null;
    const [arrival] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const stage = stageRef.current;
    if (arrival?.type === "back_forward" && typeof kept?.ucScroll === "number") {
      if (Math.abs(window.scrollY - kept.ucScroll) > 4) {
        window.scrollTo({ top: kept.ucScroll, behavior: "instant" });
      }
    } else if (stage && openRef.current && !kept?.ucOpen) {
      const top = stage.getBoundingClientRect().top + window.scrollY - headerReach() - 24;
      window.scrollTo({ top, behavior: "instant" });
    }
    let wait = 0;
    const keep = () => {
      window.clearTimeout(wait);
      wait = window.setTimeout(() => {
        window.history.replaceState(
          { ...window.history.state, ucScroll: Math.round(window.scrollY) },
          "",
        );
      }, 200);
    };
    window.addEventListener("scroll", keep, { passive: true });
    return () => {
      window.clearTimeout(wait);
      window.removeEventListener("scroll", keep);
    };
  }, []);

  // A link to a category ("#hair-care") opens it.
  useEffect(() => {
    const onHash = () => {
      const id = categoryOf(decodeURIComponent(window.location.hash.slice(1)));
      if (id && id !== openRef.current) {
        window.clearTimeout(timer.current);
        settle(id);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [settle]);

  /* ---- The layout has changed: the height follows, the page keeps the
     chosen category in view ---- */

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const carried = carry.current;
    carry.current = null;
    if (!stage || !carried) return;
    stopGlide.current?.();
    heightTween.current?.cancel();
    const index = carried.follow ? ids.indexOf(carried.follow) : -1;
    const item = index < 0 ? null : items.current[index];
    const clear = headerReach();

    if (stacked) {
      // The treatments unfold beneath the photograph (CSS). While they do,
      // and while another category closes above, the chosen photograph is
      // held where it is, or brought just clear of the header.
      if (!item) return;
      const rest = clear + 12;
      const far = carried.top < rest - 8 || carried.top > rest + window.innerHeight * 0.3;
      const aim = openRef.current ? (far ? rest : carried.top) : Math.max(carried.top, rest);
      if (reduce) {
        window.scrollBy({ top: item.getBoundingClientRect().top - aim, behavior: "instant" });
        return;
      }
      const began = performance.now();
      let frame = 0;
      const stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("keydown", stop);
        stopGlide.current = null;
      };
      const step = (now: number) => {
        const t = Math.min(1, (now - began) / (MOVE * 1000 + 40));
        const want = carried.top + (aim - carried.top) * moveEase(t);
        const have = item.getBoundingClientRect().top;
        if (Math.abs(have - want) > 0.5) {
          window.scrollBy({ top: have - want, behavior: "instant" });
        }
        if (t < 1) frame = requestAnimationFrame(step);
        else stop();
      };
      window.addEventListener("wheel", stop, { passive: true });
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("keydown", stop);
      stopGlide.current = stop;
      frame = requestAnimationFrame(step);
      return;
    }

    // Wide: where the page should rest. Open: the gallery's top just clear
    // of the header, so the row and the spread are both in view. Closed:
    // the category that has just closed, if it lies outside the screen.
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    let rest: number | null = null;
    if (openRef.current) {
      rest = stageTop - clear - 24;
    } else if (item) {
      const top = stageTop + item.offsetTop;
      const foot = top + item.offsetHeight;
      const outside =
        top < window.scrollY + clear + 8 || foot > window.scrollY + window.innerHeight - 8;
      if (outside) rest = top - clear - 24;
    }
    if (rest !== null && Math.abs(rest - window.scrollY) < 12) rest = null;

    if (reduce) {
      if (rest !== null) window.scrollTo({ top: rest, behavior: "instant" });
      return;
    }

    // The gallery's own height eases from what it was to what it is, in
    // step with the photographs, so the page beneath moves with them.
    const height = stage.offsetHeight;
    if (Math.abs(height - carried.height) > 1) {
      heightTween.current = stage.animate(
        [{ height: `${carried.height}px` }, { height: `${height}px` }],
        { duration: MOVE * 1000, easing: `cubic-bezier(${MOVE_EASE.join(",")})` },
      );
    }
    if (rest !== null) {
      // The page glides there on the same curve. The visitor's own
      // scrolling always wins.
      const from = window.scrollY;
      const to = rest;
      const began = performance.now();
      let frame = 0;
      const stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("keydown", stop);
        stopGlide.current = null;
      };
      const step = (now: number) => {
        const t = Math.min(1, (now - began) / (MOVE * 1000));
        window.scrollTo({ top: from + (to - from) * moveEase(t), behavior: "instant" });
        if (t < 1) frame = requestAnimationFrame(step);
        else stop();
      };
      window.addEventListener("wheel", stop, { passive: true });
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("keydown", stop);
      stopGlide.current = stop;
      frame = requestAnimationFrame(step);
    }
  }, [open, reduce, stacked]);

  useEffect(
    () => () => {
      stopGlide.current?.();
      heightTween.current?.cancel();
    },
    [],
  );

  /* ---- The line: drawn to the dots as they are laid out ---- */

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let drawn = "";
    const measure = () => {
      // Laid-out places (offsets), so a photograph in flight is measured
      // where it is going, not where it is.
      const points: Point[] = [];
      for (let index = 0; index < ids.length; index++) {
        const item = items.current[index];
        const anchor = anchors.current[index];
        if (!item || !anchor) return;
        points.push({
          x: item.offsetLeft + anchor.offsetLeft + anchor.offsetWidth / 2,
          y: item.offsetTop + anchor.offsetTop + anchor.offsetHeight / 2,
        });
      }
      const chosen = openRef.current ? ids.indexOf(openRef.current) : -1;
      let next: Line;
      let drop = 0;
      if (stacked) {
        next = { kind: "spine", path: spine(points, 5) };
      } else if (chosen < 0) {
        // The collage: from the section's upper edge.
        const section = stage.closest(".uc");
        const above = section
          ? stage.getBoundingClientRect().top - section.getBoundingClientRect().top
          : 0;
        next = { kind: "spine", path: weave(points, above) };
      } else {
        // Open: the trial collection's arch across the whole page, an apex
        // at the dot under each small photograph. The chosen dot rides the
        // same line where it passes over the space between the photograph
        // and its treatments, and the line comes down from it.
        const reach = stage.getBoundingClientRect().left;
        const width = document.documentElement.clientWidth;
        const row = points.filter((_, index) => index !== chosen);
        const centres = row.map((point) => point.x + reach).sort((a, b) => a - b);
        const arch = archFor(width, centres);
        const item = items.current[chosen]!;
        const band = row[0].y;
        const x = points[chosen].x;
        drop = archAt(arch, centres, x + reach) - arch.parts[0].y;
        next = {
          kind: "thread",
          path: arch.path,
          shift: [-reach, band - arch.parts[0].y],
          branch: `M${x.toFixed(1)} ${(band + drop).toFixed(1)}V${(item.offsetTop + item.offsetHeight).toFixed(1)}`,
        };
      }
      // The chosen dot's place on the line (unfolding-collection.css).
      items.current.forEach((item, index) => {
        if (index === chosen && drop) item?.style.setProperty("--uc-drop", `${drop.toFixed(1)}px`);
        else item?.style.removeProperty("--uc-drop");
      });
      const key = JSON.stringify(next);
      if (key === drawn) return;
      drawn = key;
      setLine(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    // The page can widen while the gallery (at its full width) does not.
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [layoutKey, stacked]);

  /* ---- The gallery ---- */

  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };

  return (
    <LazyMotion features={layoutFeatures} strict>
      <section
        className="uc"
        aria-label={page.navLabel}
        data-open={open ? "" : undefined}
        data-busy={heading ? "" : undefined}
      >
        {/* The botanical ground (decoration). */}
        <div className="uc-fern uc-fern--top" aria-hidden="true" style={fern} />
        <div className="uc-fern uc-fern--foot" aria-hidden="true" style={fern} />

        <div className="uc-inner">
          <p className="uc-eyebrow">{page.navLabel}</p>

          <div
            className="uc-stage"
            ref={stageRef}
            data-open={open ? "" : undefined}
            data-turn={moves ? moves % 2 : undefined}
          >
            {/* The line (decoration); the dots themselves belong to the
              categories. Drawn afresh for every layout. */}
            <svg className="uc-line" aria-hidden="true" focusable="false">
              {line?.kind === "spine" ? (
                <path key={layoutKey} d={line.path} pathLength={1} />
              ) : line ? (
                <g key={layoutKey}>
                  <path
                    d={line.path}
                    pathLength={1}
                    transform={`translate(${line.shift[0]} ${line.shift[1]})`}
                  />
                  <path className="uc-line-branch" d={line.branch} pathLength={1} />
                </g>
              ) : null}
            </svg>

            {treatmentCategories.map((category: Treatment, index) => {
              const { id } = category;
              const shape = SHAPES[id];
              const entry = mediaEntry(category.image.src);
              const [fx, fy] = focusOf(category.focus);
              const isOpen = open === id;
              const more = treatmentCategoryLinks[id];
              const titleId = `${uid}-${id}-title`;
              const countId = `${uid}-${id}-count`;
              const panelId = `${uid}-${id}-panel`;
              const small = !stacked && open !== null && !isOpen;
              const toggle = () => choose(id);
              const onLabel = (event: MouseEvent<HTMLDivElement>) => {
                // Open: only its controls close it, not the words around them.
                if (isOpen && !(event.target as Element).closest("button")) return;
                toggle();
              };
              const onKey = (event: KeyboardEvent<HTMLElement>) => {
                if (event.key === "Escape" && isOpen) {
                  event.stopPropagation();
                  toggle();
                }
              };
              return (
                <section
                  key={id}
                  id={id}
                  ref={(node) => {
                    items.current[index] = node;
                  }}
                  className="uc-item"
                  aria-labelledby={titleId}
                  data-k={index + 1}
                  data-open={isOpen ? "" : undefined}
                  data-leaving={heading && isOpen ? "" : undefined}
                  data-arriving={heading?.to === id ? "" : undefined}
                  data-returned={returned === id && !isOpen ? "" : undefined}
                  onKeyDown={onKey}
                  style={
                    {
                      "--uc-ar": shape.ar,
                      "--uc-ar-m": shape.phone,
                      "--uc-pw": shape.phoneWidth,
                      "--uc-at": shape.dot,
                      "--uc-nr": entry ? entry.width / entry.height : shape.ar,
                      "--uc-fx": fx,
                      "--uc-fy": fy,
                    } as CSSProperties
                  }
                >
                  {/* The photograph: one element in every state. Its frame is
                    measured and moved by motion; the picture inside keeps
                    its own proportions, so it is never stretched. A click
                    on it is the pointer's shortcut to the control below. */}
                  <m.div
                    className="uc-photo"
                    layout={travel}
                    layoutDependency={layoutKey}
                    transition={LAYOUT}
                    style={{
                      backgroundColor: mediaColor(category.image.src),
                      borderRadius: small ? RADIUS_SMALL : RADIUS,
                    }}
                    onClick={toggle}
                  >
                    <m.div
                      className="uc-cover"
                      layout={travel}
                      layoutDependency={layoutKey}
                      transition={LAYOUT}
                    >
                      <img
                        {...responsive(
                          category.image.src,
                          id === "featured-treatment"
                            ? "(max-width: 760px) 100vw, 900px"
                            : "(max-width: 760px) 100vw, 640px",
                        )}
                        width={entry?.width}
                        height={entry?.height}
                        alt={category.image.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </m.div>
                  </m.div>

                  {/* This category's dot on the line (decoration). */}
                  <m.span
                    ref={(node: HTMLSpanElement | null) => {
                      anchors.current[index] = node;
                    }}
                    className="uc-anchor"
                    aria-hidden="true"
                    layout={travel ? "position" : false}
                    layoutDependency={layoutKey}
                    transition={LAYOUT}
                  />

                  <m.div
                    className="uc-label"
                    layout={travel ? "position" : false}
                    layoutDependency={layoutKey}
                    transition={LAYOUT}
                    onClick={onLabel}
                  >
                    <span className="uc-no" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="uc-title" id={titleId}>
                      <button
                        ref={(node) => {
                          toggles.current[index] = node;
                        }}
                        type="button"
                        className="uc-toggle"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-describedby={countId}
                      >
                        {category.name}
                      </button>
                    </h2>
                    <p className="uc-count" id={countId}>
                      {ui.collection.count[category.sessions.length] ??
                        String(category.sessions.length)}
                    </p>
                    {isOpen ? (
                      <button
                        type="button"
                        className="uc-close"
                        aria-label={fill(ui.collection.closeNamed, { name: category.name })}
                      >
                        {ui.collection.close}
                        <Sign />
                      </button>
                    ) : (
                      <Sign />
                    )}
                  </m.div>

                  {/* The category's treatments: always in the page, inert
                    until the category is open. */}
                  <div className="uc-panel" id={panelId} inert={!isOpen}>
                    <div className="uc-clip">
                      <div className="uc-panel-inner">
                        <p className="uc-intro" style={{ "--i": 0 } as CSSProperties}>
                          {categoryIntro(category)}
                        </p>
                        <ul className="tp-entries uc-entries">
                          {category.sessions.map((session, at) => (
                            <Entry key={session.name} session={session} index={at} />
                          ))}
                        </ul>
                        {more ? (
                          <a
                            className="session-detail-link tp-category-link uc-more"
                            style={{ "--i": category.sessions.length + 1 } as CSSProperties}
                            {...linkProps(more.href)}
                          >
                            {more.label} <Arrow />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <p className="tp-note">{page.timeNote}</p>
        </div>
      </section>
    </LazyMotion>
  );
}
