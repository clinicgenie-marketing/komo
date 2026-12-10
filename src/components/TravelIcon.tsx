/**
 * Travel icons for the outlet pages' "Getting here": front views of a train,
 * a bus, a taxi and a car, in outline with round caps and the text colour
 * (the owner's reference set, 10 December 2026: the Lucide drawings the
 * site's other icons come from). The icon is chosen from the label:
 * "By MRT", "By bus", "By car", "By taxi or private hire". Decorative only;
 * the label says it in words.
 */
import { BusFront, CarFront, CarTaxiFront, TrainFront } from "lucide-react";

const ICONS = {
  mrt: TrainFront,
  bus: BusFront,
  car: CarFront,
  taxi: CarTaxiFront,
} as const;

export type TravelMode = keyof typeof ICONS;

/** Picks the icon from a label such as "By taxi or private hire". */
export function travelMode(label: string): TravelMode | null {
  const l = label.toLowerCase();
  // English, then the Chinese site's words (src/content/zh/GLOSSARY.md).
  if (l.includes("mrt") || l.includes("train") || l.includes("地铁")) return "mrt";
  if (l.includes("bus") || l.includes("巴士")) return "bus";
  if (
    l.includes("taxi") ||
    l.includes("private hire") ||
    l.includes("出租车") ||
    l.includes("私召车")
  )
    return "taxi";
  if (l.includes("car") || l.includes("drive") || l.includes("自驾") || l.includes("驾车"))
    return "car";
  return null;
}

export function TravelIcon({ label }: { label: string }) {
  const mode = travelMode(label);
  if (!mode) return null;
  const Icon = ICONS[mode];
  // Size and line weight: .travel-icon (src/styles/outlet-page.css).
  return <Icon className="travel-icon" aria-hidden="true" focusable="false" />;
}
