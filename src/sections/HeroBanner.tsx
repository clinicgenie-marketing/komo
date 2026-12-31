/* ---------------------------------------------------------------------------
 * 01 The opening banner (head office's second round, 31 December 2026).
 *
 * In place of the full-screen scroll scene (Hero.tsx, kept but no longer
 * used; the earlier homepage is in the 31 December backup). Head office's
 * points 3 and 15: one banner at 1920 × 786 on computers and 873 × 1224 on
 * phones, its steps side by side as a carousel instead of one after another
 * down the page:
 *
 *   1 the opening words, 2 the KOMO approach,
 *
 * each over its own photograph, framed in hero-banner.css. (The third, the
 * six scalp concerns, was taken out by the owner the same day; "What have you
 * noticed lately?" further down the page has them.) A campaign banner is
 * swapped in from content/hero.ts (campaignBanners): it is shown whole,
 * before these two.
 *
 * It moves on by itself every SLIDE_EVERY, never while the pointer or the
 * keyboard is on it, while it is off screen, or with reduced motion; the
 * pause key stops it, and so does choosing a slide.
 * ------------------------------------------------------------------------- */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { approach } from "@/content/approach";
import { campaignBanners, hero } from "@/content/hero";
import { images } from "@/content/images";
import { linkProps } from "@/content/routes";
import { fill, ui } from "@/content/ui";
import { responsive } from "@/lib/media";
import { setWaterfallLevel, startWaterfall, stopWaterfall } from "@/lib/waterfallSound";
import "@/styles/hero-banner.css";

/** Time on each slide: long enough to read the longest. */
const SLIDE_EVERY = 10_000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** The phone banner's own test (hero-banner.css). */
const PHONE = "(max-width: 760px)";
/** Drawn widths. The opening's is also its preload's (media.config.mjs). */
const SIZES = {
  opening: `${PHONE} 150vw, (max-width: 1100px) 130vw, 82vw`,
  approach: `${PHONE} 110vw, 62vw`,
};

type Slide = { id: string; label: string; content: ReactNode };

/** The opt-in waterfall sound; it fades as the banner scrolls away. */
function SoundKey({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const update = () => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (rect) setWaterfallLevel(rect.bottom / Math.max(1, rect.height));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [on, sectionRef]);
  useEffect(() => () => stopWaterfall(), []);
  const label = on ? ui.soundOn : ui.soundOff;
  return (
    <button
      type="button"
      className="hb-key"
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => {
        if (on) stopWaterfall();
        else startWaterfall();
        setOn(!on);
      }}
    >
      {on ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
    </button>
  );
}

function Photo({ image, sizes, first }: { image: { src: string; alt: string }; sizes: string; first?: boolean }) {
  return (
    <img
      className="hb-photo"
      {...responsive(image.src, sizes)}
      alt={image.alt}
      fetchPriority={first ? "high" : undefined}
      loading={first ? undefined : "lazy"}
      decoding={first ? undefined : "async"}
    />
  );
}

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia(REDUCED_MOTION).matches);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(true);

  const slides: Slide[] = [
    ...campaignBanners.map((banner, at) => {
      const picture = (
        <picture>
          <source media={PHONE} srcSet={banner.phone} width={873} height={1224} />
          <img
            className="hb-campaign"
            src={banner.computer}
            alt={banner.alt}
            width={1920}
            height={786}
            fetchPriority={at ? undefined : "high"}
          />
        </picture>
      );
      return {
        id: `campaign-${at}`,
        label: banner.alt,
        content: banner.href ? (
          <a className="hb-campaign-link" {...linkProps(banner.href)}>
            {picture}
          </a>
        ) : (
          picture
        ),
      };
    }),
    {
      id: "opening",
      label: hero.title,
      content: (
        <>
          <Photo image={images.banner.opening} sizes={SIZES.opening} first={!campaignBanners.length} />
          <div className="hb-copy">
            <h1 className="hero-eyebrow" id="hero-heading">
              {hero.h1}
            </h1>
            <p className="hb-title">{hero.title}</p>
            <p className="hb-lead hb-lead--in">{hero.lead}</p>
            <a className="session-request hb-action" {...linkProps(hero.primary.href)}>
              {hero.primary.label} <Arrow />
            </a>
            {hero.price ? <p className="hb-price">{hero.price}</p> : null}
          </div>
        </>
      ),
    },
    {
      id: "approach",
      label: approach.h2,
      content: (
        <>
          <Photo image={images.banner.approach} sizes={SIZES.approach} />
          <div className="hb-copy">
            <p className="hero-eyebrow">{approach.eyebrow}</p>
            <h2 className="hb-title" id="approach-heading">
              {approach.h2Lines.map((line) => (
                <span className="hb-line" key={line}>
                  {line}
                </span>
              ))}
            </h2>
            <p className="hb-lead hb-lead--strong">{approach.statement.join(" ")}</p>
            {approach.body.map((paragraph) => (
              <p className="hb-lead" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <a className="hero-approach-link hb-link" {...linkProps(approach.link.href)}>
              {approach.link.label} <Arrow />
            </a>
          </div>
        </>
      ),
    },
  ];
  const count = slides.length;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const moving = playing && !held && seen;
  useEffect(() => {
    if (!moving) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) setIndex((at) => (at + 1) % count);
    }, SLIDE_EVERY);
    return () => window.clearTimeout(timer);
  }, [moving, index, count]);

  /** Chosen by the visitor: it stays where they put it. */
  const go = (step: number) => {
    setPlaying(false);
    setIndex((at) => (at + step + count) % count);
  };

  // A swipe across the banner (touch only; the page still scrolls).
  const touch = useRef<{ x: number; y: number } | null>(null);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hb"
      aria-labelledby="hero-heading"
      aria-roledescription={ui.banner.role}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
      onTouchStart={(event) => {
        const point = event.touches[0];
        touch.current = { x: point.clientX, y: point.clientY };
      }}
      onTouchEnd={(event) => {
        const from = touch.current;
        const to = event.changedTouches[0];
        touch.current = null;
        if (!from) return;
        const dx = to.clientX - from.x;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(to.clientY - from.y)) {
          go(dx < 0 ? 1 : -1);
        }
      }}
    >
      <div className="hb-stage" aria-live={playing ? "off" : "polite"}>
        {slides.map((slide, at) => (
          <div
            key={slide.id}
            className="hb-slide"
            data-slide={slide.id}
            data-on={at === index || undefined}
            role="group"
            aria-label={fill(ui.banner.slide, { n: at + 1, count })}
            aria-hidden={at === index ? undefined : true}
          >
            {slide.content}
          </div>
        ))}
      </div>
      <div className="hb-keys">
        <SoundKey sectionRef={sectionRef} />
        <button
          type="button"
          className="hb-key"
          aria-label={playing ? ui.banner.pause : ui.banner.play}
          title={playing ? ui.banner.pause : ui.banner.play}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <button type="button" className="hb-key" aria-label={ui.banner.previous} title={ui.banner.previous} onClick={() => go(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <span className="hb-count" aria-hidden="true">
          {index + 1} / {count}
        </span>
        <button type="button" className="hb-key" aria-label={ui.banner.next} title={ui.banner.next} onClick={() => go(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      {/* Phones: head office's paragraph is too long for an 873 × 1224
          banner at a readable size, so it stands just beneath it. */}
      <p className="hb-lead hb-lead--below">{hero.lead}</p>
    </section>
  );
}
