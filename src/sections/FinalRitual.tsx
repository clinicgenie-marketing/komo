/* ---------------------------------------------------------------------------
 * 08 The Final Ritual (design lock: KOMO – The Final Ritual V1.1, seamless
 * botanical integration)
 *
 * The homepage's closing invitation, between Google Reviews and the footer:
 * one frosted botanical ground shared with the footer and darkening gently
 * towards the page's foot, a centred two-line headline and one Water Ritual
 * CTA into the visit form.
 *
 *   01 Leaving the reviews   a compact ivory mist at the section's top
 *                            thins away over the botanical ground (CSS,
 *                            .ritual::before; Botanical Mist Transition V1.1).
 *   03 The invitation         eyebrow, headline lines, supporting copy rise
 *                            12-20px and fade in, 150ms apart (800ms each).
 *   04 The invitation to visit the CTA, then the microcopy (600ms).
 *   05 The Water Ritual       hover or keyboard focus: the shared button's
 *                            water rises, two or three rings spread from the
 *                            pill like a disturbance on still water.
 *   06 The seamless conclusion the same botanical ground and shade carry on
 *                            through the footer; the footer wordmark closes.
 *
 * One IntersectionObserver marks the section revealed once (well before it
 * is fully in view), and CSS transitions do the rest. Without JavaScript,
 * or with reduced motion, everything is shown in its final state: the
 * hidden starting state applies only once the script has armed it.
 * No pinning, no scroll listeners, no animation loops.

 * ------------------------------------------------------------------------- */
