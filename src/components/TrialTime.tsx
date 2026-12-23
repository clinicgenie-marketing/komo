import { Clock } from "lucide-react";

/**
 * Phones: a trial's length as a small Dark Earth pill with a clock, just
 * under its name (the owner, 23 December 2026: "put all the minutes up to
 * the title [with clock icon in a pill of brown] so the prices and button
 * can tighten spacing"). Wider screens keep the length beneath the price
 * and leave this hidden (trial-collection.css). Takes the length as any
 * card states it ("50 min", "50 minutes", "for 50 minutes.", "，50 分钟。").
 */
export function TrialTime({ duration }: { duration: string }) {
  const text = duration
    .replace(/^(for\s+|，)/, "")
    .replace(/[.。]$/, "")
    .replace(/\bmin$/, "minutes");
  return (
    <p className="trials-time">
      <Clock strokeWidth={1.6} />
      <span>{text}</span>
    </p>
  );
}
