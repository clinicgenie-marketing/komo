import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { m, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "motion/react";
import { Phone } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { WhatsAppMark } from "@/components/WhatsAppMark";
import { PREVIEW_LINKS, isBuilt, isLive, menuLinkProps, sharedLinkProps } from "@/content/routes";
import {
  BAR_LABEL,
  HEADER_CALL,
  HEADER_CTA,
  HEADER_CTA_HREF,
  HEADER_WHATSAPP,
  type LanguageCode,
  languages,
  menuLinks,
} from "@/content/header";
import { LANG, enPath, zhPath } from "@/content/i18n";
import { ZH_SITE_LIVE } from "@/content/launch";
import { localHref } from "@/content/routes";
import { ui } from "@/content/ui";
import { useBrandReveal } from "@/lib/brandReveal";
import "@/styles/brand-reveal.css";

/* ---------------------------------------------------------------------------
 * 00 Header
 * Full-width fixed bar in three zones: Menu (disclosure) and EN / 中文
 * left, the KOMO wordmark at the true viewport centre, and right the
 * WhatsApp and call links (icon only) before the Book Now pill (a link to
 * the Contact page).
 * Clear over photography; a solid surface (ivory or green, following the
 * section beneath) once the page turns text-led. Below 900px the language
 * switch moves into the menu, and at 720px and below the two icon links join it
 * there (the bar has room for Book Now alone beside the wordmark).
 * Labels, links and choices: src/content/header.ts.
 * ------------------------------------------------------------------------- */

// The glass panel drops from the header: a clip uncovers it from the top
// down, so the contour inside it never moves (design rule: lines stay still,
// panels uncover them). Visibility is hidden once closed, so closed links
// leave the tab order.
// The compact glass panel slides down from the top edge of the page.
const menuPanelVariants: Variants = {
  open: { y: "0%", visibility: "visible" },
  closed: { y: "-110%", transitionEnd: { visibility: "hidden" } },
};

// The links follow, each dropping a short way into place.
const menuLinkVariants: Variants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: -12 },
};

// A soft ease: starts gently, then settles slowly into place.
const menuEase = [0.32, 0.72, 0, 1] as const;

/**
 * The header is transparent, so each control (Menu, logo, Book Now)
 * reads what lies directly beneath it and takes ivory over photographs and
 * dark fields, olive over light ones. An ancestor's `data-header-tone`
 * ("light" = ivory text, "dark" = olive text) overrides the measurement.
 * Sampled every frame for a moment after scrolling, resizing, clicks and
 * keys (scrubbed animations keep moving briefly), and every 400ms otherwise
 * to catch changes such as the intro loader lifting.
 */
// Small downscaled copies of photographs, to read their brightness.
const photoSamples = new WeakMap<
  HTMLImageElement,
  { src: string; data: Uint8ClampedArray; w: number; h: number }
>();

/** Ivory over a dark part of a photograph, olive over a light part. */
function photoTone(img: HTMLImageElement, x: number, y: number): "light" | "dark" {
  if (!img.complete || !img.naturalWidth) return "light";
  let sample = photoSamples.get(img);
  if (!sample || sample.src !== img.currentSrc) {
    const w = 64;
    const h = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * w));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return "light";
    context.drawImage(img, 0, 0, w, h);
    sample = { src: img.currentSrc, data: context.getImageData(0, 0, w, h).data, w, h };
    photoSamples.set(img, sample);
  }
  // Map the point into the image, allowing for object-fit: cover (centred).
  const rect = img.getBoundingClientRect();
  const cover = getComputedStyle(img).objectFit === "cover";
  const scale = cover
    ? Math.max(rect.width / sample.w, rect.height / sample.h)
    : rect.width / sample.w;
  const offsetX = (rect.width - sample.w * scale) / 2;
  const offsetY = cover ? (rect.height - sample.h * scale) / 2 : 0;
  let total = 0;
  let count = 0;
  for (const dx of [-16, 0, 16]) {
    for (const dy of [-8, 0, 8]) {
      const px = Math.floor((x + dx - rect.left - offsetX) / scale);
      const py = Math.floor((y + dy - rect.top - offsetY) / scale);
      if (px < 0 || py < 0 || px >= sample.w || py >= sample.h) continue;
      const i = (py * sample.w + px) * 4;
      total +=
        (0.2126 * sample.data[i] + 0.7152 * sample.data[i + 1] + 0.0722 * sample.data[i + 2]) / 255;
      count++;
    }
  }
  return count && total / count > 0.55 ? "dark" : "light";
}

