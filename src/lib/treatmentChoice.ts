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

let current: TreatmentId | null = null;
const listeners = new Set<() => void>();

export function chooseTreatment(id: TreatmentId) {
  if (id === current) return;
  current = id;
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
