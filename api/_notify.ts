/* ---------------------------------------------------------------------------
 * The email that tells an outlet a visit request has come in
 * (api/visit-request.ts), the owner, 28 December 2026. Sent through Resend
 * (https://resend.com/docs/api-reference/emails/send-email). A file starting
 * with "_" is not a route of its own.
 *
 * Off until the Vercel project has all of:
 *   RESEND_API_KEY   the key Resend issues; it never reaches the browser.
 *   NOTIFY_FROM      the sender, on a domain verified in Resend, e.g.
 *                    KOMO website <website@komowellness.com>
 *   and at least one address to send to (several: a comma between):
 *   NOTIFY_LANDMARK_ORCHARD, NOTIFY_HOLLAND   each outlet's own requests
 *   NOTIFY_ALL                                a copy of every request
 *
 * Replying to the email writes to the guest. Away from the live site
 * (previews) the subject starts with "[TEST]".
 * ------------------------------------------------------------------------- */

const OUTLET_ENV: Record<string, string> = {
  "landmark-orchard": "NOTIFY_LANDMARK_ORCHARD",
  holland: "NOTIFY_HOLLAND",
};

/** Resend is given this long; the guest is waiting for the page to answer. */
const TIMEOUT = 6000;

export type Notice = {
  outlet: string;
  outletName: string;
  /** The treatments' English names, in order; empty from an old open page. */
  treatments: string[];
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
  locale: "en" | "zh";
  /** What the outlet has to do, one line. */
  todo: string;
};

const addresses = (name: string) =>
  (process.env[name] ?? "").split(",").map((a) => a.trim()).filter(Boolean);

/** The chosen outlet and the copy; every outlet when none was chosen. */
function recipients(outlet: string) {
  const own = OUTLET_ENV[outlet] ? [OUTLET_ENV[outlet]] : Object.values(OUTLET_ENV);
  return [...new Set([...own, "NOTIFY_ALL"].flatMap(addresses))];
}

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-SG", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));

/** Sends it; whether Resend took it. Never throws: a request is not lost
    because its email failed (the reason is logged, without the guest's
    details). */
export async function notifyOutlet(n: Notice): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM;
  const to = recipients(n.outlet);
  if (!key || !from || to.length === 0) {
    console.warn("notify: no email sent (RESEND_API_KEY, NOTIFY_FROM or the outlet's address is not set)");
    return false;
  }
  const when = n.date && n.time ? `${longDate(n.date)}, ${n.time}` : "";
  const test = process.env.VERCEL_ENV === "production" ? "" : "[TEST] ";
  const rows: [string, string][] = [
    ["Outlet", n.outletName],
    ["Treatment", n.treatments.join(" + ")],
    ["Date and time", when],
    ["Name", oneLine(`${n.firstName} ${n.lastName}`)],
    ["Phone", oneLine(n.phone)],
    ["Email", n.email],
    ["Language", n.locale === "zh" ? "Chinese" : "English"],
  ];
  try {
    const response = await fetch(`${process.env.RESEND_API_BASE || "https://api.resend.com"}/emails`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: n.email,
        subject: `${test}New visit request: ${[n.outletName, when].filter(Boolean).join(", ")}`,
        text: [
          n.todo,
          rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n"),
          n.message ? `Message:\n${n.message}` : "",
          "Sent from the KOMO website. Reply to this email to write to the guest.",
        ]
          .filter(Boolean)
          .join("\n\n"),
      }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!response.ok) console.error("notify: Resend answered", response.status, (await response.text()).slice(0, 300));
    return response.ok;
  } catch (error) {
    console.error("notify: could not reach Resend", error);
    return false;
  }
}