/**
 * Mist layers (e.g. the hero's fog) let clicks through, so elementsFromPoint
 * never returns them. An element with `data-header-mist="0.6"` counts as a
 * light, solid surface over the lower 60% of its box while it is visible.
 */
function mistBeneath(x: number, y: number) {
  for (const mist of document.querySelectorAll<HTMLElement>("[data-header-mist]")) {
    const rect = mist.getBoundingClientRect();
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) continue;
    if (Number(getComputedStyle(mist).opacity) < 0.5) continue;
    if (y >= rect.bottom - rect.height * Number(mist.dataset.headerMist)) return true;
  }
  return false;
}

function toneBeneath(
  header: HTMLElement,
  x: number,
  y: number,
  /** Look through buttons and links (for the bar's surface: a control
      passing under the header is not the page's colour). */
  skipControls = false,
): "light" | "dark" {
  if (mistBeneath(x, y)) return "dark";
  // Walk down the stack beneath the point and use the first thing that is
  // actually painted there: a tagged area, a photograph or an opaque fill.
  // Transparent wrappers (sections, pin spacers) are looked through.
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;
    if (skipControls && element.closest("a, button, input, textarea, select, [role=button]")) {
      continue;
    }
    const tagged = element.closest<HTMLElement>("[data-header-tone]");
    if (tagged) return tagged.dataset.headerTone === "light" ? "light" : "dark";
    if (element instanceof HTMLImageElement && !element.closest("[data-header-solid]")) {
      return photoTone(element, x, y);
    }
    const fill = getComputedStyle(element).backgroundColor;
    const match = fill.match(/[\d.]+/g);
    if (!match) continue;
    // rgb() reports 0–255; color(srgb …) (e.g. from color-mix) reports 0–1.
    const scale = fill.startsWith("color(") ? 1 : 255;
    const [r, g, b, a = "1"] = match;
    if (Number(a) < 0.5) continue;
    const lum = (0.2126 * Number(r) + 0.7152 * Number(g) + 0.0722 * Number(b)) / scale;
    return lum < 0.4 ? "light" : "dark";
  }
  return "light";
}

/** True when the first painted thing beneath the point is a photograph. */
function photoBeneath(header: HTMLElement, x: number, y: number) {
  if (mistBeneath(x, y)) return false;
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;
    // A page that opens without a photograph can keep the clear bar of the
    // other pages' tops ([data-header-clear]).
    if (element.closest("[data-header-clear]")) return true;
    // Photographs inside a text-led section ([data-header-solid]) don't
    // count: the bar stays solid over them.
    if (element instanceof HTMLImageElement) return !element.closest("[data-header-solid]");
    const match = getComputedStyle(element).backgroundColor.match(/[\d.]+/g);
    if (match && Number(match[3] ?? "1") >= 0.5) return false;
  }
  return false;
}

/**
 * Header surface: "clear" while any part of the bar sits over a photograph
 * (or an area marked [data-header-clear]),
 * otherwise a solid surface matching the section beneath ("ivory" over light
 * fields, "green" over dark ones), so the controls always read.
 */
function headerSurface(header: HTMLElement, y: number) {
  const width = header.clientWidth;
  const xs = [0.04, 0.25, 0.5, 0.75, 0.96].map((f) => width * f);
  if (xs.some((x) => photoBeneath(header, x, y))) return "clear";
  return toneBeneath(header, width / 2, y, true) === "light" ? "green" : "ivory";
}

/* ---- Header contrast over the hero's three frames ----
 * Explicit per-frame settings for the left (Menu), centre (wordmark) and
 * right (language + booking) groups, measured against the real crops with
 * the hero's shade applied (WCAG contrast of each ink on the background
 * behind the group; ≥ 4.5 for the 12–13px labels):
 *
 *   desktop  Menu   green 6.1 over the ivory veil (ivory 1.5) → green
 *            mark   green 6.8–7.8 on all frames → green
 *            right  green 4.4 / 5.1 / 5.6 → green, light scrim on 1 and 2
 *   phones   all mid-tone (L 0.30–0.45): ivory 1.6–2.3, green 3.0–4.1
 *            → green everywhere, light scrim behind Menu and the booking
 *            group; the wordmark (a graphic, ≥ 3:1) goes without.
 *
 * Tones are the same either side of every crossfade, so they never flip
 * mid-blend; only a scrim changes, and only once the next frame takes over
 * (its layer passes half opacity).
 */
