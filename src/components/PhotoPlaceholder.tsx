/**
 * Stand-in for a photograph the Phase 1 field guide (18 December 2026)
 * calls for but KOMO has not supplied. Says what belongs there, so the
 * gap is obvious in review; swap for a real <img> when the photo arrives.
 * Styles: src/styles/photo-placeholder.css.
 */
import "@/styles/photo-placeholder.css";
import { tr } from "@/content/i18n";

export function PhotoPlaceholder({
  label,
  ratio = "4 / 3",
  className = "",
}: {
  /** What the photograph should show, e.g. "Level 3 storefront at Orchard". */
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      className={`photo-placeholder ${className}`.trim()}
      role="img"
      aria-label={`${tr("Photo to come:")} ${tr(label)}`}
      style={{ ["--ph-ratio" as string]: ratio }}
    >
      <span>
        {tr("Photo to come:")} {tr(label)}
      </span>
    </div>
  );
}
