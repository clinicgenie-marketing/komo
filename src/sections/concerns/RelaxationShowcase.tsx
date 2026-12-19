/* ---------------------------------------------------------------------------
 * 02 Problems & Concerns, fifth selection: Relaxation.
 *
 * Not a concern but two Scalp SPA services, set in the same layout as the
 * other four selections (index.css, .cshow-standard): the photograph on the
 * left, the words on the right (stacked below 1024px, photograph first).
 * The words: the heading, then a toggle between the two services (Gua sha,
 * Waterfall), then the chosen one's duration, name, description and
 * action. The photograph changes with the toggle, frost to clarity as the
 * concerns' photographs do; the words fade across in one shared cell, so
 * nothing below moves. No price is shown. Each service carries
 * `data-service`.
 * ------------------------------------------------------------------------- */
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Relaxation } from "@/content/concernDiscovery";
import { Arrow } from "@/components/Arrow";
import { mediaEntry, responsive } from "@/lib/media";
import { linkProps } from "@/content/routes";
import { fill, ui } from "@/content/ui";

/** Drawn width of the photograph (as the other selections'). */
const PHOTO_SIZES = "(max-width: 1023px) 92vw, min(52vw, 660px)";

export function RelaxationShowcase({
  relaxation,
  active,
}: {
  relaxation: Relaxation;
  active: boolean;
}) {
  const { services } = relaxation;
  const [chosen, setChosen] = useState(0);
  /** The photograph shown before, held beneath until it is covered. */
  const [under, setUnder] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const choose = (index: number) => {
    if (index === chosen) return;
    setUnder(chosen);
    setChosen(index);
  };

  // Arrow keys move between the two sides, as in any tab list.
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? services.length - 1
          : (index + (event.key === "ArrowRight" ? 1 : -1) + services.length) % services.length;
    choose(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="cshow-standard relax" data-active={active || undefined} inert={!active}>
      <div className="cshow-figure">
        <div className="cshow-frame">
          <div className="tshow-photo">
            {services.map((service, index) => {
              const entry = mediaEntry(service.image.src);
              return (
                <img
                  key={service.id}
                  {...responsive(service.image.src, PHOTO_SIZES)}
                  className="tshow-shot"
                  data-state={index === chosen ? "on" : index === under ? "under" : undefined}
                  width={entry?.width}
                  height={entry?.height}
                  alt={service.image.alt}
                  aria-hidden={index === chosen ? undefined : true}
                  style={{ objectPosition: service.focus }}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              );
            })}
          </div>
        </div>
        {/* The room the other selections keep beneath their photograph. */}
        <p className="cshow-note" />
      </div>

      <div className="cshow-info">
        <h3 className="cshow-title relax-title">{relaxation.heading}</h3>

        <div
          className="relax-toggle"
          role="tablist"
          aria-label={ui.relaxation}
          style={{ "--chosen": chosen } as CSSProperties}
        >
          <span className="relax-toggle-thumb" aria-hidden="true" />
          {services.map((service, index) => (
            <button
              key={service.id}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${service.id}`}
              className="relax-toggle-option"
              aria-selected={index === chosen}
              aria-controls={`${id}-panel-${service.id}`}
              tabIndex={index === chosen ? 0 : -1}
              onClick={() => choose(index)}
              onKeyDown={(event) => onKey(event, index)}
            >
              {service.toggle}
            </button>
          ))}
        </div>

        <div className="relax-panels">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={`${id}-panel-${service.id}`}
              className="cshow-panel"
              role="tabpanel"
              aria-labelledby={`${id}-tab-${service.id}`}
              data-service={service.id}
              data-active={index === chosen || undefined}
              inert={index !== chosen}
            >
              <p className="relax-time">{fill(ui.minutes, { n: service.minutes })}</p>
              <h4 className="relax-name">{service.name}</h4>
              <p className="relax-experience">{service.body}</p>
              <a className="arrange-button relax-cta" {...linkProps(service.cta.href)}>
                {service.cta.label}
                <Arrow />
              </a>
            </div>
          ))}
        </div>
        {relaxation.compare ? (
          <a className="session-detail-link relax-compare" {...linkProps(relaxation.compare.href)}>
            {relaxation.compare.label} <Arrow />
          </a>
        ) : null}
      </div>
    </div>
  );
}
