/* ---------------------------------------------------------------------------
 * POST /api/visit-request — the Contact page's visit request form
 * (src/pages/Contact.tsx) sends here. A Vercel Function: the rest of the site
 * is static.
 *
 * The booking form (src/sections/contact/BookingForm.tsx) sends the
 * visitor's five details with an outlet, treatments, date and time: a
 * DETAILED request. A SIMPLE one, the five details alone, is the form taken
 * off the site on 28 December 2026: still accepted, so a page left open in a
 * visitor's browser from before does not lose their request.
 *
 * It checks the request again (the browser's checks can be skipped), books
 * a detailed one in MASE (BOKA) when that is connected (api/_mase.ts), then
 * adds one row to the `komo_visit_requests` table in Supabase
 * (supabase/migrations/). The table has row level security on and no
 * policies: only this function, holding the server key, reads or writes it.
 * Then it emails the outlet (api/_notify.ts), once that is set up.
 *
 * Environment (set on the Vercel project by the Supabase integration):
 * SUPABASE_URL, and SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY.
 * Neither key is ever sent to the browser.
 *
 * Answers: 200 { ok: true } · 400 { ok: false, fields: [...] } ·
 * 405 · 413 · 502 (MASE refused the time, or the request could be neither
 * saved nor emailed).
 * ------------------------------------------------------------------------- */

import { availableTimes, createAppointment, maseOn, masePhone, projectsFor, storeId, type Wanted } from "./_mase.js";
import { notifyOutlet } from "./_notify.js";
import {
  DATE_SHAPE,
  HELP_TREATMENT,
  MAX_TREATMENTS,
  TIME_SHAPE,
  bookingDates,
  isBookingOutlet,
} from "../src/lib/bookingSlots.js";

const TABLE = "komo_visit_requests";

/** The form's outlets (src/content/contactPage.ts), by the value a link
    carries, with the name the outlet's team reads in the table. */
const OUTLETS: Record<string, string> = {
  "landmark-orchard": "LANDMARK Orchard",
  holland: "One Holland Village",
};

/** Orchard's old value (the outlet's former name), from a page still open
    in a visitor's browser: stored as the new one. Great World is not open,
    so it is no longer accepted. */
const OLD_OUTLETS: Record<string, string> = { wheelock: "landmark-orchard" };

/** A treatment's id: the list follows the treatment menu
    (src/content/treatments.ts), so the shape is checked, not the list. */
const SERVICE = /^[a-z0-9-]{1,40}$/;

