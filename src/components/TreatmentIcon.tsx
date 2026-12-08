/**
 * Line icons for the four treatments (Section 02's boxes). Drawn in the
 * current text colour (stroke="currentColor"), so they follow the label
 * they sit in. Decorative: the treatment's name beside them carries the
 * meaning.
 */
const PATHS: Record<string, string[]> = {
  "scalp-care": [
    "M14 40C18 32 25 28 32 28C39 28 46 32 50 40",
    "M20 45C24 39 28 36 32 36C36 36 40 39 44 45",
    "M32 12C29.8 15.2 28 18 28 20.8C28 23.8 30.2 26 32 26C33.8 26 36 23.8 36 20.8C36 18 34.2 15.2 32 12Z",
  ],
  "deep-scalp-care": [
    "M14 24C18 20 23 18 28 18",
    "M50 24C46 20 41 18 36 18",
    "M32 12C29.8 15.1 28.2 17.5 28.2 20C28.2 22.7 30.1 24.6 32 24.6C33.9 24.6 35.8 22.7 35.8 20C35.8 17.5 34.2 15.1 32 12Z",
    "M32 25.5V33",
    "M32 33C28 33 24.5 36.2 24.5 40.5C24.5 45.7 27.8 49.8 32 53C36.2 49.8 39.5 45.7 39.5 40.5C39.5 36.2 36 33 32 33Z",
    "M22 30C23.5 28.8 25.2 28 27 27.5",
    "M42 30C40.5 28.8 38.8 28 37 27.5",
  ],
  "hair-care": [
    "M20 12C14 20 15 29 21 36C26 42 26 49 21 56",
    "M32 10C26 19 27 29 33 37C38 43 38 50 33 56",
    "M44 12C38 20 39 29 45 36C50 42 50 49 45 56",
  ],
  "scalp-spa": [
    "M24 12V32C24 35.5 26.5 38 30 38",
    "M32 12V38",
    "M40 12V32C40 35.5 37.5 38 34 38",
    "M14 47C18 44 23 42.5 28 42.5C33 42.5 37 44 41 47C44 49 47 50 50 50",
    "M18 54C21 52 24.5 51 28.5 51C32.5 51 36 52 39 54C41.5 55.6 44 56 46 56",
  ],
};

export function TreatmentIcon({ id }: { id: string }) {
  const paths = PATHS[id];
  if (!paths) return null;
  return (
    <span className="komo-icon" aria-hidden="true">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" focusable="false">
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
    </span>
  );
}