type Tone = "light" | "dark";
type Scrim = "light" | "dark" | null;
type GroupTone = { tone: Tone; scrim: Scrim };
type FrameTones = { menu: GroupTone; mark: GroupTone; actions: GroupTone };

const green: GroupTone = { tone: "dark", scrim: null };
const greenLifted: GroupTone = { tone: "dark", scrim: "light" };

const HERO_TONES: Record<"desktop" | "mobile", Record<1 | 2 | 3, FrameTones>> = {
  desktop: {
    1: { menu: green, mark: green, actions: greenLifted },
    2: { menu: green, mark: green, actions: greenLifted },
    3: { menu: green, mark: green, actions: green },
  },
  mobile: {
    1: { menu: greenLifted, mark: green, actions: greenLifted },
    2: { menu: greenLifted, mark: green, actions: greenLifted },
    3: { menu: greenLifted, mark: green, actions: greenLifted },
  },
};

/** Matches the hero's phone crop breakpoint (index.css). */
const HERO_MOBILE = "(orientation: portrait) and (max-width: 1100px)";

const visible = (element: Element | null, min = 0.5) =>
  !!element && Number(getComputedStyle(element).opacity) >= min;

/** Which hero frame (1–3) is behind the header line, or null if none. */
function heroFrameAt(y: number): 1 | 2 | 3 | null {
  // The opening banner (HeroBanner.tsx): its two slides take the tones of the
  // first two frames. A campaign banner takes the page's own tones.
  const banner = document.querySelector<HTMLElement>(".hb-stage");
  if (banner) {
    const rect = banner.getBoundingClientRect();
    if (rect.top > y || rect.bottom <= y) return null;
    const slide = banner.querySelector<HTMLElement>(".hb-slide[data-on]")?.dataset.slide;
    return slide === "opening" ? 1 : slide === "approach" ? 2 : null;
  }
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return null;
  const within = (element: Element | null) => {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    return rect.top <= y && rect.bottom > y;
  };
  if (hero.classList.contains("is-scrubbed")) {
    const stage = hero.querySelector(".hero-stage");
    // Once the mist reaches the header, the page's own tones take over.
    if (!within(stage) || visible(hero.querySelector(".hero-fog"))) return null;
    if (visible(hero.querySelector(".hero-photo-third"))) return 3;
    if (visible(hero.querySelector(".hero-photo-second"))) return 2;
    return 1;
  }
  // Reduced motion: the frames follow one another in flow.
  if (within(hero.querySelector(".hero-stage"))) return 1;
  const flow = hero.querySelectorAll(".hero-third");
  if (within(flow[0])) return 2;
  if (within(flow[1])) return 3;
  return null;
}