const LIMITS = { firstName: 80, lastName: 80, phone: 40, email: 160, message: 2000 } as const;
const MAX_BODY = 10_000;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const text = (value: unknown, limit: number) =>
  typeof value === "string" ? value.trim().slice(0, limit) : "";

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }

    // Only the site's own pages send this form.
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== new URL(request.url).host) {
      return json(403, { ok: false });
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json(413, { ok: false });

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
      body = parsed as Record<string, unknown>;
    } catch {
      return json(400, { ok: false, fields: [] });
    }

    // A field no visitor sees or fills: a filled one is an automated sender.
    // Answered as a success, and nothing is stored.
    if (text(body.company, 200)) return json(200, { ok: true });

    // A detailed request (the booking form) names its treatments: one to
    // MAX_TREATMENTS, in the visitor's order, done back to back.
    const sessions: Wanted[] = (Array.isArray(body.sessions) ? body.sessions : [])
      .slice(0, MAX_TREATMENTS + 1)
      .map((s: unknown) => {
        const o = (s && typeof s === "object" ? s : {}) as Record<string, unknown>;
        return {
          id: text(o.id, 60),
          // The English name, as on the menu, to find it in MASE.
          name: text(o.name, 120),
          minutes: Number(o.minutes) || null,
        };
      });
    const detailed = sessions.length > 0;
    const given = text(body.outlet, 40);
    const outlet = OLD_OUTLETS[given] ?? given;
    const date = text(body.date, 10);
    const time = text(body.time, 5);
    const firstName = text(body.firstName, LIMITS.firstName);
    const lastName = text(body.lastName, LIMITS.lastName);
    const phone = text(body.phone, LIMITS.phone);
    const email = text(body.email, LIMITS.email);
    const message = text(body.message, LIMITS.message);
    const locale = body.locale === "zh" ? "zh" : "en";

    // A simple request: a treatment category or "help" from a link the
    // visitor followed (?service=), kept when it is valid.
    const service = text(body.service, 40);

    // The same rules as the forms' own (src/sections/contact/): the first
    // name and email; a phone number, when given, must be callable; and for
    // a detailed request what MASE needs to book (outlet, treatment, date
    // and time).
    const fields: string[] = [];
    if (detailed) {
      if (!isBookingOutlet(outlet)) fields.push("outlet");
      if (
        sessions.length > MAX_TREATMENTS ||
        sessions.some((s) => !SERVICE.test(s.id) || !s.name) ||
        new Set(sessions.map((s) => s.id)).size !== sessions.length
      ) {
        fields.push("session");
      }
      if (!DATE_SHAPE.test(date) || !bookingDates().includes(date)) fields.push("date");
      if (!TIME_SHAPE.test(time)) fields.push("time");
    }
    if (!firstName) fields.push("firstName");
    // A booking needs a phone number (MASE books no visit without a mobile:
    // "The contact mobile cannot be empty", its sandbox, 29 December 2026),
    // and with MASE connected one whose country MASE can be told.
    const mustBook = detailed && !sessions.some((s) => s.id === HELP_TREATMENT);
    if (
      detailed
        ? phone.replace(/\D/g, "").length < 8 || (mustBook && maseOn() && !masePhone(phone))
        : phone && phone.replace(/\D/g, "").length < 8
    ) {
      fields.push("phone");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) fields.push("email");
    if (fields.length > 0) return json(400, { ok: false, fields });

    // MASE connected: a detailed request's appointment is made there first.
    // If MASE refuses (the time was just taken, say), the visitor is told
    // and nothing is stored, so trying again makes no duplicate.
    // "Help me choose" has no treatment to book yet: stored for the outlet.
    let appointment = "";
    // MASE's own word on it: confirmed, or pending the outlet (the visitor
    // is then told it is a request, not yet an appointment).
    let confirmed = false;
    const undecided = sessions.some((s) => s.id === HELP_TREATMENT);
    if (detailed && !undecided && isBookingOutlet(outlet) && maseOn()) {
      try {
        const compId = await storeId(outlet);
        const projects = await projectsFor(compId, sessions);
        // The time is checked again just before booking: the page may have
        // been open a while, and the request can be sent without the page.
        const free = await availableTimes(compId, projects.map((p) => p.code), date);
        if (!free.includes(time)) return json(502, { ok: false, reason: "booking" });
        const made = await createAppointment({ compId, projects, date, time, firstName, lastName, email, phone, remark: message });
        appointment = made.ref || "booked";
        confirmed = made.confirmed;
      } catch (error) {
        console.error("visit-request: MASE", error);
        return json(502, { ok: false, reason: "booking" });
      }
    }

    // Our own record, in Supabase. Its columns predate the booking fields:
    // the treatment goes in `service`, the time (and MASE's reference) at the
    // head of `message`.
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) console.error("visit-request: SUPABASE_URL or the server key is not set");

    const head = detailed
      ? [
          `Requested: ${sessions.map((s) => s.name).join(" + ")}, ${date} ${time}`,
          appointment
            ? `MASE appointment: ${appointment}${confirmed ? "" : " (pending: not yet confirmed in MASE)"}`
            : undecided
              ? "Not in MASE: the guest would like help choosing a treatment"
              : "Not in MASE (not connected): to be booked by the outlet",
        ].join("\n")
      : "";

    const save = async () => {
      if (!url || !key) return false;
      const stored = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${TABLE}`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          // The table's outlet, outlet_name and service columns are required
          // (supabase/migrations/): a simple request without them says so.
          outlet: outlet in OUTLETS ? outlet : "none",
          outlet_name: OUTLETS[outlet] ?? "Not chosen",
          service: detailed ? sessions.map((s) => s.id).join("+") : SERVICE.test(service) ? service : "none",
          first_name: firstName,
          last_name: lastName || null,
          phone,
          email,
          message: [head, message].filter(Boolean).join("\n\n") || null,
          locale,
        }),
      }).catch((error: unknown) => {
        console.error("visit-request: could not reach Supabase", error);
        return null;
      });

      // The reason is logged for us; the visitor is told only that it failed.
      if (stored && !stored.ok) console.error("visit-request: Supabase answered", stored.status, await stored.text());
      return Boolean(stored?.ok);
    };

    const notice = notifyOutlet({
      outlet,
      outletName: OUTLETS[outlet] ?? "No outlet chosen",
      treatments: sessions.map((s) => s.name),
      date: detailed ? date : "",
      time: detailed ? time : "",
      firstName,
      lastName,
      phone,
      email,
      message,
      locale,
      todo: confirmed
        ? `Booked in MASE (${appointment}). Nothing to do.`
        : appointment
          ? `In MASE as pending (${appointment}). Please confirm it with the guest.`
          : undecided
            ? "Not in MASE. The guest would like help choosing a treatment: please contact them."
            : "Not in MASE. Please contact the guest to confirm, and add the appointment.",
    });
    const [saved, emailed] = await Promise.all([save(), notice]);

    // Received when any one of the three has it: MASE, our record, or the
    // outlet's inbox. Otherwise the visitor is told it failed.
    if (!appointment && !saved && !emailed) return json(502, { ok: false });

    return json(200, { ok: true, booked: confirmed });
  },
};
