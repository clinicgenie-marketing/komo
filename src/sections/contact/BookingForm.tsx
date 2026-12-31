/* ---------------------------------------------------------------------------
 * The booking form on /contact/, the only one since 28 December 2026 (the
 * owner): what MASE (BOKA) needs to book a visit: the outlet, the
 * treatments from dropdowns grouped by category (one, or up to
 * MAX_TREATMENTS done back to back in the order chosen, in one MASE
 * appointment: api/_mase.ts), the date on a month
 * calendar and the time as buttons (the owner, 22 December 2026), after the
 * visitor's five details (./formParts.tsx).
 *
 * "Help me choose" stands in for a treatment (the site's "Help me choose"
 * buttons, and the FAQ's promise that a request can come before a choice):
 * on its own, by the outlet's opening hours, and never booked in MASE.
 *
 * It sends to /api/visit-request with the booking fields, which books in
 * MASE once MASE_TOKEN is set on Vercel (api/_mase.ts) and until then
 * stores the request; the free times come from /api/booking-times (the
 * outlet's opening hours until MASE is connected). The local dev server
 * has no /api: the opening hours are worked out here and nothing is sent.
 *
 * Arrival: ?outlet= chooses the outlet, a treatment's name at the start of
 * ?message= chooses the treatment, ?service=help "Help me choose", and the
 * message is prefilled; all stay editable.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contactPage as page, outletOptions, OLD_OUTLET_VALUES } from "@/content/contactPage";
import { isZh } from "@/content/i18n";
import { OFFICIAL_NAMES, menuSessions, treatments } from "@/content/treatments";
import {
  HELP_TREATMENT,
  MAX_TREATMENTS,
  bookingDates,
  isBookingOutlet,
  minutesOf,
  openingHoursTimes,
  totalMinutes,
} from "@/lib/bookingSlots";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DETAILS,
  DetailFields,
  Honeypot,
  SendAndFoot,
  SentView,
  detailErrors,
  emptyDetails,
  type Details,
} from "./formParts";

type Choice = "outlet" | "date" | "time";
/** `sessions`: the treatments' ids in the visitor's order; "" for a line
    added but not chosen yet. */
type Values = Details & Record<Choice, string> & { sessions: string[] };
type Field = Exclude<keyof Values, "sessions"> | "session";
type Errors = Partial<Record<Field, string>>;

/** Every field in page order, for moving focus to the first error. */
const ORDER: Field[] = [...DETAILS.map((d) => d.field), "outlet", "session", "date", "time"];

function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  const given = params.get("outlet")?.toLowerCase() ?? "";
  const outlet = OLD_OUTLET_VALUES[given] ?? given;
  const details = emptyDetails();
  const named = menuSessions.find((s) => details.message.startsWith(OFFICIAL_NAMES[s.id]));
  return {
    outlet: isBookingOutlet(outlet) ? outlet : "",
    sessions: [named?.id ?? (params.get("service") === HELP_TREATMENT ? HELP_TREATMENT : "")],
    date: "",
    time: "",
    ...details,
  };
}

function validate(values: Values): Errors {
  const copy = page.form.booking;
  const errors: Errors = {};
  if (!values.outlet) errors.outlet = copy.outlet.error;
  if (values.sessions.some((s) => !s)) errors.session = copy.session.error;
  if (!values.date) errors.date = copy.date.error;
  if (!values.time) errors.time = copy.time.error;
  return { ...errors, ...detailErrors(values) };
}

const LOCALE = isZh ? "zh-CN" : "en-SG";

