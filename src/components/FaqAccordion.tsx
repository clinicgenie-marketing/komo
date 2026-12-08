/* ---------------------------------------------------------------------------
 * The site's question-and-answer accordion: one design for every FAQ.
 *
 * Each row: a small icon in a soft sage circle, the question, and a fine
 * chevron on the right. The open row rests on a pane of glass (the only
 * filled state), its tile outlined in green and its question eased a few
 * pixels to the right; the answer sits beneath the question. Fine sage
 * rules separate the closed rows. Colours are the palette's own (styles/
 * faq-accordion.css).
 *
 * Behaviour: one open at a time (`defaultOpen`, or none); choosing the open
 * question closes it. Nothing opens by itself and the page is never
 * scrolled to a question: when an answer above the one chosen folds away,
 * the chosen row is held where it was.
 *
 * Accessibility: each question is a heading holding a button with
 * aria-expanded and aria-controls; each answer is a labelled region, kept
 * in the document when closed but `inert` (its link out of the tab order).
 * A link inside an answer never toggles it. Reduced motion: no transitions.
 * ------------------------------------------------------------------------- */
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, CircleHelp, type LucideIcon } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import "@/styles/faq-accordion.css";

export type FaqItem = {
  question: string;
  answer: string;
  link?: { label: string; href: string };
  /** The row's icon (lucide). A question mark where none is given. */
  icon?: LucideIcon;
};

/** How long a change of question takes to settle (faq-accordion.css). */
const SETTLE_MS = 480;

export function FaqAccordion({
  items,
  defaultOpen = null,
  onChoose,
  className = "",
}: {
  items: readonly FaqItem[];
  /** The question open at first; null for none. */
  defaultOpen?: number | null;
  /** Called on every choice (e.g. to end an entrance animation). */
  onChoose?: () => void;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(defaultOpen);
  /** The row just chosen and where it was on screen. */
  const anchor = useRef<{ button: HTMLElement; top: number } | null>(null);

  const choose = (index: number, button: HTMLElement) => {
    anchor.current = { button, top: button.getBoundingClientRect().top };
    onChoose?.();
    setOpen((current) => (current === index ? null : index));
  };

  // Only while the rows settle after a choice: keep the chosen row still
  // by moving the page by exactly as much as the rows above it moved.
  useLayoutEffect(() => {
    const held = anchor.current;
    if (!held) return;
    anchor.current = null;
    const end = performance.now() + SETTLE_MS;
    let frame = 0;
    const hold = () => {
      const delta = held.button.getBoundingClientRect().top - held.top;
      if (Math.abs(delta) >= 0.5) {
        window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      }
      if (performance.now() < end) frame = requestAnimationFrame(hold);
    };
    hold();
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div className={`faqa ${className}`.trim()}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${id}-q${index}`;
        const panelId = `${id}-a${index}`;
        const Icon = item.icon ?? CircleHelp;
        return (
          <div
            key={item.question}
            className="faqa-item"
            data-open={isOpen || undefined}
            style={{ "--i": index } as CSSProperties}
          >
            <h3 className="faqa-question">
              <button
                type="button"
                id={buttonId}
                className="faqa-toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={(event) => choose(index, event.currentTarget)}
              >
                <span className="faqa-tile" aria-hidden="true">
                  <Icon strokeWidth={1.4} />
                </span>
                <span className="faqa-question-text">{item.question}</span>
                <ChevronDown className="faqa-chevron" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              className="faqa-panel"
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
            >
              <div className="faqa-clip">
                <div className="faqa-answer">
                  <p>{item.answer}</p>
                  {item.link ? (
                    <a className="faqa-link" {...linkProps(item.link.href)}>
                      {item.link.label} <Arrow />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
