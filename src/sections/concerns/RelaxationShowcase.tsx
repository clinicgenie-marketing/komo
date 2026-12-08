/* ---------------------------------------------------------------------------
 * 02 Problems & Concerns, fifth selection: Relaxation.
 *
 * "Two Expressions of Relaxation": not a concern but a showcase of two
 * Scalp SPA services, so it has its own layout and never uses the standard
 * concern template (no hotspot, close-up or single recommendation). Each
 * service is its own block: photograph, ritual, name, its own paragraph
 * (which states its duration and price) and its own action.
 *
 * FUNCTIONAL LAYOUT, NOT THE FINAL DESIGN. Both services have equal weight,
 * side by side from 640px and stacked on phones. The proposed "Expanding
 * Ritual" interaction (60:40 on hover, the experiential heading "Two ways
 * to unwind.") waits for visual approval. It can be built here without
 * touching the rest of the section: each block already carries
 * `data-service`, and the pair is one flex row (index.css, `.relax-pair`).
 *
 * The two prices are different kinds (a first-visit price and an à la carte
 * price): each is stated in its own service's words, never as an offer.
 * ------------------------------------------------------------------------- */
import type { Relaxation } from "@/content/concernDiscovery";
import { Arrow } from "@/components/Arrow";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

/** Drawn width of one service's photograph (css px). */
const PHOTO_SIZES = "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, min(40vw, 560px)";

export function RelaxationShowcase({
  relaxation,
  active,
}: {
  relaxation: Relaxation;
  active: boolean;
}) {
  return (
    <div className="relax" data-active={active || undefined} inert={!active}>
      <h3 className="cshow-title relax-title">{relaxation.heading}</h3>
      <ul className="relax-pair">
        {relaxation.services.map((service) => {
          const entry = mediaEntry(service.image.src);
          return (
            <li key={service.id} className="relax-service" data-service={service.id}>
              <div
                className="relax-photo"
                style={{ backgroundColor: mediaColor(service.image.src) }}
              >
                <img
                  {...responsive(service.image.src, PHOTO_SIZES)}
                  width={entry?.width}
                  height={entry?.height}
                  alt={service.image.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ objectPosition: service.focus }}
                />
              </div>
              <div className="relax-words">
                {/* As a trial card in the closing section, left aligned:
                    name, description, price with the duration beside it, action. */}
                <h4 className="relax-name">{service.name}</h4>
                <p className="relax-experience">{service.body}</p>
                <p className="relax-price">
                  <strong>{service.price}</strong>
                  <span>{service.minutes} min</span>
                </p>
                <a
                  className="arrange-button arrange-button--outline relax-cta"
                  href={service.cta.href}
                >
                  {service.cta.label}
                  <Arrow />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
