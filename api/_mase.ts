/* ---------------------------------------------------------------------------
 * MASE (BOKA) Open API, for the booking form (api/booking-times.ts,
 * api/visit-request.ts). Docs: https://docs.mase.cloud/open/mase
 * (Appointments). A file starting with "_" is not a route of its own.
 *
 * Off until the Vercel project has MASE_TOKEN, the token Boka issues (64
 * hexadecimal characters; it never reaches the browser). Then:
 *   MASE_API_BASE   https://open.mase.cloud (default), or the sandbox,
 *                   https://open-sandbox.mase.cloud, for testing.
 *   MASE_STORE_LANDMARK_ORCHARD, MASE_STORE_HOLLAND
 *                   Each outlet's store ID ("compId"). Optional: without
 *                   them the store is found by name in the chain's list.
 *   MASE_ITEM_CODES Optional JSON, a treatment's id to its MASE project code,
 *                   e.g. {"signature-scalp-care":"P001"}. Without it the
 *                   project is found by the treatment's English name.
 *
 * Several treatments in one visit (the owner, 22 December 2026), as the docs
 * describe: available-times takes them all in `codeList` and works out the
 * time they need together; the appointment carries one item per treatment,
 * in the visitor's order, each starting when the one before ends by its
 * `occupyDuration` ("use this for consecutive scheduling", List projects).
 * ------------------------------------------------------------------------- */
// The ".js" in the api files' own imports is needed: Vercel runs each file as
// it is, and without it every request fails (found 28 December 2026).
import { clock, minutesOf, type BookingOutlet } from "../src/lib/bookingSlots.js";

const OUTLET_ENV: Record<BookingOutlet, string> = {
  "landmark-orchard": "MASE_STORE_LANDMARK_ORCHARD",
  holland: "MASE_STORE_HOLLAND",
};

/** Words in each outlet's MASE store name, to find it in the chain's list. */
const OUTLET_WORDS: Record<BookingOutlet, RegExp> = {
  "landmark-orchard": /orchard|landmark/i,
  holland: /holland/i,
};

export const maseOn = () => Boolean(process.env.MASE_TOKEN);

const base = () => (process.env.MASE_API_BASE || "https://open.mase.cloud").replace(/\/$/, "");

export class MaseError extends Error {}

/** One call; the answer's `result` (or `data`) when it succeeded. */
async function call<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${base()}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.MASE_TOKEN}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  }).catch((error: unknown) => {
    throw new MaseError(`could not reach MASE: ${String(error)}`);
  });
  const text = await response.text();
  let answer: { code?: number; success?: boolean; msg?: string; message?: string; result?: unknown; data?: unknown };
  try {
    answer = JSON.parse(text);
  } catch {
    throw new MaseError(`MASE ${path} answered ${response.status}: ${text.slice(0, 300)}`);
  }
  // The docs show both envelopes: { code: 200, success, result } and
  // { code: 0, message, data }.
  const ok = response.ok && (answer.success === true || answer.code === 0 || answer.code === 200);
  if (!ok) {
    throw new MaseError(
      `MASE ${path} answered ${response.status}: ${answer.msg ?? answer.message ?? text.slice(0, 300)}`,
    );
  }
  return (answer.result ?? answer.data) as T;
}

/** The outlet's store ID. */
export async function storeId(outlet: BookingOutlet): Promise<string> {
  const fixed = process.env[OUTLET_ENV[outlet]];
  if (fixed) return fixed;
  const chain = await call<{
    companyList?: { id: string; compName: string; status?: number; canReserve?: number }[];
  }>(
    "GET",
    "/api/v1/mase/reserve/shops",
  );
  // An inactive store (status 0) is passed over; one that takes no online
  // bookings (canReserve 0) is not booked into.
  const store = chain?.companyList?.find((s) => OUTLET_WORDS[outlet].test(s.compName) && s.status !== 0);
  if (!store) throw new MaseError(`no active MASE store matches ${outlet}; set ${OUTLET_ENV[outlet]}`);
  if (store.canReserve === 0) throw new MaseError(`MASE store "${store.compName}" does not accept online bookings`);
  return store.id;
}

const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** A treatment as the site names it: its id, its English name on the
    menu, and its minutes there (a fallback for the time it occupies). */
export type Wanted = { id: string; name: string; minutes: number | null };

/** A treatment's MASE project: its code, and how long it occupies the
    therapist (for the next treatment's start). */
export type Project = { code: string; occupy: number };

/** Each treatment's MASE project at this store, in the order given. */
export async function projectsFor(compId: string, wanted: Wanted[]): Promise<Project[]> {
  let fixed: Record<string, unknown> = {};
  try {
    fixed = JSON.parse(process.env.MASE_ITEM_CODES || "{}");
  } catch {
    // A malformed MASE_ITEM_CODES: look every project up instead.
  }
  const list = await call<{ code: string; name: string; nameSecond?: string; occupyDuration?: number; duration?: number }[]>(
    "POST",
    "/api/v1/mase/reserve/projects",
    { compId, projectKeywords: wanted.map((w) => w.name) },
  );
  return wanted.map((w) => {
    const code = typeof fixed[w.id] === "string" && fixed[w.id] ? (fixed[w.id] as string) : "";
    const name = normal(w.name);
    const project = list?.find((p) =>
      code ? p.code === code : normal(p.name) === name || normal(p.nameSecond ?? "") === name,
    );
    if (!project && !code) throw new MaseError(`no MASE project named "${w.name}"; add it to MASE_ITEM_CODES`);
    return {
      code: project?.code ?? code,
      occupy: project?.occupyDuration ?? project?.duration ?? w.minutes ?? 60,
    };
  });
}

