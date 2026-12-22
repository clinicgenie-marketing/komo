/* ---------------------------------------------------------------------------
 * POST /api/visit-request — the Contact page's visit request form
 * (src/pages/Contact.tsx) sends here. A Vercel Function: the rest of the site
 * is static.
 *
 * It checks the request again (the browser's checks can be skipped), then
 * adds one row to the `komo_visit_requests` table in Supabase
 * (supabase/migrations/). The table has row level security on and no
 * policies: only this function, holding the server key, reads or writes it.
 *
 * Environment (set on the Vercel project by the Supabase integration):
 * SUPABASE_URL, and SUPABASE_SECRET_KEY or SUPABASE_SERVICE_ROLE_KEY.
 * Neither key is ever sent to the browser.
 *
 * Answers: 200 { ok: true } · 400 { ok: false, fields: [...] } ·
 * 405 · 413 · 500 (not configured) · 502 (the database refused the row).
 * ------------------------------------------------------------------------- */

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

/** A treatment category's id, or "help": the list follows the treatment menu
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

    const given = text(body.outlet, 40);
    const outlet = OLD_OUTLETS[given] ?? given;
    const service = text(body.service, 40);
    const firstName = text(body.firstName, LIMITS.firstName);
    const lastName = text(body.lastName, LIMITS.lastName);
    const phone = text(body.phone, LIMITS.phone);
    const email = text(body.email, LIMITS.email);
    const message = text(body.message, LIMITS.message);
    const locale = body.locale === "zh" ? "zh" : "en";

    // The same rules as the form's own (`validate`, src/pages/Contact.tsx).
    // Since the owner's five-field form (22 December 2026) only the first
    // name and email are required; a phone number, when given, must be
    // callable. The outlet and treatment come only from a link the visitor
    // followed (?outlet=, ?service=) and are kept when they are valid.
    const fields: string[] = [];
    if (!firstName) fields.push("firstName");
    if (phone && phone.replace(/\D/g, "").length < 8) fields.push("phone");
    if (!/^\S+@\S+\.\S+$/.test(email)) fields.push("email");
    if (fields.length > 0) return json(400, { ok: false, fields });

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      console.error("visit-request: SUPABASE_URL or the server key is not set");
      return json(500, { ok: false });
    }

    const stored = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${TABLE}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      // The table's outlet, outlet_name, service and phone columns are
      // required (supabase/migrations/): a request without them says so.
      body: JSON.stringify({
        outlet: outlet in OUTLETS ? outlet : "none",
        outlet_name: OUTLETS[outlet] ?? "Not chosen",
        service: SERVICE.test(service) ? service : "none",
        first_name: firstName,
        last_name: lastName || null,
        phone,
        email,
        message: message || null,
        locale,
      }),
    }).catch((error: unknown) => {
      console.error("visit-request: could not reach Supabase", error);
      return null;
    });

    if (!stored?.ok) {
      // The reason is logged for us; the visitor is told only that it failed.
      if (stored) console.error("visit-request: Supabase answered", stored.status, await stored.text());
      return json(502, { ok: false });
    }

    return json(200, { ok: true });
  },
};
