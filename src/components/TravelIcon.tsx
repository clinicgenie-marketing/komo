/**
 * Fine-line travel icons for the outlet pages' "Getting here" rows: front
 * views of a train on its tracks, a bus, a car and a taxi, drawn with round
 * caps, no fill and the text colour (after the owner's reference set).
 * The icon is chosen from the row's label: "By MRT", "By bus", "By car",
 * "By taxi or private hire". Decorative only; the label says it in words.
 */

const car = (
  <>
    <path d="M3 16.5v-3c0-1 .6-1.8 1.5-2.1l1.6-.5 1.4-3.6c.3-.8 1-1.3 1.9-1.3h5.2c.9 0 1.6.5 1.9 1.3l1.4 3.6 1.6.5c.9.3 1.5 1.1 1.5 2.1v3Z" />
    <path d="M7.7 10.9 8.7 8.2c.2-.4.5-.6.9-.6h4.8c.4 0 .7.2.9.6l1 2.7Z" />
    <circle cx="6.2" cy="13.7" r="1.1" />
    <circle cx="17.8" cy="13.7" r="1.1" />
    <path d="M9.6 14.6h4.8M5 16.5v1.8c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7v-1.8M16 16.5v1.8c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7v-1.8M5.9 10.6H4.6M18.1 10.6h1.3" />
  </>
);

const ICONS = {
  mrt: (
    <>
      <path d="M6 15V7.5C6 4.8 8.2 2.5 11 2.5h2c2.8 0 5 2.3 5 5V15c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2Z" />
      <path d="M8 10V8.8C8 6.9 9.5 5.5 11.4 5.5h1.2C14.5 5.5 16 6.9 16 8.8V10Z" />
      <circle cx="9" cy="13.5" r="0.9" />
      <circle cx="15" cy="13.5" r="0.9" />
      <path d="M10.8 3.9h2.4M8.6 17l-2.6 4.5M15.4 17l2.6 4.5M7.5 19.3h9" />
    </>
  ),
  bus: (
    <>
      <rect x="5.5" y="2.5" width="13" height="16" rx="2.5" />
      <path d="M8.5 4.8h7" />
      <rect x="7" y="6.6" width="10" height="6.6" rx="1" />
      <path d="M12 6.6v6.6" />
      <circle cx="8.7" cy="15.7" r="0.9" />
      <circle cx="15.3" cy="15.7" r="0.9" />
      <path d="M7.3 18.5v1.8c0 .4.3.7.7.7h1.2c.4 0 .7-.3.7-.7v-1.8M13.9 18.5v1.8c0 .4.3.7.7.7h1.2c.4 0 .7-.3.7-.7v-1.8M5.5 7.3H4.6c-.3 0-.6.3-.6.6v2.3M18.5 7.3h.9c.3 0 .6.3.6.6v2.3" />
    </>
  ),
  car,
  taxi: (
    <>
      <rect x="10.1" y="3.7" width="3.8" height="1.9" rx="0.5" />
      {car}
    </>
  ),
} as const;

export type TravelMode = keyof typeof ICONS;

/** Picks the icon from a label such as "By taxi or private hire". */
export function travelMode(label: string): TravelMode | null {
  const l = label.toLowerCase();
  // English, then the Chinese site's words (src/content/zh/GLOSSARY.md).
  if (l.includes("mrt") || l.includes("train") || l.includes("地铁")) return "mrt";
  if (l.includes("bus") || l.includes("巴士")) return "bus";
  if (l.includes("taxi") || l.includes("private hire") || l.includes("出租车") || l.includes("私召车"))
    return "taxi";
  if (l.includes("car") || l.includes("drive") || l.includes("自驾") || l.includes("驾车")) return "car";
  return null;
}

export function TravelIcon({ label }: { label: string }) {
  const mode = travelMode(label);
  if (!mode) return null;
  return (
    <svg className="travel-icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[mode]}
    </svg>
  );
}
