/* ---------------------------------------------------------------------------
 * 03 Individual sessions → 04 The product range, as one continuous scene.
 *
 * One pinned stage (.range-stage, sticky) sits behind both sections:
 *   - first the chosen treatment's photograph, full-bleed with the same
 *     focal point as its box in Section 02, so "entering the reflection"
 *     (src/lib/reflection.ts) lands on an identical picture;
 *   - then, scrubbed by scroll, a parallax lift: the treatment photograph
 *     is lifted away upwards (clipped from the bottom, the picture drifting
 *     more slowly) to reveal the one wide photograph of the KOMO range
 *     rising into place beneath, its crop easing to the full frame;
 *     a softly blurred sprig of Hero 1's foliage comes in at the outer
 *     upper-left edge, clear of every label; the heading, link and hotspots
 *     settle last.
 * Section 03's content (title, sessions, "Back to treatments") scrolls over
 * the stage on a lightly shaded glass panel; at least one screen tall, taller
 * when the content needs it. The product list follows beneath the stage in
 * normal flow. Both sections are adjacent: no blank band between them.
 *
 * SECTION 03 IS CONDITIONAL. It exists only once the visitor has explicitly
 * chosen a care category in Section 02 (src/lib/treatmentChoice.ts), and
 * then shows that category's treatments alone. Until then nothing of it is
 * rendered: no section, no space, no photograph, and the products follow
 * the gallery directly, arriving on the same scroll-led entrance without
 * the treatment photograph in front. Choosing another category replaces
 * the content in place. Arriving through "Explore", the title and sessions
 * come in once the photograph has settled.
 *
 * Products (04, KOMO Ritual Collection V1.1): the photograph fills the
 * screen. Each pictured product on the price list has a quiet circle on its
 * bottle, a frosted glass card beside the photograph (three on the left,
 * four on the right) and one curved line joining the two. They arrive one
 * product at a time, once per page visit; afterwards everything stays. A
 * card and its circle highlight each other (pointer, focus or tap). Wash,
 * Care and Nourish sit in one glass dock at the foot: choosing one gently
 * emphasises its products and nothing is hidden or moved. Where the cards
 * have no room beside the photograph (tablets upright, phones) they follow
 * beneath it in the page's normal flow.
 *
 * Reduced motion: no crossfade, crop change, entrance or light sweep; the
 * whole composition is simply there and its highlight states still work.
 * ------------------------------------------------------------------------- */
import { isBuilt, isLive, linkProps } from "@/content/routes";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Droplets, Leaf, Waves } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { images } from "@/content/images";
import { SIZES, responsive } from "@/lib/media";
import {
  productRange,
  rangeCategories,
  rangeProducts,
  type RangeCategory,
} from "@/content/productRange";
import {
  ANSWER_LEAD,
  ANSWER_TAG,
  BACK_TO_TREATMENTS,
  LEARN_MORE,
  SOLUTIONS_EYEBROW,
  SESSIONS_MISSING,
  TREATMENT_PAGES,
  treatmentById,
  type MenuSession,
} from "@/content/treatments";
import { REFLECTION_ENTERED, leaveReflection } from "@/lib/reflection";

import { useTreatment } from "@/lib/treatmentChoice";
import { PHASE1_HOME, home } from "@/content/home";
import { concerns, type Concern } from "@/content/concernDiscovery";
import {
  treatmentBox,
  treatmentPhoto,
  treatmentsRest,
  treatmentsScrollY,
} from "@/sections/Concerns";
import { fill, ui } from "@/content/ui";

/** The range's heading, line and link: the Phase 1 field guide's "What’s
    in the bottle?" on the English site (src/content/home.ts), the range's
    own words on the Chinese site. */
const RANGE_WORDS = PHASE1_HOME
  ? home.products
  : { heading: productRange.heading, intro: productRange.intro, link: productRange.link };

gsap.registerPlugin(ScrollTrigger);

/** One session: its name, its duration where the menu gives one, and its
    focus or its options. Nothing else (no price, no further copy). */
/** One session. Where Section 03 answers a concern, the session or the
    options that speak to it are marked (`data-answer`). */
