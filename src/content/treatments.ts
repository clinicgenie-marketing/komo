/**
 * 02 Four treatments → 03 their individual sessions.
 *
 * Each treatment box (Section 02) opens its sessions (Section 03). Sessions
 * reuse the approved session copy in sessions.ts; nothing here is new copy
 * apart from the four treatment names given in the brief.
 *
 * UNCONFIRMED mapping (treatment → sessions), taken from the session
 * categories already in the project:
 *   Scalp Care       → Signature Scalp Care
 *   Deep Scalp Care  → Advanced Scalp Care
 *   Hair Care        → no approved session or copy yet (MISSING)
 *   Scalp SPA        → Aromatic Waterfall Scalp Spa, Meridian Hydro
 *                      Restoring Scalp Spa
 * Hair Care has no dedicated photograph either; the basin wash placeholder
 * stands in until one is supplied.
 */
import { images, type ImageSlot } from "@/content/images";
import { sessions, type Session } from "@/content/sessions";

export type TreatmentId = "scalp-care" | "deep-scalp-care" | "hair-care" | "scalp-spa";

export type Treatment = {
  id: TreatmentId;
  name: string;
  /** Box photograph, also the full-screen scene in Section 03. */
  image: ImageSlot;
  /** Focal point (CSS object-position), kept from box to full screen. */
  focus: string;
  sessions: Session[];
};

const byShort = (...names: string[]) =>
  names.map((short) => sessions.find((session) => session.short === short)!);

export const TREATMENTS_HEADING = "What brings you in?";
export const BACK_TO_TREATMENTS = "Back to treatments";
/** Shown in Section 03 for a treatment with no approved sessions yet. */
export const SESSIONS_MISSING = "Sessions for this treatment will be listed here soon.";

export const treatments: Treatment[] = [
  {
    id: "scalp-care",
    name: "Scalp Care",
    image: images.sessions.signature,
    focus: "55% 38%",
    sessions: byShort("Signature"),
  },
  {
    id: "deep-scalp-care",
    name: "Deep Scalp Care",
    image: images.sessions.advanced,
    focus: "58% 40%",
    sessions: byShort("Advanced"),
  },
  {
    id: "hair-care",
    name: "Hair Care",
    image: images.basin.basin,
    focus: "50% 45%",
    sessions: [],
  },
  {
    id: "scalp-spa",
    name: "Scalp SPA",
    image: images.sessions.waterfall,
    focus: "68% 40%",
    sessions: byShort("Waterfall", "Meridian"),
  },
];

/** Section 03 opens this one for a visitor who scrolls on without choosing. */
export const DEFAULT_TREATMENT: TreatmentId = "scalp-care";

export const treatmentById = (id: TreatmentId) => treatments.find((item) => item.id === id)!;
