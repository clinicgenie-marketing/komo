/** KOMO's social accounts as a row of icon links (src/content/social.ts).
    Each opens in a new tab; styles: index.css, .social-links. */
import { SocialMark } from "@/components/SocialMark";
import { socialLinks } from "@/content/social";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`social-links ${className}`.trim()} aria-label="KOMO on social media">
      {socialLinks.map((link) => (
        <li key={link.platform}>
          <a
            className="social-link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            <SocialMark platform={link.platform} className="social-mark" />
          </a>
        </li>
      ))}
    </ul>
  );
}
