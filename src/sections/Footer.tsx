/* ---------------------------------------------------------------------------
 * 09 Footer
 *
 * The close of the page, one whole with The Final Ritual above it: the
 * ritual's green settles into the footer's own colour, and the footer
 * scrolls with the page (no separate motion), so the two read as one
 * composition.
 *
 * Centred: the KOMO wordmark with "Singapore" beneath it, a fine rule, the
 * Explore, About and Visit groups as centred columns (two across on
 * phones, Visit beneath), and the legal links in one centred row.
 *
 * Destinations: src/content/footer.ts.
 * ------------------------------------------------------------------------- */
import { Motif } from "@/components/Motif";
import { sharedLinkProps } from "@/content/routes";
import { FOOTER_NAME, FOOTER_PLACE, footerGroups, legalLinks } from "@/content/footer";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Motif name="corner" className="motif-corner" />
      <div className="footer-inner">
        <a className="footer-brand" href="/" aria-label={`${FOOTER_NAME}, home`}>
          <span className="wordmark footer-wordmark" aria-hidden="true" />
          <span className="footer-place" aria-hidden="true">
            {FOOTER_PLACE}
          </span>
        </a>

        <nav className="footer-nav" aria-label="Footer">
          {footerGroups.map((group) => (
            <div key={group.title} className="footer-group">
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a {...sharedLinkProps(link.href)}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <ul className="footer-legal" aria-label="Legal">
          {legalLinks.map((link) => (
            <li key={link.label}>
              <a {...sharedLinkProps(link.href)}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
