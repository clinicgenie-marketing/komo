/** KOMO's social accounts as a row of icon links (src/content/social.ts).
    Each opens in a new tab; styles: index.css, .follow-row. */
import { SocialMark } from "@/components/SocialMark";
import { socialLinks } from "@/content/social";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`follow-row ${className}`.trim()} aria-label="Follow KOMO">
      {socialLinks.map((link) => (
        <li key={link.platform}>
          <a
            className="follow-link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            <SocialMark platform={link.platform} className="follow-mark" />
          </a>
        </li>
      ))}
    </ul>
  );
}
