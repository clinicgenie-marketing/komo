/* ---------------------------------------------------------------------------
 * GET /api/booking-times?outlet=holland&date=2026-12-24&session=…&name=…&minutes=60
 * (session, name and minutes once per treatment, up to MAX_TREATMENTS, in
 * the visitor's order)
 * The booking form's times (src/sections/contact/BookingForm.tsx). With
 * MASE connected (api/_mase.ts), MASE's free times for the treatments
 * together; without it, the outlet's opening hours for their total length
 * (src/lib/bookingSlots.ts).
 * Answers 200 { ok: true, source: "mase" | "hours", times: ["10:30", …] }.
 * ------------------------------------------------------------------------- */
import { availableTimes, maseOn, projectsFor, storeId, type Wanted } from "./_mase.js";
import {
  DATE_SHAPE,
  HELP_TREATMENT,
  bookingDates,
  isBookingOutlet,
  openingHoursTimes,
  singaporeNow,
  minutesOf,
  MAX_TREATMENTS,
  totalMinutes,
} from "../src/lib/bookingSlots.js";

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
    const ids = q.getAll("session");
    const names = q.getAll("name");
    const minutes = q.getAll("minutes");
    const wanted: Wanted[] = ids.map((id, i) => ({
      id: id.slice(0, 60),
      name: (names[i] ?? "").slice(0, 120),
      minutes: Number(minutes[i]) || null,
    }));
    if (
      !isBookingOutlet(outlet) ||
      !DATE_SHAPE.test(date) ||
      !bookingDates().includes(date) ||
      wanted.length === 0 ||
      wanted.length > MAX_TREATMENTS ||
      wanted.some((w) => !w.id || !w.name)
    ) {
      return json(400, { ok: false });
    }
    // "Help me choose": nothing for MASE to look up yet, so opening hours.
    if (!maseOn() || ids.includes(HELP_TREATMENT)) {
      const length = totalMinutes(wanted.map((w) => w.minutes));
      return json(200, { ok: true, source: "hours", times: openingHoursTimes(outlet, date, length) });
    }
    try {
      const compId = await storeId(outlet);
      const projects = await projectsFor(compId, wanted);
      let times = await availableTimes(compId, projects.map((p) => p.code), date);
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
