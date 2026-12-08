/**
 * The care category the visitor has explicitly chosen in Section 02 (a
 * click, tap or key press on a category, or its "Explore" button), read by
 * Section 03. `null` until then: Section 03 does not exist, and the
 * products follow the gallery directly. The gallery's automatic rotation,
 * hovering and swiping only preview; they never write here.
 *
 * Kept for the life of the page (not stored): a fresh load starts unchosen.
 */
import { useSyncExternalStore } from "react";
import type { TreatmentId } from "@/content/treatments";
import type { ConcernId } from "@/content/concernDiscovery";

/** The chosen treatment, and the concern it was opened from (if any):
    Section 03 answers that concern. One object per choice, so React sees
    a change of either. */
export type TreatmentChoice = { treatment: TreatmentId; concern: ConcernId | null };

let current: TreatmentChoice | null = null;
const listeners = new Set<() => void>();

export function chooseTreatment(id: TreatmentId, concern: ConcernId | null = null) {
  if (current && current.treatment === id && current.concern === concern) return;
  current = { treatment: id, concern };
  listeners.forEach((listener) => listener());
}

export function getTreatment() {
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useTreatment() {
  return useSyncExternalStore(subscribe, getTreatment, getTreatment);
}