function useHeaderTones(headerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const controls = Array.from(
      header.querySelectorAll<HTMLElement>(
        // WhatsApp and call keep their own fills on every surface, so they
        // take no tone.
        ".menu-toggle, .wordmark, .header-lang, .header-contact .header-icon:not(.header-icon--whatsapp, .header-icon--call), .header-cta",
      ),
    );
    const groups = {
      menu: header.querySelector<HTMLElement>(".menu-toggle"),
      mark: header.querySelector<HTMLElement>(".wordmark"),
      actions: header.querySelector<HTMLElement>(".header-actions"),
    };
    const members = {
      menu: [groups.menu, header.querySelector<HTMLElement>(".header-lang")],
      mark: [groups.mark],
      actions: [
        ...header.querySelectorAll<HTMLElement>(
          ".header-contact .header-icon:not(.header-icon--whatsapp, .header-icon--call)",
        ),
        header.querySelector<HTMLElement>(".header-cta"),
      ],
    };
    const setScrim = (element: HTMLElement | null, scrim: Scrim) => {
      if (!element) return;
      if (scrim) element.dataset.scrim = scrim;
      else delete element.dataset.scrim;
    };
    let frame = 0;
    let until = 0;
    const update = () => {
      // An open dropdown (Radix) turns pointer events off on the page, which
      // hides everything from elementsFromPoint: hold the current tones.
      if (document.body.style.pointerEvents === "none") return;
      // The bar's own centre line (it sits --header-top below the edge).
      const bar = header.getBoundingClientRect();
      const y = bar.top + bar.height / 2;
      // Over a dark ground ([data-header-ground="dark"]) the bar's glass
      // deepens and its controls turn to linen (index.css).
      const dark = document
        .elementsFromPoint(window.innerWidth / 2, y)
        .some((element) => element.matches('[data-header-ground="dark"]'));
      if ((header.dataset.ground === "dark") !== dark) {
        if (dark) header.dataset.ground = "dark";
        else delete header.dataset.ground;
      }
      // The floating bar carries its own ivory surface (index.css).
      if (header.dataset.layout === "floating") return;
      const frame = heroFrameAt(y);
      if (frame) {
        const tones =
          HERO_TONES[window.matchMedia(HERO_MOBILE).matches ? "mobile" : "desktop"][frame];
        if (header.dataset.surface !== "clear") header.dataset.surface = "clear";
        for (const key of ["menu", "mark", "actions"] as const) {
          setScrim(groups[key], tones[key].scrim);
          for (const control of members[key]) if (control) control.dataset.tone = tones[key].tone;
        }
        return;
      }
      for (const group of Object.values(groups)) setScrim(group, null);
      const surface = headerSurface(header, y);
      if (header.dataset.surface !== surface) header.dataset.surface = surface;
      for (const control of controls) {
        // Left, centre and right: a control spanning two backgrounds (e.g. a
        // dark panel beside a bright photo) is marked "mixed".
        const rect = control.getBoundingClientRect();
        const tones = new Set(
          [rect.left + 6, rect.left + rect.width / 2, rect.right - 6].map((x) =>
            toneBeneath(header, x, y),
          ),
        );
        control.dataset.tone = tones.size === 1 ? [...tones][0] : "mixed";
      }
    };
    const loop = () => {
      update();
      frame = performance.now() < until ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      until = performance.now() + 900;
      if (!frame) frame = requestAnimationFrame(loop);
    };
    wake();
    const idle = window.setInterval(update, 400);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    document.addEventListener("click", wake);
    document.addEventListener("keydown", wake);
    window.addEventListener("load", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(idle);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      document.removeEventListener("click", wake);
      document.removeEventListener("keydown", wake);
      window.removeEventListener("load", wake);
    };
  }, [headerRef]);
}