/** Free start times ("14:30") at the store on the date for all the
    treatments together (MASE works out the time they need). */
export async function availableTimes(compId: string, codes: string[], date: string): Promise<string[]> {
  const slots = await call<{ time: string; status?: number; availableSlots?: number }[]>(
    "POST",
    "/api/v1/mase/reserve/available-times",
    { compId, appointmentDate: date, codeList: codes },
  );
  return (slots ?? [])
    .filter((s) => (s.status ?? 0) === 0 && (s.availableSlots ?? 1) > 0)
    .map((s) => s.time.slice(0, 5));
}

export type Booking = {
  compId: string;
  projects: Project[];
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  remark: string;
};

/** Calling codes of two digits; one starting 1 or 7 has one digit, every
    other has three (the international numbering plan). */
const TWO_DIGIT_CODES = new Set(
  "20 27 30 31 32 33 34 36 39 40 41 43 44 45 46 47 48 49 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 81 82 84 86 90 91 92 93 94 95 98".split(" "),
);

/** The country of a calling code, where one code is one country and our
    guests are likely to have it; MASE's `phoneCountryCodeIso` is optional. */
const CODE_ISO: Record<string, string> = {
  "65": "SG", "60": "MY", "62": "ID", "63": "PH", "66": "TH", "84": "VN", "86": "CN", "852": "HK",
  "853": "MO", "886": "TW", "81": "JP", "82": "KR", "91": "IN", "61": "AU", "64": "NZ", "44": "GB",
};

/**
 * A phone number as MASE takes it: the national number, with its calling
 * code apart. Eight digits alone is a Singapore number; "+60 12…" or
 * "0060 12…" is read by its calling code. Null when the country cannot be
 * told (the number then goes in the appointment's remark, never under a
 * wrong country).
 */
export function masePhone(phone: string) {
  const international = /^\s*(\+|00)/.test(phone);
  let digits = phone.replace(/\D/g, "");
  if (!international) {
    if (digits.length === 10 && digits.startsWith("65")) digits = digits.slice(2);
    return digits.length === 8 && /^[3689]/.test(digits)
      ? { customerPhone: digits, phoneCountryCode: "+65", phoneCountryCodeIso: "SG" }
      : null;
  }
  if (!phone.trim().startsWith("+")) digits = digits.slice(2);
  const code = /^[17]/.test(digits) ? digits.slice(0, 1) : TWO_DIGIT_CODES.has(digits.slice(0, 2)) ? digits.slice(0, 2) : digits.slice(0, 3);
  // A national number written with its trunk "0" after the code: "+60 012…".
  const national = digits.slice(code.length).replace(/^0+/, "");
  if (national.length < 6) return null;
  return {
    customerPhone: national,
    phoneCountryCode: `+${code}`,
    ...(CODE_ISO[code] ? { phoneCountryCodeIso: CODE_ISO[code] } : {}),
  };
}

/** A new appointment: MASE's number for it, and whether MASE holds it as
    confirmed (status 1) or still pending the outlet (0, or not said). */
export type Made = { ref: string; confirmed: boolean };

/** Creates the appointment. Throws when MASE refuses or rejects it. */
export async function createAppointment(b: Booking): Promise<Made> {
  const phone = b.phone ? masePhone(b.phone) : null;
  // A number whose country is unclear still reaches the outlet, in the remark.
  const remark = [b.remark, b.phone && !phone ? `Phone: ${b.phone}` : ""].filter(Boolean).join("\n");
  const result = await call<unknown>("POST", "/api/v1/mase/reserve", {
    compId: b.compId,
    customerFirstName: b.firstName,
    customerLastName: b.lastName || undefined,
    customerName: [b.firstName, b.lastName].filter(Boolean).join(" "),
    customerEmail: b.email,
    ...(phone ?? {}),
    // One item per treatment, back to back from the chosen time.
    items: b.projects.map((project, i) => {
      const start = b.projects.slice(0, i).reduce((m, p) => m + p.occupy, minutesOf(b.time));
      return { itemCode: project.code, reserveTime: `${b.date} ${clock(start)}`, assign: 0 };
    }),
    reserveNum: 1,
    remark: remark || undefined,
    // Needed for MASE's appointment webhooks (the docs, "Create an appointment").
    subSource: "OPENAPI",
  });
  if (typeof result === "string") return { ref: result, confirmed: false };
  const r = (result ?? {}) as Record<string, unknown>;
  // The docs, "Create an appointment": status 0 pending, 1 confirmed,
  // 2 rejected or cancelled.
  if (r.status === 2) throw new MaseError(`MASE rejected the appointment: ${String(r.statusDesc ?? "")}`);
  return { ref: String(r.appointmentNo ?? r.appointmentId ?? r.id ?? ""), confirmed: r.status === 1 };
}