const sessionItem = (session: MenuSession, answer: Concern["answer"] | null) => {
  const options = session.choice?.options ?? [];
  const answers =
    !!answer &&
    (!!answer.sessions?.includes(session.name) ||
      options.some((option) => answer.options?.includes(option)));
  return (
    <li key={session.name} className="session-choice" data-answer={answers || undefined}>
      <h3 className="session-choice-name">
        {session.name}
        {answers ? <span className="session-answer-tag">{ANSWER_TAG}</span> : null}
      </h3>
      {session.minutes ? (
        <p className="session-choice-time">{fill(ui.minutes, { n: session.minutes })}</p>
      ) : null}
      {session.focus ? <p className="session-choice-body">{session.focus}</p> : null}
      {session.choice ? (
        <>
          <p className="session-choice-body">{session.choice.label}</p>
          <ul className="session-options">
            {session.choice.options.map((option) => (
              <li key={option} data-answer={answer?.options?.includes(option) || undefined}>
                {option}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </li>
  );
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(REDUCED_MOTION).matches);
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const spotted = rangeProducts.filter((item) => item.spot);

/* Product cards (KOMO Ritual Collection V1.1). Every product with a hotspot
   has a frosted glass card: three in a column on the left of the screen,
   four on the right, each joined to its circle by one curved line. Within a
   column the cards follow the order of their products in the photograph, so
   no two lines cross. */
const CARD_SIDE: Record<string, "left" | "right"> = {
  "anti-dandruff-shampoo": "left",
  "soothing-shampoo": "left",
  "scalp-oil-balancing-essence": "left",
  "oil-control-shampoo": "right",
  "colour-care-shampoo": "right",
  "silky-smooth-conditioner": "right",
  "scalp-hydrating-essence": "right",
};
/** Top to bottom within each column. */
const CARD_ORDER = [
  "anti-dandruff-shampoo",
  "soothing-shampoo",
  "scalp-oil-balancing-essence",
  "oil-control-shampoo",
  "colour-care-shampoo",
  "silky-smooth-conditioner",
  "scalp-hydrating-essence",
];
/** The entrance: one product after another, alternating sides. Fixed, never
    shuffled. */
const REVEAL_ORDER = [
  "oil-control-shampoo",
  "anti-dandruff-shampoo",
  "colour-care-shampoo",
  "soothing-shampoo",
  "silky-smooth-conditioner",
  "scalp-hydrating-essence",
  "scalp-oil-balancing-essence",
];
/** Entrance timings, in seconds. */
const REVEAL = {
  wait: 0.15,
  stagger: 0.18,
  spot: 0.25,
  line: 0.45,
  lineAt: 0.1,
  card: 0.55,
  cardAt: 0.32,
  sweepAt: 0.5,
  dock: 0.6,
};
/** The light sweep, in milliseconds. */
const SWEEP_MS = 1200;
const SWEEP_REST_MS = 1700;

/** A product's approved short line: the first sentence of its description
    (the price list's own summary). Used where the full text has no room. */
const shortLine = (text: string) => {
  const end = text.indexOf(". ");
  if (end >= 0) return text.slice(0, end + 1);
  // The Chinese site: the first sentence ends at its full stop.
  const stop = text.indexOf("。");
  return stop < 0 || stop === text.length - 1 ? text : text.slice(0, stop + 1);
};

const cards = CARD_ORDER.flatMap((slug) => {
  const item = spotted.find((product) => product.slug === slug);
  return item ? [{ ...item, spot: item.spot!, side: CARD_SIDE[slug] }] : [];
});
type Card = (typeof cards)[number];

/** Wash, Care and Nourish: approved icons and supporting lines. */
const CATEGORY_DOCK: Record<RangeCategory, { icon: typeof Leaf; note: string }> = {
  wash: { icon: Droplets, note: ui.rangeNotes.wash },
  care: { icon: Waves, note: ui.rangeNotes.care },
  nourish: { icon: Leaf, note: ui.rangeNotes.nourish },
};

export function SessionsAndRange() {
  const id = useId();
  const still = useReducedMotion();
  // The committed choice: null until the visitor makes one.
  const chosen = useTreatment();
  const treatment = chosen ? treatmentById(chosen.treatment) : null;
  /** The concern Section 03 answers, when it was opened from one. */
  const concern = chosen?.concern
    ? (concerns.find(
        (item): item is Concern => item.kind === "concern" && item.id === chosen.concern,
      ) ?? null)
    : null;
  /** The scene's photograph: the concern's own, when opened from one (the
      very picture that grew from Section 02), else the treatment's. */
  const scene = concern ?? treatment;
  const hasSessions = treatment !== null;
  const journeyRef = useRef<HTMLDivElement>(null);
  const sessionsRef = useRef<HTMLElement>(null);
  const rangeRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const rangeTabsId = useId();
  /** The category the visitor has chosen in the dock, if any: its products
      are highlighted and the others step back to half strength. Choosing it
      again clears it. */
  const [category, setCategory] = useState<RangeCategory | null>(null);
  /** Phones: the category tab open beneath the photograph (Wash first). */
  const [tab, setTab] = useState<RangeCategory>("wash");
  const stillRef = useRef(still);
  stillRef.current = still;

  // ---- One product's card, line and circle, together -------------------
  const parts = (slug: string) =>
    Array.from(rangeRef.current?.querySelectorAll<HTMLElement>(`[data-product="${slug}"]`) ?? []);
  const lastSweep = useRef(new Map<Element, number>());
  /** One pass of soft light across a glass surface. Never restarted while
      it runs, nor straight after (pointer moving between a card and its
      own circle). */
  const sweepOver = (surface: Element | null | undefined) => {
    const light = surface?.querySelector<HTMLElement>(".range-sweep i");
    if (!surface || !light || stillRef.current) return;
    if (!(surface as HTMLElement).offsetParent) return;
    const now = performance.now();
    if (now - (lastSweep.current.get(surface) ?? -Infinity) < SWEEP_REST_MS) return;
    lastSweep.current.set(surface, now);
    light.animate(
      [
        { transform: "translateX(-160%) skewX(-24deg)", opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { opacity: 1, offset: 0.65 },
        { transform: "translateX(400%) skewX(-24deg)", opacity: 0 },
      ],
      { duration: SWEEP_MS, easing: "ease-in-out" },
    );
  };
  const sweep = (slug: string) =>
    parts(slug)
      .filter((part) => part.classList.contains("range-card"))
      .forEach(sweepOver);
  /** The product kept highlighted after a tap or click on its circle. */
  const held = useRef<string | null>(null);
  const setOn = (slug: string, on: boolean) => {
    if (!on && held.current === slug) return;
    parts(slug).forEach((part) => {
      if (on) part.dataset.on = "";
      else delete part.dataset.on;
    });
    if (on) sweep(slug);
  };
  const hold = (slug: string | null) => {
    const before = held.current;
    held.current = slug;
    if (before && before !== slug) setOn(before, false);
    if (slug) setOn(slug, true);
  };
  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (held.current && !(event.target as Element).closest("[data-product]")) hold(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, []);
  const hover = (slug: string) => ({
    onPointerEnter: () => setOn(slug, true),
    onPointerLeave: () => setOn(slug, false),
    onFocus: () => setOn(slug, true),
    onBlur: () => setOn(slug, false),
  });

  // ---- The entrance: once per page visit --------------------------------
  const revealStarted = useRef(false);
  const revealTimeline = useRef<gsap.core.Timeline | null>(null);
  const revealParts = (slug: string) => {
    const root = pinRef.current;
    return {
      spot: root?.querySelector<HTMLElement>(`[data-spot="${slug}"]`) ?? null,
      line: root?.querySelector<SVGPathElement>(`[data-line="${slug}"]`) ?? null,
      card: root?.querySelector<HTMLElement>(`[data-card="${slug}"]`) ?? null,
    };
  };
  /** Everything straight to its resting state (reduced motion, or the
      scene rebuilt after the entrance has played). */
  const showAll = () => {
    revealStarted.current = true;
    revealTimeline.current?.kill();
    cards.forEach(({ slug }) => {
      const { spot, line, card } = revealParts(slug);
      if (spot) gsap.set(spot, { autoAlpha: 1 });
      if (line) gsap.set(line, { "--draw": 1 });
      if (card) gsap.set(card, { autoAlpha: 1, "--out": 1 });
    });
    if (dockRef.current) gsap.set(dockRef.current, { autoAlpha: 1 });
  };
  /** Product by product: its circle appears, its line is drawn from the
      circle to the card, the card comes in moving a little outwards, and
      light passes over it once. Each starts before the last has finished.
      The category dock follows towards the end. */
  const reveal = () => {
    if (revealStarted.current) return;
    revealStarted.current = true;
    const tl = gsap.timeline({ delay: REVEAL.wait });
    REVEAL_ORDER.forEach((slug, index) => {
      const { spot, line, card } = revealParts(slug);
      const at = index * REVEAL.stagger;
      if (spot) tl.to(spot, { autoAlpha: 1, duration: REVEAL.spot, ease: "power1.out" }, at);
      if (line)
        tl.to(
          line,
          { "--draw": 1, duration: REVEAL.line, ease: "power1.inOut" },
          at + REVEAL.lineAt,
        );
      if (card) {
        tl.to(
          card,
          { autoAlpha: 1, "--out": 1, duration: REVEAL.card, ease: "power2.out" },
          at + REVEAL.cardAt,
        );
        tl.call(() => sweepOver(card), [], at + REVEAL.sweepAt);
      }
    });
    const dock = dockRef.current;
    if (dock) {
      const at = (REVEAL_ORDER.length - 1) * REVEAL.stagger + REVEAL.cardAt;
      tl.to(dock, { autoAlpha: 1, duration: REVEAL.dock, ease: "power1.out" }, at);
      tl.call(() => sweepOver(dock), [], at + 0.25);
    }
    revealTimeline.current = tl;
  };
  useEffect(() => () => void revealTimeline.current?.kill(), []);

  // Reduced motion: no entrance, the whole composition is simply there.
  useEffect(() => {
    if (still) showAll();
  }, [still]);

  // The cards beneath the photograph (narrower screens): each comes in as
  // it is reached, once.
  useEffect(() => {
    const list = rangeRef.current?.querySelector(".range-cards");
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".range-card"));
    if (still) {
      items.forEach((item) => (item.dataset.seen = ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const item = entry.target as HTMLElement;
          item.dataset.seen = "";
          observer.unobserve(item);
          window.setTimeout(() => sweepOver(item), 250);
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [still]);

  // Card positions and connector lines, in the photograph's own pixels (the
  // circles are placed as fractions of the photograph as drawn, so they stay
  // on their bottles however it is scaled or cropped). Measured again when
  // the screen, the heading, the dock or a card changes size: never per
  // frame. The cards stand beside the photograph only where they all have
  // room (data-layout="wide"); elsewhere they follow beneath it ("stack").
  useLayoutEffect(() => {
    const stage = pinRef.current?.querySelector<HTMLElement>(".range-stage");
    const frame = stage?.querySelector<HTMLElement>(".range-frame");
    const spots = frame?.querySelector<HTMLElement>(".range-spots");
    const svg = spots?.querySelector<SVGSVGElement>(".range-lines");
    const head = stage?.querySelector<HTMLElement>(".range-head");
    const list = frame?.querySelector<HTMLElement>(".range-list");
    if (!stage || !frame || !spots || !svg || !head || !list) return;
    const roomy = window.matchMedia("(min-width: 960px)");
    type Rect = { left: number; top: number; right: number; bottom: number };
    let refresh = 0;
    const layout = () => {
      const before = stage.dataset.layout;
      // Measured as the wide layout; it stays only if everything fits.
      stage.dataset.layout = "wide";
      const W = spots.offsetWidth;
      const H = spots.offsetHeight;
      const stageW = stage.offsetWidth;
      if (!W || !H || !stageW) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      // The part of the photograph on screen starts at `x0` across it.
      const x0 = (W - stageW) / 2;
      // Limits, in the photograph's pixels. A column that stands clear of the
      // heading's text (or of the dock) sideways may run alongside it: from
      // the heading's top, to just above the foot of the screen.
      const headTop = head.offsetTop - frame.offsetTop;
      const headFoot = headTop + head.offsetHeight + 12;
      const headKids = Array.from(head.children) as HTMLElement[];
      const headLeft = x0 + Math.min(...headKids.map((kid) => kid.offsetLeft));
      const headRight = x0 + Math.max(...headKids.map((kid) => kid.offsetLeft + kid.offsetWidth));
      const dockLeft = list.offsetLeft - list.offsetWidth / 2;
      const dockRight = dockLeft + list.offsetWidth;
      const dockTop = list.offsetTop - 14;
      const stageH = stage.offsetHeight;
      const stageFoot = stageH - frame.offsetTop;
      // The scene's padding: 10% of the screen all round. The cards keep
      // 10% of its width from either side, and 10% of its height from its
      // top and foot.
      const roof = stageH * 0.1 - frame.offsetTop;
      const inset = stageW * 0.1;
      const baseEm = Math.min(16, Math.max(14, stageW * 0.0085));
      const baseWidth = Math.min(300, Math.max(236, stageW * 0.2 - inset));
      // One try: the full descriptions or the short lines, at scale k, the
      // columns ending `foot` of the screen's height above its foot.
      const attempt = (copy: "full" | "short", k: number, foot: number) => {
        const margin = stageH * foot;
        spots.dataset.copy = copy;
        spots.style.setProperty("--card-em", `${Math.max(12.5, baseEm * k)}px`);
        const width = baseWidth * k;
        const placed = cards.flatMap((item) => {
          const { line, card } = revealParts(item.slug);
          if (!line || !card) return [];
          const left = item.side === "left" ? x0 + inset : x0 + stageW - inset - width;
          card.style.left = `${left}px`;
          card.style.width = `${width}px`;
          const rect: Rect = { left, top: 0, right: left + width, bottom: 0 };
          return [{ item, line, card, rect }];
        });
        // Each column: evenly spaced, centred in its room.
        let fits = true;
        for (const side of ["left", "right"] as const) {
          const column = placed.filter((part) => part.item.side === side);
          if (!column.length) continue;
          const { left, right } = column[0].rect;
          const clear = (from: number, to: number) => right + 20 < from || left - 20 > to;
          const ceiling = Math.max(roof, clear(headLeft, headRight) ? headTop : headFoot);
          const floor = clear(dockLeft, dockRight) ? stageFoot - margin : dockTop;
          const room = floor - ceiling;
          const total = column.reduce((sum, part) => sum + part.card.offsetHeight, 0);
          const spare = room - total;
          const gap = column.length > 1 ? Math.min(24, spare / (column.length - 1)) : 0;
          // 8px at the least between cards (the 8px rule).
          if (gap < 8 && column.length > 1) fits = false;
          let y = ceiling + Math.max(0, spare - gap * (column.length - 1)) / 2;
          for (const { rect, card } of column) {
            rect.top = y;
            rect.bottom = y + card.offsetHeight;
            card.style.top = `${y}px`;
            y = rect.bottom + gap;
          }
        }
        // The lines: one smooth curve from the circle's rim to the middle of
        // the card's facing edge, level at both ends.
        for (const { item, line, rect } of placed) {
          const out = item.side === "left" ? -1 : 1;
          const sx = item.spot.x * W + out * 9;
          const sy = item.spot.y * H;
          const ex = item.side === "left" ? rect.right : rect.left;
          const ey = (rect.top + rect.bottom) / 2;
          const reach = (ex - sx) * 0.5;
          line.setAttribute(
            "d",
            `M${sx.toFixed(1)} ${sy.toFixed(1)}C${(sx + reach).toFixed(1)} ${sy.toFixed(1)} ${(ex - reach).toFixed(1)} ${ey.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
          );
          const tint = svg.querySelector(`[data-tint="${item.slug}"]`);
          tint?.setAttribute("x1", sx.toFixed(1));
          tint?.setAttribute("x2", ex.toFixed(1));
          // Every card clear of every circle.
          if (
            cards.some(
              ({ spot }) =>
                spot.x * W > rect.left - 16 &&
                spot.x * W < rect.right + 16 &&
                spot.y * H > rect.top - 16 &&
                spot.y * H < rect.bottom + 16,
            )
          )
            fits = false;
        }
        return fits;
      };
      let fits = false;
      if (roomy.matches) {
        // A short screen (a 13-inch laptop's browser window) has no room
        // for four cards within the 10% padding: there the columns may run
        // nearer the foot of the screen before the cards give up and stack.
        const tries: ["full" | "short", number, number][] = [
          ["short", 1, 0.1],
          ["short", 0.93, 0.1],
          ["short", 0.86, 0.1],
          ["short", 1, 0.04],
          ["short", 0.93, 0.04],
          ["short", 0.86, 0.04],
        ];
        for (const [copy, k, foot] of tries) {
          fits = attempt(copy, k, foot);
          if (fits) break;
        }
      }
      stage.dataset.layout = fits ? "wide" : "stack";
      // The description size in use (16px where the cards stack), published
      // for the review cards, whose text follows it (.review-quote).
      document.documentElement.style.setProperty(
        "--range-card-em",
        fits ? spots.style.getPropertyValue("--card-em") : "16px",
      );
      const section = stage.closest<HTMLElement>(".range");
      if (section) section.dataset.layout = stage.dataset.layout;
      // The cards beneath the photograph come and go with the layout, so
      // the page's height changed: scroll-led sections measure again.
      if (before && before !== stage.dataset.layout) {
        cancelAnimationFrame(refresh);
        refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    };
    layout();
    const observer = new ResizeObserver(layout);
    [stage, head, list].forEach((element) => observer.observe(element));
    spots.querySelectorAll(".range-card").forEach((card) => observer.observe(card));
    roomy.addEventListener("change", layout);
    document.fonts?.ready.then(layout).catch(() => {});
    return () => {
      cancelAnimationFrame(refresh);
      observer.disconnect();
      roomy.removeEventListener("change", layout);
    };
  }, []);

  // The dock's organic curve sits beneath the selected category: its place
  // is measured from that category's button.
  useLayoutEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const place = () => {
      const button = category
        ? dock.querySelector<HTMLElement>(`[data-category="${category}"]`)
        : null;
      if (button)
        dock.style.setProperty("--curve-x", `${button.offsetLeft + button.offsetWidth / 2}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(dock);
    return () => observer.disconnect();
  }, [category]);

  // 03 → 04, scrubbed: the stage is pinned while Section 03 scrolls over it,
  // then crossfades into the range. The pin is as long as Section 03 plus
  // the crossfade and a short rest, measured from Section 03's real height.
  useLayoutEffect(() => {
    const journey = journeyRef.current;
    const sessions = sessionsRef.current;
    const pin = pinRef.current;
    if (still || !journey || !pin) return;

    // With Section 03: the pin runs its length (measured). Without it: the
    // pin is short and the products arrive as the stage scrolls in.
    const size = () => {
      if (sessions) pin.style.setProperty("--sessions-h", `${sessions.offsetHeight}px`);
      else pin.style.removeProperty("--sessions-h");
    };
    size();
    const observer = new ResizeObserver(() => {
      size();
      ScrollTrigger.refresh();
    });
    if (sessions) observer.observe(sessions);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      if (!sessions) {
        // No care chosen: the same arrival, without a treatment photograph
        // to lift away. Scrubbed from the stage coming into view to a
        // little after it is pinned.
        tl.fromTo(
          ".range-frame",
          { y: () => window.innerHeight * 0.12 },
          { y: 0, duration: 0.7, ease: "sine.out" },
          0,
        )
          // The photograph arrives from a little further back and grows
          // into the full frame, gathering pace as it comes (ease in).
          .fromTo(".range-zoom", { scale: 0.86 }, { scale: 1, duration: 0.7, ease: "power2.in" }, 0)
          // While it is smaller than the screen its edges feather into the
          // still copy behind it (.range-back, index.css), so the picture is
          // full width throughout; they sharpen as it reaches full size.
          .fromTo(
            ".range-photo",
            { "--feather": 16 },
            { "--feather": 0, duration: 0.7, ease: "power2.in" },
            0,
          )
          .fromTo(
            ".range-foliage",
            { opacity: 0, x: -24 },
            { opacity: 1, x: 0, duration: 0.35, ease: "sine.out" },
            0.3,
          )
          .fromTo(
            ".range-head",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.2, ease: "power1.out" },
            0.3,
          )
          .fromTo(
            ".range-spots, .range-list",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.14 },
            0.4,
          )
          // The photograph has finished growing (0.7) and the stage is
          // pinned: only now do the products follow, on their own clock,
          // not the scroll's.
          .call(reveal, [], 0.72)
          .set({}, {}, 1);
        ScrollTrigger.create({
          animation: tl,
          trigger: pin,
          start: "top 60%",
          end: () => `+=${window.innerHeight * 0.85}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        });
      } else {
        // 0.00–0.62  parallax lift: the treatment photograph is lifted away
        // from the bottom up (its visible area clipped upwards at full speed)
        // while the picture itself drifts up more slowly; beneath it the
        // products scene rises into place at a third of the speed and its
        // photograph grows from 0.86 to the full frame. A soft shadow rides
        // just under the moving edge. Clip and transform only.
        const lift = { duration: 0.62, ease: "power1.inOut" };
        tl.fromTo(
          ".range-prev",
          { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0 },
          { clipPath: "inset(0% 0% 100% 0%)", yPercent: -22, ...lift },
          0,
        )
          // The edge sits at (1 - 1.22 x progress) of the screen height.
          .fromTo(".range-seam", { yPercent: 0 }, { yPercent: -122 * (100 / 18), ...lift }, 0)
          .fromTo(".range-seam", { opacity: 1 }, { opacity: 0, duration: 0.12 }, 0.5)
          .fromTo(
            ".range-frame",
            { y: () => window.innerHeight * 0.2 },
            { y: 0, duration: 0.7, ease: "sine.out" },
            0,
          )
          // The photograph arrives from a little further back and grows
          // into the full frame, gathering pace as it comes (ease in).
          .fromTo(".range-zoom", { scale: 0.86 }, { scale: 1, duration: 0.7, ease: "power2.in" }, 0)
          // While it is smaller than the screen its edges feather into the
          // still copy behind it (.range-back, index.css), so the picture is
          // full width throughout; they sharpen as it reaches full size.
          .fromTo(
            ".range-photo",
            { "--feather": 16 },
            { "--feather": 0, duration: 0.7, ease: "power2.in" },
            0,
          )
          // 0.30–0.65  the foliage drifts in at the outer edge
          .fromTo(
            ".range-foliage",
            { opacity: 0, x: -24 },
            { opacity: 1, x: 0, duration: 0.35, ease: "sine.out" },
            0.3,
          )
          // 0.44–0.60  heading and link arrive with the photograph (the lift
          // above is all but done by 0.56).
          .fromTo(
            ".range-head",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.16, ease: "power1.out" },
            0.44,
          )
          .fromTo(
            ".range-spots, .range-list",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.1 },
            0.46,
          )
          // The whole transition is over (lift 0.62, photograph 0.7): only
          // now do the products follow, on their own clock, not the
          // scroll's. About 0.9 of a screen of pinned scroll remains for
          // them to play in.
          .call(reveal, [], 0.72)
          .set({}, {}, 1);
        ScrollTrigger.create({
          animation: tl,
          trigger: sessions,
          // From Section 03's foot reaching two thirds down the screen, over
          // one and a half screens of scroll.
          start: "bottom 66%",
          end: () => `+=${window.innerHeight * 1.5}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
        });
      }
      // Leaving: once the pin lets go, the stage (one screen tall) scrolls
      // away with the page while the photograph, its hotspots and the
      // category dock drift up more slowly inside it. Transform only, on
      // yPercent, so it never meets the entry's own `y` above.
      gsap.fromTo(
        ".range-frame",
        { yPercent: 0 },
        {
          yPercent: 22,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: pin,
            start: "bottom bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
      // As it leaves, the foot of the stage fades to the backdrop the next
      // section starts from, so the photograph never ends on a hard line.
      gsap.fromTo(
        ".range-fade",
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: pin,
            start: "bottom bottom",
            end: "bottom 78%",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }, journey);

    // Section 03 was put in or taken out: the page's height changed, so
    // every scroll-led section below measures itself again.
    ScrollTrigger.refresh();

    return () => {
      observer.disconnect();
      ctx.revert();
      // The entrance plays once per page visit: a scene rebuilt after it
      // has started simply shows the finished composition.
      if (revealStarted.current) showAll();
    };
  }, [still, hasSessions]);

  // Arriving through a box: title and sessions come in after the photograph.
  useEffect(() => {
    if (still) return;
    const onEntered = () => {
      const panel = sessionsRef.current?.querySelector<HTMLElement>(".sessions-panel");
      if (!panel) return;
      // The photograph first, alone: the glass panel waits until the
      // zooming copy has nearly faded (reflection.ts), then settles in,
      // and its words follow, from the way back to "Learn more". Opacity
      // and position only: the title holds keyboard focus meanwhile.
      gsap.fromTo(
        panel,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: 0.3,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
      gsap.fromTo(
        panel.querySelectorAll(":scope > :not(.session-choices), .session-choice"),
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.06, delay: 0.45, ease: "power2.out" },
      );
    };
    window.addEventListener(REFLECTION_ENTERED, onEntered);
    return () => window.removeEventListener(REFLECTION_ENTERED, onEntered);
  }, [still]);

  // Where the heading ends and how tall the dock is: the narrower layout
  // fits the photograph between the two (measured: the heading wraps).
  useLayoutEffect(() => {
    const stage = pinRef.current?.querySelector<HTMLElement>(".range-stage");
    const head = stage?.querySelector<HTMLElement>(".range-head");
    const dock = dockRef.current;
    if (!stage || !head || !dock) return;
    const set = () => {
      stage.style.setProperty("--range-top", `${head.offsetTop + head.offsetHeight + 12}px`);
      // The dock with the range's link beneath it (the whole nav).
      stage.style.setProperty("--dock-h", `${(dock.parentElement ?? dock).offsetHeight}px`);
    };
    set();
    const observer = new ResizeObserver(set);
    [head, stage, dock].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const back = (event: React.MouseEvent) => {
    event.preventDefault();
    if (!treatment) return;
    leaveReflection({
      src: scene!.image.src,
      focus: scene!.focus,
      fade: () => treatmentsRest(treatment.id),
      targetY: () => treatmentsScrollY(treatment.id),
      photo: () => treatmentPhoto(treatment.id),
      focusTarget: () => treatmentBox(treatment.id),
    });
  };

  /** A circle tapped or clicked: its product stays highlighted; where the
      cards are beneath the photograph, the page moves to its card. */
  const choose = (slug: string, target: HTMLElement) => {
    hold(slug);
    if (target.closest(".range-stage")?.getAttribute("data-layout") !== "stack") return;
    rangeRef.current
      ?.querySelector(`.range-cards [data-product="${slug}"]`)
      ?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  };

  /** One product's card: name, size, description and the way to its page. */
  const productCard = (item: Card, placed: boolean) => (
    <a
      key={item.slug}
      className="range-card"
      // Its own page once that is live (src/content/launch.ts); until then
      // the Products & Ingredients page (the owner, 21 December 2026: the
      // cards led nowhere).
      // (isBuilt: the product pages are not in any build yet, not even the
      // private preview, where every link counts as live.)
      {...(isBuilt(item.href) && isLive(item.href)
        ? { href: item.href }
        : linkProps(RANGE_WORDS.link.href))}
      data-product={item.slug}
      data-card={placed ? item.slug : undefined}
      data-side={placed ? item.side : undefined}
      data-in={item.category === category || undefined}
      data-out={(category !== null && item.category !== category) || undefined}
      {...hover(item.slug)}
    >
      <span className="range-card-name">{item.name}</span>
      <span className="range-card-body" data-copy="full">
        {item.line ?? item.description}
      </span>
      <span className="range-card-body" data-copy="short">
        {shortLine(item.line ?? item.description)}
      </span>
      {/* The arrow alone; the words are for screen readers. */}
      <span className="range-card-go">
        <span className="sr-only">{ui.viewProduct}</span>
        <Arrow />
      </span>
      <span className="range-sweep" aria-hidden="true">
        <i />
      </span>
    </a>
  );

  return (
    <div
      className={`journey ${still ? "is-still" : "is-scrubbed"}`}
      data-sessions={hasSessions || undefined}
      ref={journeyRef}
    >
      {/* 03 Individual sessions: only for an explicitly chosen category.
          Otherwise nothing is rendered here at all. */}
      {treatment ? (
        <section
          id="sessions"
          ref={sessionsRef}
          className="sessions-scene"
          aria-labelledby="sessions-heading"
          data-treatment={treatment.id}
        >
          {/* Reduced motion: the scene's photograph in its own section. */}
          {still ? (
            <img
              className="sessions-still-photo"
              {...responsive(scene!.image.src, SIZES.full)}
              alt=""
              style={{ objectPosition: scene!.focus }}
              decoding="async"
            />
          ) : null}
          <div className="sessions-panel">
            <a className="sessions-back" href="#concerns" onClick={back}>
              <Arrow /> {BACK_TO_TREATMENTS}
            </a>
            <p className="sessions-eyebrow">{SOLUTIONS_EYEBROW}</p>
            <h2 className="sessions-title" id="sessions-heading" tabIndex={-1}>
              {treatment.name}
            </h2>
            {concern ? (
              <p className="sessions-answer">
                {ANSWER_LEAD} <q>{concern.heading}</q>
              </p>
            ) : null}
            {treatment.sessions.length ? (
              <ul className="session-choices">
                {treatment.sessions.map((session) => sessionItem(session, concern?.answer ?? null))}
              </ul>
            ) : (
              <p className="session-choice-missing">{SESSIONS_MISSING}</p>
            )}
            {TREATMENT_PAGES[treatment.id] ? (
              <a className="sessions-more" {...linkProps(TREATMENT_PAGES[treatment.id]!)}>
                {LEARN_MORE}
                <span className="visually-hidden"> about {treatment.name}</span> <Arrow />
              </a>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 04 The product range */}
      <section
        id="products"
        className="range"
        aria-labelledby={`${id}-range-heading`}
        ref={rangeRef}
      >
        <div className="range-pin" ref={pinRef}>
          <div className="range-stage">
            {/* Section 03's scene: the chosen treatment, full-bleed. */}
            {still || !treatment ? null : (
              /* Same sizes as the reflection's copy (reflection.ts), so
                 the zoom hands over to the very same, cached picture. */
              <img
                className="range-prev"
                {...responsive(scene!.image.src, SIZES.full)}
                alt=""
                style={{ objectPosition: scene!.focus }}
                decoding="async"
              />
            )}
            {/* The soft shadow under the lifting edge (parallax lift). */}
            {still || !treatment ? null : <div className="range-seam" aria-hidden="true" />}
            {/* The same photograph, still and at its resting size, behind
                the one that zooms in: the stage is filled edge to edge from
                the first moment (wide layout only; index.css). */}
            {still ? null : (
              <img
                className="range-back"
                {...responsive(productRange.image.src, SIZES.full)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="range-frame">
              <div className="range-zoom">
                <img
                  className="range-photo"
                  {...responsive(productRange.image.src, SIZES.full)}
                  alt={productRange.image.alt}
                  width={productRange.image.width}
                  height={productRange.image.height}
                  loading="lazy"
                  decoding="async"
                />
                <div className="range-spots">
                  {/* A fine curve from each circle to its product's card:
                      deeper green at the circle, lighter towards the card. */}
                  <svg className="range-lines" aria-hidden="true">
                    <defs>
                      {cards.map((item) => (
                        <linearGradient
                          key={item.slug}
                          id={`${id}-tint-${item.slug}`}
                          data-tint={item.slug}
                          gradientUnits="userSpaceOnUse"
                          y1="0"
                          y2="0"
                        >
                          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
                          <stop offset="1" stopColor="currentColor" stopOpacity="0.45" />
                        </linearGradient>
                      ))}
                    </defs>
                    {cards.map((item) => (
                      <path
                        key={item.slug}
                        data-line={item.slug}
                        data-product={item.slug}
                        data-in={item.category === category || undefined}
                        data-out={(category !== null && item.category !== category) || undefined}
                        pathLength={1}
                        stroke={`url(#${id}-tint-${item.slug})`}
                      />
                    ))}
                  </svg>
                  {/* Placed and sized in px by the layout effect. */}
                  {cards.map((item) => productCard(item, true))}
                  {cards.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="range-spot"
                      data-spot={item.slug}
                      data-product={item.slug}
                      data-in={item.category === category || undefined}
                      data-out={(category !== null && item.category !== category) || undefined}
                      style={{ left: `${item.spot.x * 100}%`, top: `${item.spot.y * 100}%` }}
                      aria-label={fill(ui.showProduct, { name: item.name })}
                      {...hover(item.slug)}
                      onClick={(event) => choose(item.slug, event.currentTarget)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
              {/* Wash, Care and Nourish: one glass dock at the foot of the
                  screen. Inside the frame, so it travels with the photograph. */}
              <nav className="range-list" aria-label={productRange.listLabel}>
                <div className="range-dock" ref={dockRef} data-chosen={category ?? undefined}>
                  {rangeCategories.map((item) => {
                    const { icon: Icon, note } = CATEGORY_DOCK[item.id as RangeCategory];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className="range-category"
                        data-category={item.id}
                        aria-pressed={category === item.id}
                        onClick={() =>
                          setCategory(category === item.id ? null : (item.id as RangeCategory))
                        }
                      >
                        <Icon aria-hidden="true" strokeWidth={1.5} />
                        <span className="range-category-name">{item.name}</span>
                        <span className="range-category-note">{note}</span>
                      </button>
                    );
                  })}
                  {/* One continuous line with a shallow curve and a dot
                      beneath the selected category; it flows to the next. */}
                  <span className="range-dock-flow" aria-hidden="true">
                    <svg viewBox="0 0 200 12" preserveAspectRatio="none">
                      <path d="M0 3H84C91 3 93 9 100 9S109 3 116 3H200" />
                    </svg>
                    <i />
                  </span>
                  <span className="range-sweep" aria-hidden="true">
                    <i />
                  </span>
                </div>
                {/* The range's page, beneath the dock. */}
                <a className="session-detail-link range-link" {...linkProps(RANGE_WORDS.link.href)}>
                  {RANGE_WORDS.link.label} <Arrow />
                </a>
              </nav>
            </div>
            {/* Leaving: the stage's foot melts into the next section's ground. */}
            <div className="range-fade" aria-hidden="true" />
            {/* A bunch of leaves (in the style of the still lifes on /about/),
                its stems in the outer upper-left corner. Decoration. */}
            <img
              className="range-foliage"
              {...responsive(
                images.about.botanicalLeaves.src,
                "(max-width: 720px) 130px, min(17vw, 330px)",
              )}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <div className="range-head">
              <h2 className="range-heading" id={`${id}-range-heading`}>
                {RANGE_WORDS.heading}
              </h2>
              <p className="range-intro">{RANGE_WORDS.intro}</p>
            </div>
          </div>
        </div>
        {/* Narrower screens: every product's card beneath the photograph,
            in the page's normal flow. */}
        <div className="range-cards">{cards.map((item) => productCard(item, false))}</div>
        {/* Phones (the owner, 23 December 2026): no circles on the
            photograph; Wash, Care and Nourish become tabs, Wash open first,
            each with its products listed beneath (index.css shows this
            only on phones). */}
        <div className="range-tabs">
          <a className="session-detail-link range-link" {...linkProps(RANGE_WORDS.link.href)}>
            {RANGE_WORDS.link.label} <Arrow />
          </a>
          <div className="range-tablist" role="tablist" aria-label={productRange.listLabel}>
            {rangeCategories.map((item, index) => {
              const id = item.id as RangeCategory;
              const { icon: Icon, note } = CATEGORY_DOCK[id];
              const chosen = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className="range-tab"
                  id={`${rangeTabsId}-tab-${id}`}
                  aria-selected={chosen}
                  aria-controls={`${rangeTabsId}-panel`}
                  tabIndex={chosen ? 0 : -1}
                  onClick={() => setTab(id)}
                  onKeyDown={(event) => {
                    const step =
                      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
                    if (!step) return;
                    event.preventDefault();
                    const count = rangeCategories.length;
                    const next = rangeCategories[(index + step + count) % count]!.id as RangeCategory;
                    setTab(next);
                    document.getElementById(`${rangeTabsId}-tab-${next}`)?.focus();
                  }}
                >
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                  <span className="range-tab-name">{item.name}</span>
                  <span className="range-tab-note">{note}</span>
                </button>
              );
            })}
          </div>
          <div
            key={tab}
            className="range-tab-panel"
            role="tabpanel"
            id={`${rangeTabsId}-panel`}
            aria-labelledby={`${rangeTabsId}-tab-${tab}`}
          >
            {rangeProducts
              .filter((item) => item.category === tab)
              .map((item) => (
                <a
                  key={item.slug}
                  className="range-card range-tab-card"
                  {...(isBuilt(item.href) && isLive(item.href)
                    ? { href: item.href }
                    : linkProps(RANGE_WORDS.link.href))}
                >
                  <span className="range-card-name">{item.name}</span>
                  <span className="range-card-body">{item.short ?? shortLine(item.line ?? item.description)}</span>
                  <span className="range-card-go">
                    <span className="sr-only">{ui.viewProduct}</span>
                    <Arrow />
                  </span>
                </a>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