const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const format = (date: string, o: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC", ...o }).format(utc(date));

/** The calendar's columns, Monday first: "Mon" … "Sun" (一 … 日). */
const WEEKDAYS = Array.from({ length: 7 }, (_, i) =>
  format(`2024-01-0${i + 1}`, { weekday: isZh ? "narrow" : "short" }),
);

/** Monday 0 … Sunday 6. */
const column = (date: string) => (utc(date).getUTCDay() + 6) % 7;

/** The months the bookable dates fall in, as "2026-12". */
const monthsOf = (dates: string[]) => [...new Set(dates.map((date) => date.slice(0, 7)))];

/** Every day of a month, "2026-12-01" … "2026-12-31". */
function daysOf(month: string) {
  const [year, m] = month.split("-").map(Number);
  const count = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
}

/** "Wed 24 Dec 2026" for the confirmation. */
const longDate = (date: string) =>
  new Intl.DateTimeFormat(LOCALE, {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));

/** "10.30am" (the site's style), "10:30" in Chinese. */
function timeLabel(time: string) {
  if (isZh) return time;
  const m = minutesOf(time);
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${((h + 11) % 12) + 1}${min ? `.${String(min).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`;
}

/** A chosen line: a treatment on the menu, or "Help me choose". `official`:
    its English name, as the server and the outlet read it. */
type Chosen = { id: string; name: string; official: string; minutes: number | null };
function lookUp(id: string): Chosen[] {
  if (id === HELP_TREATMENT) {
    return [{ id, name: page.form.booking.session.help, official: "Help me choose", minutes: null }];
  }
  return menuSessions
    .filter((s) => s.id === id)
    .map((s) => ({ id: s.id, name: s.name, official: OFFICIAL_NAMES[s.id], minutes: s.minutes ?? null }));
}

/** `hours`: the times are the outlet's opening hours, not MASE's free
    times, so the form says the outlet will confirm. */
type Times = { state: "waiting" | "loading" | "ready" | "failed"; list: string[]; hours?: boolean };

export function BookingForm() {
  const id = useId();
  const copy = page.form;
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<false | { booked: boolean }>(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState<false | "send" | "booking">(false);
  const [times, setTimes] = useState<Times>({ state: "waiting", list: [] });
  // Raised to load the times again (after MASE refused a time).
  const [reload, setReload] = useState(0);
  // A field no visitor sees: automated senders fill it (api/visit-request.ts).
  const [company, setCompany] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const dates = useMemo(() => bookingDates(), []);
  const months = useMemo(() => monthsOf(dates), [dates]);
  // The month on show in the calendar (0: this month).
  const [monthIndex, setMonthIndex] = useState(0);
  const bookable = useMemo(() => new Set(dates), [dates]);
  // The chosen treatments, in order (lines not chosen yet left out).
  const chosen = values.sessions.flatMap(lookUp);
  const undecided = values.sessions.includes(HELP_TREATMENT);
  const key = chosen.map((s) => s.id).join("+");
  const total = chosen.every((s) => s.minutes) ? totalMinutes(chosen.map((s) => s.minutes)) : null;

  const set = (field: Field, value: string) => {
    if (field !== "session") setValues((current) => ({ ...current, [field]: value }));
    // An error clears as soon as its field is corrected.
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  // The free times for the chosen outlet, treatment and date: MASE's once it
  // is connected, else the outlet's opening hours (api/booking-times.ts).
  useEffect(() => {
    const { outlet, date } = values;
    if (!isBookingOutlet(outlet) || chosen.length === 0 || !date) {
      setTimes({ state: "waiting", list: [] });
      return;
    }
    const keep = (list: string[], hours: boolean) => {
      setTimes({ state: "ready", list, hours });
      setValues((current) => (list.includes(current.time) ? current : { ...current, time: "" }));
    };
    if (import.meta.env.DEV) {
      keep(openingHoursTimes(outlet, date, totalMinutes(chosen.map((s) => s.minutes))), true);
      return;
    }
    const controller = new AbortController();
    setTimes({ state: "loading", list: [] });
    const query = new URLSearchParams({ outlet, date });
    for (const s of chosen) {
      query.append("session", s.id);
      query.append("name", s.official);
      query.append("minutes", String(s.minutes ?? ""));
    }
    fetch(`/api/booking-times?${query}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<{ ok?: boolean; times?: string[]; source?: string }>)
      .then((answer) => {
        if (!answer.ok || !Array.isArray(answer.times)) throw new Error("booking times");
        keep(answer.times, answer.source !== "mase");
      })
      .catch(() => {
        if (!controller.signal.aborted) setTimes({ state: "failed", list: [] });
      });
    return () => controller.abort();
    // `key` stands for `chosen`, which is a new list on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.outlet, values.date, key, reload]);

  /** The treatments: choose one on a line, add a line, take one away. An
      error clears once every line is chosen. */
  const setSessions = (sessions: string[]) => {
    setValues((current) => ({ ...current, sessions }));
    if (sessions.every(Boolean)) {
      setErrors((e) => {
        if (!e.session) return e;
        const next = { ...e };
        delete next.session;
        return next;
      });
    }
  };
  const setSession = (index: number, value: string) =>
    // "Help me choose" stands alone: the other lines go.
    setSessions(
      value === HELP_TREATMENT ? [value] : values.sessions.map((s, i) => (i === index ? value : s)),
    );
  const addSession = () => {
    if (values.sessions.length < MAX_TREATMENTS) setSessions([...values.sessions, ""]);
  };
  const removeSession = (index: number) => setSessions(values.sessions.filter((_, i) => i !== index));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    setFailed(false);
    const first = ORDER.find((field) => found[field]);
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(
          `[data-field="${first}"] :is(input:checked, input, textarea, button)`,
        )
        ?.focus();
      return;
    }
    if (import.meta.env.DEV) {
      setSent({ booked: false });
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/visit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          sessions: chosen.map((s) => ({ id: s.id, name: s.official, minutes: s.minutes })),
          company,
          locale: isZh ? "zh" : "en",
        }),
      });
      const answer: { ok?: boolean; booked?: boolean; reason?: string; fields?: string[] } =
        await response.json();
      if (answer.fields?.includes("phone")) {
        // A number MASE cannot take (its country is unclear, say).
        setErrors((e) => ({ ...e, phone: page.form.fields.phone.invalid }));
        formRef.current?.querySelector<HTMLElement>('[data-field="phone"] input')?.focus();
        return;
      }
      if (answer.reason === "booking") {
        // The time was taken meanwhile: choose again from fresh times.
        setFailed("booking");
        setValues((current) => ({ ...current, time: "" }));
        setReload((n) => n + 1);
        return;
      }
      if (!response.ok || !answer.ok) throw new Error(`visit request: ${response.status}`);
      setSent({ booked: Boolean(answer.booked) });
    } catch {
      setFailed("send");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    const outletName = outletOptions.find((o) => o.value === values.outlet)?.label ?? "";
    return (
      <SentView
        heading={sent.booked ? copy.sent.bookedHeading : copy.sent.heading}
        body={sent.booked ? copy.sent.bookedBody : copy.sent.body}
        rows={[
          [copy.booking.outlet.label, outletName],
          [copy.booking.session.label, chosen.map((s) => s.name).join(", ")],
          [copy.booking.date.label, values.date ? longDate(values.date) : ""],
          [copy.booking.time.label, values.time ? timeLabel(values.time) : ""],
          ...DETAILS.map(({ field }): [string, string] => [copy.fields[field].label, values[field]]),
        ]}
        onAgain={() => {
          setValues(initialValues());
          setSent(false);
        }}
      />
    );
  }

  /** A group of tiles or buttons (radio buttons underneath), with its
      legend and its error. */
  const group = (field: Choice, legend: string, body: ReactNode) => (
    <fieldset
      className="ct-field ct-choice"
      data-field={field}
      aria-invalid={errors[field] ? true : undefined}
      aria-describedby={errors[field] ? `${id}-${field}-error` : undefined}
    >
      <legend>
        {legend}
        <span className="fvp-required" aria-hidden="true">
          {copy.requiredMark}
        </span>
      </legend>
      {body}
      {errors[field] ? (
        <p className="ct-error" id={`${id}-${field}-error`}>
          {errors[field]}
        </p>
      ) : null}
    </fieldset>
  );

  const option = (field: Choice, value: string, className: string, content: ReactNode) => (
    <label className={className} key={value}>
      <input
        type="radio"
        name={`${id}-${field}`}
        value={value}
        checked={values[field] === value}
        onChange={() => set(field, value)}
      />
      {content}
    </label>
  );

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form className="fvp-form ct-form ct-form--boxes" ref={formRef} onSubmit={submit} noValidate>
      <p className="fvp-required-note">{copy.requiredNote}</p>

      {/* The visitor's details first, then the visit (the owner, 22
          December 2026). */}
      <DetailFields id={id} values={values} errors={errors} onChange={set} />

      {/* The outlet: a dropdown of the open outlets (outletOptions), so a
          new outlet is one more line in that list (the owner, 22 December
          2026: more are coming). For booking it also needs its opening
          hours (src/lib/bookingSlots.ts) and its MASE store (api/_mase.ts,
          api/visit-request.ts). */}
      <div className="fvp-field" data-field="outlet">
        <label id={`${id}-outlet-label`} htmlFor={`${id}-outlet`}>
          <span>
            {copy.booking.outlet.label}
            <span className="fvp-required" aria-hidden="true">
              {copy.requiredMark}
            </span>
          </span>
        </label>
        <Select value={values.outlet} onValueChange={(value) => set("outlet", value)}>
          <SelectTrigger
            id={`${id}-outlet`}
            aria-labelledby={`${id}-outlet-label`}
            aria-required="true"
            aria-invalid={errors.outlet ? true : undefined}
            aria-describedby={errors.outlet ? `${id}-outlet-error` : undefined}
            className="arrange-control arrange-trigger"
          >
            <SelectValue placeholder={copy.booking.outlet.placeholder} />
          </SelectTrigger>
          <SelectContent position="popper" sideOffset={6} className="arrange-menu ct-session-menu">
            {outletOptions
              .filter((o) => !o.disabled)
              .map((o) => (
                <SelectItem key={o.value} value={o.value} className="arrange-option">
                  <span className="ct-option-name">{o.label}</span>
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.outlet ? (
          <p className="fvp-under">
            <span className="fvp-error" id={`${id}-outlet-error`}>
              {errors.outlet}
            </span>
          </p>
        ) : null}
      </div>

      {/* The treatments: a dropdown per treatment, the menu's categories as
          its groups; "Add another treatment" adds a line (up to
          MAX_TREATMENTS), each after the first can be taken away. They are
          done one after another, in this order, in one appointment. */}
      <div className="fvp-field" data-field="session">
        <label id={`${id}-session-label`} htmlFor={`${id}-session-0`}>
          <span>
            {copy.booking.session.label}
            <span className="fvp-required" aria-hidden="true">
              {copy.requiredMark}
            </span>
          </span>
        </label>
        <div className="ct-session-lines">
          {values.sessions.map((value, index) => (
            <div className="ct-session-line" key={index}>
              {values.sessions.length > 1 ? (
                <span className="ct-session-number" aria-hidden="true">
                  {index + 1}
                </span>
              ) : null}
              <Select value={value} onValueChange={(next) => setSession(index, next)}>
                <SelectTrigger
                  id={`${id}-session-${index}`}
                  aria-labelledby={index === 0 ? `${id}-session-label` : undefined}
                  aria-label={index === 0 ? undefined : `${copy.booking.session.label} ${index + 1}`}
                  aria-required="true"
                  aria-invalid={errors.session && !value ? true : undefined}
                  aria-describedby={errors.session && !value ? `${id}-session-error` : undefined}
                  className="arrange-control arrange-trigger"
                >
                  <SelectValue placeholder={copy.booking.session.placeholder} />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={6} className="arrange-menu ct-session-menu">
                  <SelectItem value={HELP_TREATMENT} className="arrange-option">
                    <span className="ct-option-name">{copy.booking.session.help}</span>
                  </SelectItem>
                  {treatments.map((treatment) => (
                    <SelectGroup key={treatment.id}>
                      <SelectLabel className="ct-session-category">{treatment.name}</SelectLabel>
                      {treatment.sessions.map((s) => (
                        <SelectItem
                          key={s.id}
                          value={s.id}
                          // One treatment once: chosen on another line, not here.
                          disabled={s.id !== value && values.sessions.includes(s.id)}
                          className="arrange-option"
                        >
                          <span className="ct-option-name">{s.name}</span>
                          {s.minutes ? (
                            <span className="ct-option-meta">
                              {s.minutes} {copy.booking.minutes}
                            </span>
                          ) : null}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
              {index > 0 ? (
                <button
                  type="button"
                  className="ct-session-remove"
                  aria-label={`${copy.booking.session.remove} ${index + 1}`}
                  onClick={() => removeSession(index)}
                >
                  <span aria-hidden="true">×</span>
                </button>
              ) : null}
            </div>
          ))}
        </div>
        {errors.session ? (
          <p className="fvp-under">
            <span className="fvp-error" id={`${id}-session-error`}>
              {errors.session}
            </span>
          </p>
        ) : null}
        {chosen.length > 1 ? (
          <p className="ct-session-note" aria-live="polite">
            {copy.booking.session.order}
            {total ? `${isZh ? "" : " "}${copy.booking.session.total.replace("{n}", String(total))}` : ""}
          </p>
        ) : null}
        {values.sessions.length < MAX_TREATMENTS && values.sessions.every(Boolean) && !undecided ? (
          <button type="button" className="ct-session-add" onClick={addSession}>
            <span aria-hidden="true">+</span> {copy.booking.session.add}
          </button>
        ) : null}
      </div>

      {/* The date: a month at a time, Monday first, with arrows to the
          next months, up to six months ahead (the owner, 22 December 2026).
          Days already past, or beyond the six months, are shown faded and
          cannot be chosen. */}
      {group(
        "date",
        copy.booking.date.label,
        <div className="ct-calendar">
          <div className="ct-calendar-head">
            <button
              type="button"
              className="ct-calendar-step"
              aria-label={copy.booking.date.previous}
              disabled={monthIndex === 0}
              onClick={() => setMonthIndex((i) => Math.max(0, i - 1))}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <p className="ct-calendar-month" aria-live="polite">
              {format(`${months[monthIndex]}-01`, { month: "long", year: "numeric" })}
            </p>
            <button
              type="button"
              className="ct-calendar-step"
              aria-label={copy.booking.date.next}
              disabled={monthIndex === months.length - 1}
              onClick={() => setMonthIndex((i) => Math.min(months.length - 1, i + 1))}
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
          <div className="ct-calendar-grid">
            {WEEKDAYS.map((day) => (
              <span className="ct-calendar-weekday" aria-hidden="true" key={day}>
                {day}
              </span>
            ))}
            {Array.from({ length: column(`${months[monthIndex]}-01`) }, (_, i) => (
              <span aria-hidden="true" key={`blank-${i}`} />
            ))}
            {daysOf(months[monthIndex]).map((date) =>
              bookable.has(date) ? (
                option(
                  "date",
                  date,
                  `ct-day${date === dates[0] ? " ct-day--today" : ""}`,
                  <>
                    <span className="ct-day-number" aria-hidden="true">
                      {utc(date).getUTCDate()}
                    </span>
                    <span className="ct-day-note" aria-hidden="true">
                      {date === dates[0] ? copy.booking.date.today : ""}
                    </span>
                    <span className="visually-hidden">{longDate(date)}</span>
                  </>,
                )
              ) : (
                <span className="ct-day ct-day--off" aria-hidden="true" key={date}>
                  <span className="ct-day-number">{utc(date).getUTCDate()}</span>
                  <span className="ct-day-note" />
                </span>
              ),
            )}
          </div>
        </div>,
      )}

      {group(
        "time",
        copy.booking.time.label,
        times.state === "ready" && times.list.length > 0 ? (
          <>
            <div className="ct-times">
              {times.list.map((time) => option("time", time, "ct-chip", <span>{timeLabel(time)}</span>))}
            </div>
            {times.hours ? <p className="ct-times-note ct-times-hours">{copy.booking.time.hours}</p> : null}
          </>
        ) : (
          <p className="ct-times-note" aria-live="polite">
            {times.state === "loading"
              ? copy.booking.time.loading
              : times.state === "failed"
                ? copy.booking.time.failed
                : times.state === "ready"
                  ? copy.booking.time.none
                  : copy.booking.time.waiting}
          </p>
        ),
      )}

      <Honeypot id={id} value={company} onChange={setCompany} />
      <SendAndFoot
        sending={sending}
        summary={
          hasErrors
            ? copy.errorSummary
            : failed === "booking"
              ? copy.bookingFailed
              : failed
                ? copy.failed
                : ""
        }
      />
    </form>
  );
}