/** EN / 中文 toggle. Both copies (bar and menu) share one state. */
function LanguageSwitch({
  className,
  value,
  onChange,
}: {
  className: string;
  value: LanguageCode;
  onChange: (code: LanguageCode) => void;
}) {
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={ui.language}>
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          lang={language.code}
          aria-pressed={language.code === value}
          aria-label={language.name}
          onClick={() => onChange(language.code)}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** WhatsApp and call, icon only, in the bar (right, before Book Now).
    Phones have them in the action bar along the foot instead. */
function ContactIcons({ className }: { className: string }) {
  if (!HEADER_WHATSAPP && !HEADER_CALL) return null;
  return (
    <div className={`header-icons ${className}`}>
      {HEADER_WHATSAPP ? (
        <a
          className="header-icon header-icon--whatsapp"
          href={HEADER_WHATSAPP.href}
          aria-label={HEADER_WHATSAPP.label}
          title={HEADER_WHATSAPP.label}
          {...external}
        >
          <WhatsAppMark />
        </a>
      ) : null}
      {HEADER_CALL ? (
        <a
          className="header-icon header-icon--call"
          href={HEADER_CALL.href}
          aria-label={HEADER_CALL.label}
          title={HEADER_CALL.label}
        >
          <Phone strokeWidth={1.4} aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

/** Phones: WhatsApp and Call as icon keys and Book Now in words, on one
    glass dock centred at the foot of the screen (the owner, 23 and 24
    December 2026); no Back to top there. While it shows, the header's own
    Book Now steps aside, so only one is on screen. Styles: .action-bar
    (index.css). */
function ActionBar() {
  return (
    <nav className="action-bar" aria-label={BAR_LABEL}>
      {HEADER_WHATSAPP ? (
        <a
          className="action-bar-item action-bar-item--whatsapp"
          href={HEADER_WHATSAPP.href}
          aria-label={HEADER_WHATSAPP.label}
          title={HEADER_WHATSAPP.label}
          {...external}
        >
          <WhatsAppMark />
        </a>
      ) : null}
      {HEADER_CALL ? (
        <a
          className="action-bar-item"
          href={HEADER_CALL.href}
          aria-label={HEADER_CALL.label}
          title={HEADER_CALL.label}
        >
          <Phone strokeWidth={1.5} aria-hidden="true" />
        </a>
      ) : null}
      {/* Book Now in words, not an icon (the owner, 24 December 2026). */}
      <a className="action-bar-item action-bar-item--book" {...sharedLinkProps(HEADER_CTA_HREF)}>
        {HEADER_CTA}
      </a>
    </nav>
  );
}

type Panel = "menu" | null;

/** Within this many px of the top, the header is the full-width bar. */
const TOP_ZONE = 24;
/** Downward travel (px) before the bar glides out. */
const HIDE_AFTER = 16;
/** Upward travel (px) before it returns as the floating bar. */
const SHOW_AFTER = 10;

export function SiteHeader() {
  // Every page has the header: it runs the site's entrance for the page.
  useBrandReveal();
  const [panel, setPanel] = useState<Panel>(null);
  // Toggle state only for now; the Chinese site is connected here later.
  // The page's language, from its address; choosing the other one goes to
  // this page's twin in it (or that site's homepage, where there is none).
  const language: LanguageCode = LANG;
  const setLanguage = (next: LanguageCode) => {
    if (next === language) return;
    const here = window.location.pathname;
    const target = next === "zh-Hans" ? zhPath(enPath(here)) : enPath(here);
    const fallback = next === "zh-Hans" ? zhPath("/") : "/";
    window.location.assign(
      (isBuilt(target) ? target : fallback) + window.location.search + window.location.hash,
    );
  };
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const ease = [0.65, 0, 0.35, 1] as const;
  const menuOpen = panel === "menu";

  useHeaderTones(headerRef);

  // Floating behaviour (motion reference: Aceternity Floating Navbar). Real
  // page scroll in px, not the hero's timeline: full width at the top; away
  // from it, the bar glides out on the way down and returns as a compact
  // floating bar on the way up. Direction only counts once the page has
  // travelled a few px one way, so trackpad jitter can't make it flicker.
  const { scrollY } = useScroll();
  const [mode, setMode] = useState<"top" | "hidden" | "floating">(() =>
    window.scrollY < TOP_ZONE ? "top" : "floating",
  );
  const [layout, setLayout] = useState<"full" | "floating">(mode === "top" ? "full" : "floating");
  const [focusWithin, setFocusWithin] = useState(false);
  const travel = useRef({ last: window.scrollY, anchor: window.scrollY, dir: 0 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const t = travel.current;
    const delta = y - t.last;
    t.last = y;
    if (y < TOP_ZONE) {
      t.anchor = y;
      t.dir = 0;
      setMode("top");
      return;
    }
    if (!delta) return;
    const dir = Math.sign(delta);
    if (dir !== t.dir) {
      t.dir = dir;
      t.anchor = y - delta;
    }
    const moved = Math.abs(y - t.anchor);
    if (dir > 0 && moved > HIDE_AFTER) setMode("hidden");
    else if (dir < 0 && moved > SHOW_AFTER) setMode("floating");
  });

  // Full width at the top; it becomes the compact bar only while it is out
  // of sight, so it slides back in already floating (and the full-width
  // header glides out as it is).
  useEffect(() => {
    if (mode === "top") return setLayout("full");
    if (mode === "floating") return setLayout("floating");
    const id = window.setTimeout(() => setLayout("floating"), reduceMotion ? 0 : 260);
    return () => window.clearTimeout(id);
  }, [mode, reduceMotion]);

  // Never out of sight while a panel is open or a control has focus. The
  // menu panel hangs from the full-width bar, so the menu opens full width.
  const shown = mode !== "hidden" || panel !== null || focusWithin;
  const barLayout = menuOpen ? "full" : layout;

  // Disclosure behaviour: Escape closes and returns focus to the control that
  // opened the panel; a pointer press outside the header closes without
  // moving focus.
  useEffect(() => {
    if (!panel) return;
    const opener = toggleRef;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      opener.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [panel]);

  const toggle = (next: Exclude<Panel, null>) =>
    setPanel((current) => (current === next ? null : next));

  return (
    <m.header
      className="site-header"
      ref={headerRef}
      data-layout={barLayout}
      data-shown={shown || undefined}
      data-menu-open={menuOpen || undefined}
      // Out of sight on the way down, the bar's glass, Menu, the language
      // switch and the wordmark slide up and fade (index.css); WhatsApp,
      // call and Book Now stay pinned (the owner, 9 December 2026). The
      // header itself is never transformed, so the fixed menu scrim keeps
      // the viewport as its containing block.
      onFocus={(event) => {
        // Keyboard focus only: a mouse click on a control shouldn't pin it.
        if ((event.target as HTMLElement).matches(":focus-visible")) setFocusWithin(true);
      }}
      // Tabbing out of the header closes any panel; clicks on empty panel
      // space (no relatedTarget) are left alone.
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !event.currentTarget.contains(next)) setFocusWithin(false);
        if (panel && next && !event.currentTarget.contains(next)) setPanel(null);
      }}
    >
      <button
        type="button"
        className="menu-toggle"
        ref={toggleRef}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => toggle("menu")}
      >
        <span className="menu-icon" aria-hidden="true" />
        {ui.menu}
      </button>

      {/* Left, beside Menu. Below 900px it is in the menu instead. */}
      {ZH_SITE_LIVE ? (
        <LanguageSwitch className="header-lang" value={language} onChange={setLanguage} />
      ) : null}

      <m.div
        className="menu-scrim"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
        onClick={() => setPanel(null)}
      />

      <m.div
        id="site-menu"
        className="menu-panel"
        initial={false}
        animate={menuOpen ? "open" : "closed"}
        variants={menuPanelVariants}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: menuEase }}
      >
        <div className="menu-body">
          <nav aria-label={ui.mainNav}>
            <m.ul
              className="menu-links"
              variants={{
                open: {
                  transition: reduceMotion ? {} : { staggerChildren: 0.06, delayChildren: 0.18 },
                },
                closed: {},
              }}
            >
              {menuLinks.map((link) => (
                <m.li
                  key={link.label}
                  variants={menuLinkVariants}
                  transition={{ duration: reduceMotion ? 0 : 0.55, ease: menuEase }}
                >
                  <a
                    className="menu-link"
                    {...(link.locked || (link.disabled && !PREVIEW_LINKS)
                      ? { "aria-disabled": true, "data-pending": link.href }
                      : menuLinkProps(link.href))}
                    onClick={
                      !link.locked && (!link.disabled || PREVIEW_LINKS) && isLive(link.href)
                        ? () => setPanel(null)
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                  {link.children?.length ? (
                    <ul className="menu-sublinks">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <a
                            className="menu-sublink"
                            {...(child.locked
                              ? { "aria-disabled": true, "data-pending": child.href }
                              : menuLinkProps(child.href))}
                            onClick={
                              !child.locked && isLive(child.href) ? () => setPanel(null) : undefined
                            }
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </m.li>
              ))}
            </m.ul>
          </nav>
          {/* Narrow screens only: the bar has no room for it. */}
          <div className="menu-foot">
            {ZH_SITE_LIVE ? (
              <LanguageSwitch className="menu-lang" value={language} onChange={setLanguage} />
            ) : null}
          </div>
        </div>
      </m.div>

      <a className="wordmark" href={localHref("/")} aria-label={ui.homeLabel} />

      <div className="header-actions">
        <ContactIcons className="header-contact" />
        <a className="header-cta" {...sharedLinkProps(HEADER_CTA_HREF)}>
          {HEADER_CTA}
          <Arrow />
        </a>
      </div>

      {/* Phones: WhatsApp, Call and Book Now in a bar along the foot of
          the screen (the owner, 23 December 2026; the round icons pinned at
          the bottom right before). Into <body>, like Back to top, so no
          section's stacking or transform affects it. */}
      {createPortal(<ActionBar />, document.body)}
    </m.header>
  );
}
