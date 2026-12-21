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
 * question closes it. Nothing opens by itself and the page stays where it
 * is: when an answer above the one chosen folds away, the rows below it
 * move up and the page does not scroll (the owner, 10 December 2026; it
 * used to scroll to hold the chosen row still, which read as the page
 * jumping). The one exception: a chosen question that would end above the
 * top of the screen is kept just in view.
 *
 * Accessibility: each question is a heading holding a button with
 * aria-expanded and aria-controls; each answer is a labelled region, kept
 * in the document when closed but `inert` (its link out of the tab order).
 * A link inside an answer never toggles it. Reduced motion: no transitions.
 * ------------------------------------------------------------------------- */
import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";
import { Arrow } from "@/components/Arrow";
import { linkProps } from "@/content/routes";
import "@/styles/faq-accordion.css";

export type FaqItem = {
  question: string;
  answer: string;
  /** `external`: opens in a new tab (WhatsApp). */
  link?: { label: string; href: string; external?: boolean };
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
  /** The row just chosen. */
  const chosen = useRef<HTMLElement | null>(null);

  const choose = (index: number, button: HTMLElement) => {
    chosen.current = button;
    onChoose?.();
    setOpen((current) => (current === index ? null : index));
  };

  // The page is left where it is. Only while the rows settle after a
  // choice, and only if the chosen question is carried above the top of
  // the screen (a long answer above it folded away): bring it back just
  // into view, under the header when the header is showing.
  useLayoutEffect(() => {
    const button = chosen.current;
    if (!button) return;
    chosen.current = null;
    const end = performance.now() + SETTLE_MS;
    let frame = 0;
    const keepInView = () => {
      const header = document.querySelector(".site-header[data-shown]");
      const floor = (header?.getBoundingClientRect().bottom ?? 0) + 16;
      const over = button.getBoundingClientRect().top - floor;
      if (over < -0.5) {
        window.scrollTo({ top: window.scrollY + over, behavior: "instant" });
      }
      if (performance.now() < end) frame = requestAnimationFrame(keepInView);
    };
    keepInView();
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div className={`faqa ${className}`.trim()}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${id}-q${index}`;
        const panelId = `${id}-a${index}`;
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
                  {/* One question mark for every row, site-wide (the owner,
                      18 December 2026). */}
                  <CircleHelp strokeWidth={1.4} />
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
                    <a
                      className="faqa-link"
                      {...(item.link.external
                        ? { href: item.link.href, target: "_blank", rel: "noreferrer" }
                        : linkProps(item.link.href))}
                    >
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
