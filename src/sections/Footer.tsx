/* ---------------------------------------------------------------------------
 * 09 Footer
 *
 * The close of the page, one whole with The Final Ritual above it: the
 * ritual's green settles into the footer's own colour, and the footer
 * scrolls with the page (no separate motion), so the two read as one
 * composition.
 *
 * Wider screens, the Editorial Signature (V1.0, 11 December 2026): one
 * left axis and four columns on one upper line. The KOMO wordmark with
 * "Singapore" beneath it and the brand line, then Explore, About and
 * Visit; one fine rule, and beneath it the copyright, the legal links and
 * the site's maker in one row. Tablets: the brand above the three groups.
 * Maidenhair sits low at the left and along the right edge, behind the
 * words. The columns and the legal row arrive once, a moment apart.
 *
 * Phones (760px and below), the Editorial Directory: everything left on
 * one axis. The wordmark and the brand line, a rule, Explore and About as
 * two columns, a rule, Visit across the full width, a rule, the legal
 * links and credits, kept clear of the pinned buttons at the bottom right.
 *
 * Destinations: src/content/footer.ts.
 * ------------------------------------------------------------------------- */
import { SocialLinks } from "@/components/SocialLinks";
import { home } from "@/content/home";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { currentColours, setColours, type Colours } from "@/lib/colours";
import { isZh, tr } from "@/content/i18n";
import { BackToTop } from "@/components/BackToTop";
import { Motif } from "@/components/Motif";
import { mediaUrl } from "@/lib/media";
import { PREVIEW_LINKS, sharedLinkProps } from "@/content/routes";
import {
  FOOTER_COPYRIGHT_HOLDER,
  FOOTER_RIGHTS,
  footerGroups,
  legalLinks,
} from "@/content/footer";
import { ui } from "@/content/ui";

/** The maidenhair ground (public/images/backgrounds), as the split hero's
    sprig (.fvi-fern): here its lower-left branch, lightened onto the green. */
const FERN = "/images/backgrounds/leaf-ground-09.png";

/** A part's place in the entrance (index.css, .footer-step). */
const step = (n: number) => ({ "--step": n }) as CSSProperties;

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  // The entrance, once: the footer waits out of sight, then its parts
  // arrive a moment apart as it comes into view (CSS, wider screens only).
  // Reduced motion, or already on screen: shown as it is, never hidden.
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    const rect = footer.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    footer.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        footer.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0 },
    );
    observer.observe(footer);
    return () => {
      observer.disconnect();
      delete footer.dataset.reveal;
    };
  }, []);

  const fern = { backgroundImage: `url("${mediaUrl(FERN, 1672, 1)}")` };

  return (
    <>
    {/* Head office (24 December 2026): no logo in the footer and its
        details in plain columns. "Follow KOMO Singapore" is the first
        column (its own band above the footer before, HomeGuide.tsx
        FollowKomo), then About and Visit, on one line. */}
    <footer className="site-footer" ref={footerRef}>
      {/* The maidenhair and the leaf corners, back on the decision of the
          owner's boss (24 December 2026; head office had asked for none). */}
      <div className="footer-fern footer-fern--left" aria-hidden="true" style={fern} />
      <div className="footer-fern footer-fern--right" aria-hidden="true" style={fern} />
      <Motif name="leaves" className="motif-corner motif-corner-left" />
      <Motif name="corner" className="motif-corner" />
      <div className="footer-inner">
        <nav className="footer-nav" aria-label={ui.footerNav}>
          <div className="footer-group footer-social footer-step" style={step(0)}>
            <h2>{home.follow.heading}</h2>
            {/* KOMO's social accounts (src/content/social.ts). */}
            <SocialLinks className="footer-follow" />
          </div>
          {footerGroups.map((group, index) => (
            <div
              key={group.title}
              className="footer-group footer-step"
              data-wide={group.wide || undefined}
              style={step(index + 1)}
            >
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      {...(link.disabled && !PREVIEW_LINKS
                        ? { "aria-disabled": true, "data-pending": link.href }
                        : sharedLinkProps(link.href))}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* The legal strip. Phones: the links, then the two credit lines.
            Wider screens: copyright, links, maker in one row (CSS order). */}
        <div className="footer-base footer-step" style={step(footerGroups.length + 1)}>
          {legalLinks.length > 0 && (
            <ul className="footer-legal" aria-label={ui.legalNav}>
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a {...sharedLinkProps(link.href)}>{link.label}</a>
                </li>
              ))}
            </ul>
          )}

          <p className="footer-copyright">
            <span className="footer-rights">
              © {new Date().getFullYear()} {FOOTER_COPYRIGHT_HOLDER}{tr(". ")}{FOOTER_RIGHTS}
            </span>
            {/* No maker's credit (head office, 24 December 2026; put back
                and removed again the same day on the owner's word). */}
          </p>
          <ColourSwitch />
        </div>
      </div>
      <BackToTop />
    </footer>
    </>
  );
}

/**
 * TEMPORARY (the owner, 21 December 2026): a faint dot at the very foot of
 * the footer that swaps between the eight KOMO colours and the earlier ones,
 * for review. Remove it, with src/lib/colours.ts, for the final version.
 */
function ColourSwitch() {
  const [colours, setState] = useState<Colours>(() =>
    typeof document === "undefined" ? "komo8" : currentColours(),
  );
  const next: Colours = colours === "komo8" ? "current" : "komo8";
  const label = isZh
    ? next === "current"
      ? "改用之前的颜色"
      : "改用新的 KOMO 颜色"
    : next === "current"
      ? "Show the earlier colours"
      : "Show the new KOMO colours";
  return (
    <button
      type="button"
      className="footer-colour-switch"
      data-colours={colours}
      aria-label={label}
      title={label}
      onClick={() => {
        setColours(next);
        setState(next);
      }}
    />
  );
}
