/* ---------------------------------------------------------------------------
 * GET /api/booking-times?outlet=holland&date=2026-12-24&session=…&name=…&minutes=60
 * The booking form's times (src/pages/Contact.tsx). With MASE connected
 * (api/_mase.ts), MASE's free times for that treatment; without it, the
 * outlet's opening hours (src/lib/bookingSlots.ts).
 * Answers 200 { ok: true, source: "mase" | "hours", times: ["10:30", …] }.
 * ------------------------------------------------------------------------- */
import { availableTimes, itemCode, maseOn, storeId } from "./_mase";
import {
  DATE_SHAPE,
  bookingDates,
  isBookingOutlet,
  openingHoursTimes,
  singaporeNow,
  minutesOf,
} from "../src/lib/bookingSlots";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
    const q = new URL(request.url).searchParams;
    const outlet = q.get("outlet");
    const date = q.get("date") ?? "";
    const session = q.get("session") ?? "";
    const name = (q.get("name") ?? "").slice(0, 120);
    const minutes = Number(q.get("minutes")) || null;
    if (!isBookingOutlet(outlet) || !DATE_SHAPE.test(date) || !bookingDates().includes(date)) {
      return json(400, { ok: false });
    }
    if (!maseOn()) {
      return json(200, { ok: true, source: "hours", times: openingHoursTimes(outlet, date, minutes) });
    }
    try {
      const compId = await storeId(outlet);
      const code = await itemCode(compId, session, name);
      let times = await availableTimes(compId, code, date);
      // Today: nothing sooner than an hour from now.
      const now = singaporeNow();
      if (date === now.date) times = times.filter((t) => minutesOf(t) >= now.minutes + 60);
      return json(200, { ok: true, source: "mase", times });
    } catch (error) {
      console.error("booking-times:", error);
      return json(502, { ok: false });
    }
  },
};
