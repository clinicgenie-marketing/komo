/* ---------------------------------------------------------------------------
 * The booking form's dates and times (Contact.tsx, VisitForm) and the server
 * that books them (api/booking-times.ts, api/visit-request.ts). No imports,
 * so the server functions can use it as it is.
 *
 * While MASE (BOKA) is not connected (no MASE_TOKEN on Vercel), the times
 * offered are each outlet's opening hours in 30-minute steps; once it is,
 * the times come from MASE itself (its "available appointment time slots").
 *
 * Opening hours: the outlet pages (src/content/outletPages.ts), as on each
 * outlet's Google listing, 21 December 2026. Change them in both places.
 * ------------------------------------------------------------------------- */

export type BookingOutlet = "landmark-orchard" | "holland";

/** Opening and last closing time, minutes after midnight: weekdays, weekends. */
const HOURS: Record<BookingOutlet, { weekday: [number, number]; weekend: [number, number] }> = {
  // Monday to Friday 10.30am to 9pm; Saturday and Sunday 10am to 7pm.
  "landmark-orchard": { weekday: [630, 1260], weekend: [600, 1140] },
  // Monday to Friday 10.30am to 8.30pm; Saturday and Sunday 10am to 7pm.
  holland: { weekday: [630, 1230], weekend: [600, 1140] },
};

/** How far ahead a visit can be booked: six months from today (the owner,
    22 December 2026). MASE sets no general limit; each outlet keeps its own
    booking settings there, and a day past what an outlet allows simply comes
    back from MASE with no free times. */
export const BOOKING_MONTHS = 6;

/** Time between offered start times, in minutes. */
const STEP = 30;

/** A booking may start no sooner than this after now, in minutes. */
const LEAD = 60;

/** A treatment without a length on the menu is given this one. */
export const DEFAULT_MINUTES = 60;

/** Today's date and the time now in Singapore: "2026-12-22", minutes. */
export function singaporeNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Singapore",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** "2026-12-22" plus a number of days. */
export function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** "2026-12-22" plus a number of months, kept within the month (31 August
    plus six months is 28 February). */
export function addMonths(date: string, months: number) {
  const [year, month, day] = date.split("-").map(Number);
  const target = new Date(Date.UTC(year, month - 1 + months, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, last));
  return target.toISOString().slice(0, 10);
}

/** The bookable dates: today up to the day before the same date six months on. */
export function bookingDates(now = new Date()) {
  const today = singaporeNow(now).date;
  const end = addMonths(today, BOOKING_MONTHS);
  const dates: string[] = [];
  for (let date = today; date < end; date = addDays(date, 1)) dates.push(date);
  return dates;
}

/** 0 Sunday … 6 Saturday. */
export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** "14:30" from minutes after midnight, and back. */
export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
export const minutesOf = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Start times at an outlet on a date by its opening hours, for a treatment
 * of this length: every half hour from opening, finishing by closing, and
 * none sooner than an hour from now.
 */
export function openingHoursTimes(outlet: BookingOutlet, date: string, minutes: number | null, now = new Date()) {
  const day = weekday(date);
  const [open, close] = HOURS[outlet][day === 0 || day === 6 ? "weekend" : "weekday"];
  const length = minutes ?? DEFAULT_MINUTES;
  const current = singaporeNow(now);
  if (date < current.date) return [];
  const earliest = date === current.date ? current.minutes + LEAD : 0;
  const times: string[] = [];
  for (let start = open; start + length <= close; start += STEP) {
    if (start >= earliest) times.push(clock(start));
  }
  return times;
}

/** At most this many treatments in one visit, done back to back (the
    owner, 22 December 2026). */
export const MAX_TREATMENTS = 3;

/** "Help me choose" in place of a treatment: on its own, never sent to
    MASE (there is nothing to book yet); the outlet arranges it. */
export const HELP_TREATMENT = "help";

/** The time several treatments take together; one without minutes on the
    menu counts as DEFAULT_MINUTES. */
export const totalMinutes = (list: (number | null | undefined)[]) =>
  list.reduce<number>((sum, m) => sum + (m ?? DEFAULT_MINUTES), 0);

/** Shapes the server accepts. */
export const DATE_SHAPE = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_SHAPE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const isBookingOutlet = (value: unknown): value is BookingOutlet =>
  value === "landmark-orchard" || value === "holland";
