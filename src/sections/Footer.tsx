/* ---------------------------------------------------------------------------
 * 09 Footer
 *
 * The close of the page, one whole with The Final Ritual above it: the
 * ritual's green settles into the footer's own colour, and the footer
 * scrolls with the page (no separate motion), so the two read as one
 * composition.
 *
 * Centred: the KOMO wordmark with "Singapore" beneath it, a fine rule, the
 * Explore, About and Visit groups as centred columns, and the legal links
 * in one centred row.
 *
 * Phones (760px and below), the Editorial Directory: everything left on
 * one axis. The wordmark, a rule, Explore and About as two columns, a
 * rule, Visit across the full width, a rule, the legal links and credits,
 * kept clear of the pinned buttons at the bottom right.
 *
 * Destinations: src/content/footer.ts.
 * ------------------------------------------------------------------------- */
import { BackToTop } from "@/components/BackToTop";
import { Motif } from "@/components/Motif";
import { sharedLinkProps } from "@/content/routes";
import {
  FOOTER_COPYRIGHT_HOLDER,
  FOOTER_MAKER,
  FOOTER_NAME,
  FOOTER_PLACE,
  FOOTER_RIGHTS,
  footerGroups,
  legalLinks,
} from "@/content/footer";
import { localHref } from "@/content/routes";
import { ui } from "@/content/ui";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Motif name="leaves" className="motif-corner motif-corner-left" />
      <Motif name="corner" className="motif-corner" />
      <div className="footer-inner">
        <a className="footer-brand" href={localHref("/")} aria-label={ui.homeLabel}>
          <span className="wordmark footer-wordmark" aria-hidden="true" />
          <span className="footer-place" aria-hidden="true">
            {FOOTER_PLACE}
          </span>
        </a>

        <nav className="footer-nav" aria-label={ui.footerNav}>
          {footerGroups.map((group) => (
            <div key={group.title} className="footer-group" data-wide={group.wide || undefined}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      {...(link.disabled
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
          <span>
            © {new Date().getFullYear()} {FOOTER_COPYRIGHT_HOLDER}. {FOOTER_RIGHTS}
          </span>
          <span>
            {FOOTER_MAKER.lead}{" "}
            <a href={FOOTER_MAKER.href} target="_blank" rel="noopener">
              {FOOTER_MAKER.name}
            </a>
          </span>
        </p>
      </div>
      <BackToTop />
    </footer>
  );
}