import { Fragment, useEffect, useId, useRef, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { linkProps } from "@/content/routes";
import { mediaUrl } from "@/lib/media";
import { createWaterRipple } from "@/lib/waterRipple";
import { ui } from "@/content/ui";

/** The one frosted botanical ground shared with the footer
    (public/images/home), served from its optimised copy. */
const GROUND = "/images/home/treatment-bg-3.png";

/** A page's own words for the invitation, in its own markup and motion. */
export type FinalRitualInvitation = {
  /** Shown only where approved copy supplies one. */
  eyebrow?: string;
  /** One or more lines, each its own line on wider screens. */
  heading: string[];
  body: string[];
  cta: { label: string; href: string };
  /** A second action, a quiet text link beneath the pill. */
  link?: { label: string; href: string };
  /** Shown only where approved copy supplies one. */
  micro?: string;
};

/** The homepage's invitation (the default). */
const DEFAULT_INVITATION: FinalRitualInvitation = {
  eyebrow: ui.ritual.eyebrow,
  heading: ui.ritual.heading,
  body: ui.ritual.body,
  cta: { label: ui.ritual.cta, href: "/contact/#visit-form" },
  micro: ui.ritual.micro,
};

/**
 * `invitation`: a page's own words in the invitation's place (the
 * individual treatment pages): same markup, type, CTA, water and motion.
 *
 * `children`: a page's own closing content, in place of the invitation
 * (eyebrow, headline, copy, "Request a visit", microcopy and branch), on
 * the same ground, curve and water. `labelledBy` then names its heading.
 * Without them (every page but /first-visit/) the section is unchanged.
 *
 * `bare`: the ground alone (the curve, the green, the water), with no
 * invitation on it: /contact/, where the form sits just above and floats
 * over the join (the owner, 10 December 2026). With `children`, those sit
 * on the ground as they are, without the invitation's spacing or motion
 * (/contact/'s other ways to get in touch; `labelledBy` names their
 * heading). With nothing to read it is hidden from assistive technology.
 */
export function FinalRitual({
  children,
  labelledBy,
  invitation = DEFAULT_INVITATION,
  bare = false,
}: {
  children?: ReactNode;
  labelledBy?: string;
  invitation?: FinalRitualInvitation;
  bare?: boolean;
} = {}) {
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const rippleRef = useRef<HTMLCanvasElement>(null);

  // Interactive water ripples over the green (src/lib/waterRipple.ts):
  // pointer movement draws them, a click or tap drops a larger one. Off
  // with reduced motion.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = rippleRef.current;
    if (!section || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const water = createWaterRipple(section, canvas, { hint: true });
    return () => water.destroy();
  }, []);

  // V1.1, seamless botanical integration: this section and the footer
  // beneath it share one background, drawn once across both. Each paints
  // its own part of the same picture and the same top-to-bottom shade
  // (CSS, .ritual and html[data-closing] .site-footer); here the pair is
  // measured so the two parts meet exactly: the height of both together,
  // and how far down the footer starts. Set on <html>, on this page only.
  useEffect(() => {
    const section = sectionRef.current;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!section || !footer) return;
    const root = document.documentElement;
    root.style.setProperty("--closing-image", `url("${mediaUrl(GROUND, 1672, 1)}")`);
    // A section between this one and the footer that shares the ground
    // (the Orchard Trial Collection): where its part of the picture begins.
    const part = document.querySelector<HTMLElement>("[data-closing-part]");
    const size = () => {
      const top = section.getBoundingClientRect().top;
      const foot = footer.getBoundingClientRect();
      root.style.setProperty("--closing-h", `${Math.ceil(foot.bottom - top)}px`);
      root.style.setProperty("--closing-offset", `${foot.top - top}px`);
      if (part) {
        root.style.setProperty(
          "--closing-part-offset",
          `${part.getBoundingClientRect().top - top}px`,
        );
      }
    };
    size();
    root.dataset.closing = "";
    const observer = new ResizeObserver(size);
    // Border boxes: this section's height also changes through its padding
    // (the dawn's length), which the default content box would not report.
    observer.observe(section, { box: "border-box" });
    observer.observe(footer, { box: "border-box" });
    if (part) observer.observe(part, { box: "border-box" });
    return () => {
      observer.disconnect();
      delete root.dataset.closing;
      ["--closing-image", "--closing-h", "--closing-offset", "--closing-part-offset"].forEach(
        (name) => root.style.removeProperty(name),
      );
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    // Reduced motion (or no IntersectionObserver): the final state at once.
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    // Already on screen (a reload part-way down, an anchor link): no
    // entrance, so nothing visible ever disappears.
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    section.dataset.reveal = "armed";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        section.dataset.reveal = "shown";
        observer.disconnect();
      },
      // Starts as the section's top passes the lower fifth of the screen.
      { rootMargin: "0px 0px -20% 0px", threshold: 0 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={bare ? "ritual ritual--bare" : "ritual"}
      aria-labelledby={bare ? labelledBy : (labelledBy ?? `${id}-heading`)}
      aria-hidden={(bare && !children) || undefined}
      // Light header controls over the green.
      data-header-tone="light"
    >
      <canvas className="ritual-water" ref={rippleRef} aria-hidden="true" />

      {bare ? (
        (children ?? null)
      ) : children ? (
        <div className="ritual-copy ritual-copy--page">{children}</div>
      ) : (
        <div className="ritual-copy">
          {invitation.eyebrow ? (
            <p
              className="ritual-eyebrow ritual-step"
              style={{ "--step": 0 } as React.CSSProperties}
            >
              {invitation.eyebrow}
            </p>
          ) : null}
          <h2 className="ritual-heading" id={`${id}-heading`}>
            {invitation.heading.map((line, index) => (
              <Fragment key={line}>
                {index ? " " : null}
                <span
                  className="ritual-line ritual-step"
                  style={{ "--step": index + 1 } as React.CSSProperties}
                >
                  {line}
                </span>
              </Fragment>
            ))}
          </h2>
          <div
            className="ritual-lead ritual-step"
            style={{ "--step": invitation.heading.length + 1 } as React.CSSProperties}
          >
            {invitation.body.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="ritual-action ritual-cta-step">
            <span className="ritual-ripples" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <a className="session-request ritual-cta" {...linkProps(invitation.cta.href)}>
              {invitation.cta.label} <Arrow />
            </a>
          </div>
          {invitation.link ? (
            <a className="ritual-link ritual-micro-step" {...linkProps(invitation.link.href)}>
              <span>{invitation.link.label}</span> <Arrow />
            </a>
          ) : null}
          {invitation.micro ? (
            <p className="ritual-micro ritual-micro-step">{invitation.micro}</p>
          ) : null}
          <Motif name="branch" className="ritual-branch ritual-micro-step" />
        </div>
      )}
    </section>
  );
}
