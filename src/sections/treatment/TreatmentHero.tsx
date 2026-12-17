/* ---------------------------------------------------------------------------
 * Individual treatment 01: The Intimate Ritual.
 *
 * The reusable hero of every individual treatment page: words, CTA and
 * photograph all come from the page's data
 * (src/content/individualTreatments.ts). The composition, entrance and
 * styles are the shared split hero's (src/components/SplitHero.tsx), also
 * used by the location pages. (No line and dot at the foot, unlike the
 * First Visit page.)
 * ------------------------------------------------------------------------- */
import { Arrow } from "@/components/Arrow";
import { SplitHero } from "@/components/SplitHero";
import { TREATMENTS_BACK, type IndividualTreatment } from "@/content/individualTreatments";
import { linkProps } from "@/content/routes";

export function TreatmentHero({ hero }: { hero: IndividualTreatment["hero"] }) {
  return (
    // The H1 is the eyebrow (category and outlet), at the eyebrow's size;
    // the treatment's name below it is the display line.
    <SplitHero
      id="tt-h1"
      eyebrow={hero.h1}
      headingOn="eyebrow"
      title={hero.title}
      lead={hero.intro}
      back={TREATMENTS_BACK}
      photo={hero.photo}
    >
      <a className="session-request" {...linkProps(hero.cta.href)}>
        {hero.cta.label} <Arrow />
      </a>
      {/* An award or press note under the button, where one is listed
          (src/content/press.ts). */}
      {hero.award ? (
        <p className="tt-award">
          {hero.award.text}{" "}
          <a href={hero.award.href} target="_blank" rel="noopener noreferrer">
            {hero.award.label}
          </a>
        </p>
      ) : null}
    </SplitHero>
  );
}
