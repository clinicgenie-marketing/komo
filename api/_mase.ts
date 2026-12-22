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
 * ------------------------------------------------------------------------- */
import type { BookingOutlet } from "../src/lib/bookingSlots";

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
  const chain = await call<{ companyList?: { id: string; compName: string; status?: number }[] }>(
    "GET",
    "/api/v1/mase/reserve/shops",
  );
  const store = chain?.companyList?.find((s) => OUTLET_WORDS[outlet].test(s.compName));
  if (!store) throw new MaseError(`no MASE store matches ${outlet}; set ${OUTLET_ENV[outlet]}`);
  return store.id;
}

const normal = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** The treatment's MASE project code at this store. */
export async function itemCode(compId: string, session: string, englishName: string): Promise<string> {
  try {
    const fixed = JSON.parse(process.env.MASE_ITEM_CODES || "{}")[session];
    if (typeof fixed === "string" && fixed) return fixed;
  } catch {
    // A malformed MASE_ITEM_CODES: look the project up instead.
  }
  const projects = await call<{ code: string; name: string; nameSecond?: string }[]>(
    "POST",
    "/api/v1/mase/reserve/projects",
    { compId, projectKeywords: [englishName] },
  );
  const wanted = normal(englishName);
  const project = projects?.find(
    (p) => normal(p.name) === wanted || normal(p.nameSecond ?? "") === wanted,
  );
  if (!project) throw new MaseError(`no MASE project named "${englishName}"; add it to MASE_ITEM_CODES`);
  return project.code;
}

/** Free start times ("14:30") at the store on the date for the treatment. */
export async function availableTimes(compId: string, code: string, date: string): Promise<string[]> {
  const slots = await call<{ time: string; status?: number; availableSlots?: number }[]>(
    "POST",
    "/api/v1/mase/reserve/available-times",
    { compId, appointmentDate: date, codeList: [code] },
  );
  return (slots ?? [])
    .filter((s) => (s.status ?? 0) === 0 && (s.availableSlots ?? 1) > 0)
    .map((s) => s.time.slice(0, 5));
}

export type Booking = {
  compId: string;
  code: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  remark: string;
};

/** Creates the appointment; its ID or number when MASE gives one. */
export async function createAppointment(b: Booking): Promise<string> {
  // A Singapore number in national form (8 digits), with its country code.
  let digits = b.phone.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("65")) digits = digits.slice(2);
  const result = await call<unknown>("POST", "/api/v1/mase/reserve", {
    compId: b.compId,
    customerFirstName: b.firstName,
    customerLastName: b.lastName || undefined,
    customerName: [b.firstName, b.lastName].filter(Boolean).join(" "),
    customerEmail: b.email,
    ...(digits ? { customerPhone: digits, phoneCountryCode: "+65", phoneCountryCodeIso: "SG" } : {}),
    items: [{ itemCode: b.code, reserveTime: `${b.date} ${b.time}`, assign: 0 }],
    reserveNum: 1,
    remark: b.remark || undefined,
    // Needed for MASE's appointment webhooks (the docs, "Create an appointment").
    subSource: "OPENAPI",
  });
  if (typeof result === "string") return result;
  const r = (result ?? {}) as Record<string, unknown>;
  return String(r.appointmentNo ?? r.appointmentId ?? r.id ?? "");
}
