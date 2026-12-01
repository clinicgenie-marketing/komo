/**
 * The treatment chosen in Section 02, read by Section 03. Section 03 shows
 * the chosen one, or Scalp Care when the visitor scrolls on without
 * choosing.
 */
import { useSyncExternalStore } from "react";
import { DEFAULT_TREATMENT, type TreatmentId } from "@/content/treatments";

let current: TreatmentId = DEFAULT_TREATMENT;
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
