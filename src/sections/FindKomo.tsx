/* ---------------------------------------------------------------------------
 * Find KOMO in Singapore: the outlets section as the homepage shows it (the
 * Phase 1 field guide's heading and directions link, the branch above,
 * each outlet's address under its name), the same on every page that
 * shows the locations: Home, About and First Visit (the owner, 18
 * December 2026). Words: src/content/home.ts (`outlets`). Styles:
 * src/styles/find-komo.css.
 * ------------------------------------------------------------------------- */
import { useId } from "react";
import { Arrow } from "@/components/Arrow";
import { VISIT_ANCHOR } from "@/content/contact";
import { home } from "@/content/home";
import { linkProps } from "@/content/routes";
import { Outlets } from "@/sections/Outlets";
import "@/styles/find-komo.css";

export function FindKomo({
  anchor = false,
  className,
}: {
  /** Carry the header's booking anchor (the homepage only). */
  anchor?: boolean;
  className?: string;
}) {
  const id = useId();
  return (
    <Outlets
      className={className}
      labelledBy={id}
      addresses={home.outlets.addresses}
      branchAbove
      // The homepage only: the entrance (the owner, 28 December 2026).
      words={
        <>
          {anchor ? (
            <span id={VISIT_ANCHOR} className="outlets-anchor" aria-hidden="true" />
          ) : null}
          <h2 id={id} className="outlets-heading">
            {home.outlets.heading}
          </h2>
          <p className="outlets-intro">{home.outlets.intro}</p>
          <p className="outlets-guide">
            <a className="session-detail-link" {...linkProps(home.outlets.link.href)}>
              {home.outlets.link.label} <Arrow />
            </a>
          </p>
        </>
      }
    />
  );
}
