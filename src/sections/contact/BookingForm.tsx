/* ---------------------------------------------------------------------------
 * The DETAILED form on /contact/ (the owner calls it "complicated"): what
 * MASE (BOKA) needs to book a visit, outlet, treatment, date and time, as
 * tiles and buttons (never dropdowns), then the visitor's five details as
 * in the simple form (./formParts.tsx). Brought back on 22 December 2026
 * from 51e5d55 so the owner can compare the two; the two dots above the
 * form choose (src/pages/Contact.tsx).
 *
 * It sends to /api/visit-request with the booking fields, which books in
 * MASE once MASE_TOKEN is set on Vercel (api/_mase.ts) and until then
 * stores the request; the free times come from /api/booking-times (the
 * outlet's opening hours until MASE is connected). The local dev server
 * has no /api: the opening hours are worked out here and nothing is sent.
 *
 * Arrival: ?outlet= chooses the outlet, a treatment's name at the start of
 * ?message= chooses the treatment, and the message is prefilled; all stay
 * editable.
 * ------------------------------------------------------------------------- */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contactPage as page, outletOptions, OLD_OUTLET_VALUES } from "@/content/contactPage";
import { isZh } from "@/content/i18n";
import { OFFICIAL_NAMES, menuSessions, treatments } from "@/content/treatments";
import { bookingDates, isBookingOutlet, minutesOf, openingHoursTimes } from "@/lib/bookingSlots";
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

type Choice = "outlet" | "session" | "date" | "time";
type Values = Details & Record<Choice, string>;
type Errors = Partial<Record<keyof Values, string>>;

/** Every field in page order, for moving focus to the first error. */
const ORDER: (keyof Values)[] = ["outlet", "session", "date", "time", ...DETAILS.map((d) => d.field)];

function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  const given = params.get("outlet")?.toLowerCase() ?? "";
  const outlet = OLD_OUTLET_VALUES[given] ?? given;
  const details = emptyDetails();
  const named = menuSessions.find((s) => details.message.startsWith(OFFICIAL_NAMES[s.id]));
  return {
    outlet: isBookingOutlet(outlet) ? outlet : "",
    session: named?.id ?? "",
    date: "",
    time: "",
    ...details,
  };
}

function validate(values: Values): Errors {
  const copy = page.form.booking;
  const errors: Errors = {};
  if (!values.outlet) errors.outlet = copy.outlet.error;
  if (!values.session) errors.session = copy.session.error;
  if (!values.date) errors.date = copy.date.error;
  if (!values.time) errors.time = copy.time.error;
  return { ...errors, ...detailErrors(values) };
}

const LOCALE = isZh ? "zh-CN" : "en-SG";

/** "Mon" and "22 Dec" (周一, 12月22日) for a date chip. */
function dateParts(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC", ...o }).format(d);
  return { day: fmt({ weekday: "short" }), date: fmt({ day: "numeric", month: "short" }) };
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

type Times = { state: "waiting" | "loading" | "ready" | "failed"; list: string[] };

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
  const session = values.session ? menuSessions.find((s) => s.id === values.session) : undefined;

  const set = (field: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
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
    if (!isBookingOutlet(outlet) || !session || !date) {
      setTimes({ state: "waiting", list: [] });
      return;
    }
    const keep = (list: string[]) => {
      setTimes({ state: "ready", list });
      setValues((current) => (list.includes(current.time) ? current : { ...current, time: "" }));
    };
    if (import.meta.env.DEV) {
      keep(openingHoursTimes(outlet, date, session.minutes));
      return;
    }
    const controller = new AbortController();
    setTimes({ state: "loading", list: [] });
    const query = new URLSearchParams({
      outlet,
      date,
      session: session.id,
      name: OFFICIAL_NAMES[session.id],
      minutes: String(session.minutes ?? ""),
    });
    fetch(`/api/booking-times?${query}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<{ ok?: boolean; times?: string[] }>)
      .then((answer) => {
        if (!answer.ok || !Array.isArray(answer.times)) throw new Error("booking times");
        keep(answer.times);
      })
      .catch(() => {
        if (!controller.signal.aborted) setTimes({ state: "failed", list: [] });
      });
    return () => controller.abort();
  }, [values.outlet, values.date, session, reload]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    setFailed(false);
    const first = ORDER.find((field) => found[field]);
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${first}"] :is(input:checked, input, textarea)`)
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
          sessionName: session ? OFFICIAL_NAMES[session.id] : "",
          company,
          locale: isZh ? "zh" : "en",
        }),
      });
      const answer: { ok?: boolean; booked?: boolean; reason?: string } = await response.json();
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
          [copy.booking.session.label, session?.name ?? ""],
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

      {group(
        "outlet",
        copy.booking.outlet.label,
        <div className="ct-tiles ct-tiles--two">
          {outletOptions
            .filter((o) => !o.disabled)
            .map((o) => option("outlet", o.value, "ct-tile", <span className="ct-tile-name">{o.label}</span>))}
        </div>,
      )}

      {group(
        "session",
        copy.booking.session.label,
        <div className="ct-sessions">
          {treatments.map((treatment) => (
            <div className="ct-session-group" key={treatment.id}>
              <p className="ct-session-category">{treatment.name}</p>
              <div className="ct-tiles">
                {treatment.sessions.map((s) =>
                  option(
                    "session",
                    s.id,
                    "ct-tile",
                    <>
                      <span className="ct-tile-name">{s.name}</span>
                      {s.minutes ? (
                        <span className="ct-tile-meta">
                          {s.minutes} {copy.booking.minutes}
                        </span>
                      ) : null}
                    </>,
                  ),
                )}
              </div>
            </div>
          ))}
        </div>,
      )}

      {group(
        "date",
        copy.booking.date.label,
        <div className="ct-dates">
          {dates.map((date, i) => {
            const parts = dateParts(date);
            return option(
              "date",
              date,
              "ct-chip ct-chip--date",
              <>
                <span className="ct-chip-day">{i === 0 ? copy.booking.date.today : parts.day}</span>
                <span className="ct-chip-date">{parts.date}</span>
              </>,
            );
          })}
        </div>,
      )}

      {group(
        "time",
        copy.booking.time.label,
        times.state === "ready" && times.list.length > 0 ? (
          <div className="ct-times">
            {times.list.map((time) => option("time", time, "ct-chip", <span>{timeLabel(time)}</span>))}
          </div>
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

      <DetailFields id={id} values={values} errors={errors} onChange={set} />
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
