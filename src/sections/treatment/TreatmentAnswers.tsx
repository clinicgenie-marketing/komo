/* ---------------------------------------------------------------------------
 * Individual treatment: short answers (the KOMO Phase 1 field guide's short
 * sections, 18 December 2026).
 *
 * One to three answers side by side (stacked on phones), each a heading and
 * its paragraphs under a fine rule, in the page's own type (.tt-title,
 * .tt-body); a paragraph's closing link in the brand green. Where the data
 * gives an `aside`, a photograph (or a placeholder for one not supplied yet)
 * sits beside the answers, as the consultation's photograph does. Static:
 * no entrance of its own. Data: src/content/individualTreatments.ts.
 * ------------------------------------------------------------------------- */
import type { CSSProperties } from "react";
import { QuestionList } from "@/sections/GuideParts";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import type {
  TreatmentAnswer,
  TreatmentAnswers as Section,
  TreatmentLink,
} from "@/content/individualTreatments";
import { linkProps } from "@/content/routes";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

const SIZES = "(max-width: 860px) 88vw, 600px";

function AnswerLink({ link }: { link: TreatmentLink }) {
  const props = link.external
    ? { href: link.href, target: "_blank", rel: "noopener noreferrer" }
    : linkProps(link.href);
  return (
    <>
      <a className="tt-answer-link" {...props}>
        {link.label}
      </a>
      {link.after}
    </>
  );
}

function Answer({ item }: { item: TreatmentAnswer }) {
  const paragraphs = item.paragraphs ?? [];
  const last = paragraphs.length - 1;
  return (
    <div className="tt-answer">
      <h2 className="tt-answer-title">{item.heading}</h2>
      {paragraphs.map((paragraph, index) => (
        <p key={paragraph} className="tt-body">
          {paragraph}
          {index === last && item.link ? (
            <>
              {" "}
              <AnswerLink link={item.link} />
            </>
          ) : null}
        </p>
      ))}
      {/* A link with no paragraph before it stands as its own line. */}
      {!paragraphs.length && item.link ? (
        <p className="tt-body">
          <AnswerLink link={item.link} />
        </p>
      ) : null}
    </div>
  );
}

function Aside({ aside }: { aside: NonNullable<Section["aside"]> }) {
  if ("placeholder" in aside) {
    return <PhotoPlaceholder className="tt-answers-figure" label={aside.placeholder} ratio="5 / 4" />;
  }
  const { photo } = aside;
  const entry = mediaEntry(photo.image.src);
  return (
    <figure
      className="tt-lens-photo tt-answers-figure"
      style={{ backgroundColor: mediaColor(photo.image.src) }}
    >
      <img
        {...responsive(photo.image.src, SIZES)}
        width={entry?.width}
        height={entry?.height}
        alt={photo.image.alt}
        style={{ objectPosition: photo.focus }}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

export function TreatmentAnswers({ section }: { section: Section }) {
  const { items, aside } = section;
  if (section.accordion) {
    return (
      <section className="tt-section tt-answers tt-answers--questions">
        <div className="tt-wrap">
          <QuestionList
            items={items.map((item) => ({
              question: item.heading,
              // A link that finishes a sentence ("see the … .") keeps the
              // sentence whole; the link itself follows on its own line.
              answer: [
                ...(item.paragraphs ?? []),
                ...(item.link?.after ? [`${item.link.label}${item.link.after}`] : []),
              ].join(" "),
              link: item.link ? { label: item.link.label, href: item.link.href } : undefined,
            }))}
          />
        </div>
      </section>
    );
  }
  const list = (
    <div
      className="tt-answers-list"
      data-single={(!aside && items.length === 1) || undefined}
      style={{ "--tt-cols": aside ? 1 : items.length } as CSSProperties}
    >
      {items.map((item) => (
        <Answer key={item.heading} item={item} />
      ))}
    </div>
  );
  return (
    <section className="tt-section tt-answers">
      {aside ? (
        // The picture first: on the left on wide screens, above on phones.
        <div className="tt-wrap tt-split tt-answers-split" data-reverse={aside.reverse || undefined}>
          <Aside aside={aside} />
          {list}
        </div>
      ) : (
        <div className="tt-wrap">{list}</div>
      )}
    </section>
  );
}
