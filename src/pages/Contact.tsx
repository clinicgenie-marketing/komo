/* ---------------------------------------------------------------------------
 * /contact/ — Contact KOMO.
 *
 * A short introduction, then the visit request form (id="visit-form"),
 * centred under its own heading (The Floating Invitation V1.0), with the
 * other ways to reach an outlet beneath it on the closing green. "What to
 * expect" is on /first-visit/. Header and footer are the homepage's.
 *
 * THE FORM SENDS. A valid request is posted to /api/visit-request
 * (api/visit-request.ts), which checks it again and stores it in Supabase;
 * the confirmation shows only once that answers. The local dev server has no
 * /api, so there the form shows its confirmation without sending, and says
 * so.
 *
 * The form books what MASE (BOKA) needs (outlet, treatment, date, time),
 * then the visitor's five details (the owner, 22 December 2026). Arrival:
 * ?outlet= chooses the outlet, a treatment's name at the start of ?message=
 * chooses the treatment, and the message is prefilled; all stay editable.
 * /contact/#visit-form opens the form with its placeholders.
 *
 * Copy, fields and links: src/content/contactPage.ts. Links to pages that
 * are not built yet render as plain text (src/content/routes.ts). Styles:
 * the form's, shared with /first-visit/ (src/styles/first-visit-page.css).
 * ------------------------------------------------------------------------- */
import { SocialLinks } from "@/components/SocialLinks";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { PageHero } from "@/components/PageHero";
import {
  contactGuide as guide,
  contactPage as page,
  outletOptions,
  OLD_OUTLET_VALUES,
  type ContactGuideLink,
} from "@/content/contactPage";
import { isZh, tr } from "@/content/i18n";
import { linkProps } from "@/content/routes";
import { OFFICIAL_NAMES, menuSessions, treatments } from "@/content/treatments";
import { bookingDates, isBookingOutlet, minutesOf, openingHoursTimes } from "@/lib/bookingSlots";
import { SIZES, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { QuestionList } from "@/sections/GuideParts";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { faqs } from "@/content/faqs";

/** The request section's botanical ground: maidenhair leaves in the corners
    of a soft ivory field, quiet through the middle (public/images/backgrounds). */
const SANCTUARY_GROUND = "/images/backgrounds/leaf-ground-09.png";

type Values = {
  outlet: string;
  session: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type Detail = "firstName" | "lastName" | "email" | "phone" | "message";

/** The visitor's details, in the owner's order (22 December 2026). */
const DETAILS: { field: Detail; required: boolean }[] = [
  { field: "firstName", required: true },
  { field: "lastName", required: false },
  { field: "email", required: true },
  { field: "phone", required: false },
  { field: "message", required: false },
];

/** Every field in page order, for moving focus to the first error. */
const ORDER: Field[] = ["outlet", "session", "date", "time", ...DETAILS.map((d) => d.field)];

/**
 * What a link may choose ahead (/contact/?outlet=holland, a treatment's
 * name in ?message=, from buttons across the site); the visitor can change
 * it. A `message` is prefilled.
 */
function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  const given = params.get("outlet")?.toLowerCase() ?? "";
  const outlet = OLD_OUTLET_VALUES[given] ?? given;
  const message = params.get("message") ?? "";
  const named = menuSessions.find((s) => message.startsWith(OFFICIAL_NAMES[s.id]));
  return {
    outlet: isBookingOutlet(outlet) ? outlet : "",
    session: named?.id ?? "",
    date: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message,
  };
}

function validate(values: Values): Errors {
  const copy = page.form;
  const errors: Errors = {};
  if (!values.outlet) errors.outlet = copy.booking.outlet.error;
  if (!values.session) errors.session = copy.booking.session.error;
  if (!values.date) errors.date = copy.booking.date.error;
  if (!values.time) errors.time = copy.booking.time.error;
  if (!values.firstName.trim()) errors.firstName = copy.fields.firstName.error;
  if (!values.email.trim()) errors.email = copy.fields.email.error;
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = copy.fields.email.invalid;
  // Optional, but a number that is there must be one the outlet can call.
  if (values.phone.trim() && values.phone.replace(/\D/g, "").length < 8) {
    errors.phone = copy.fields.phone.invalid;
  }
  return errors;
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

function VisitForm() {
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
  const sentRef = useRef<HTMLDivElement>(null);
  const dates = useMemo(() => bookingDates(), []);
  const session = values.session ? menuSessions.find((s) => s.id === values.session) : undefined;

  const set = (field: Field, value: string) => {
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
  // The local dev server has no /api: the opening hours, worked out here.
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

  // Validate, send, and show the confirmation only once the request is
  // stored. A failure keeps the form and everything typed in it.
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
    // The local dev server has no /api: the confirmation, marked as unsent.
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

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const hasErrors = Object.keys(errors).length > 0;
  const outletName = outletOptions.find((o) => o.value === values.outlet)?.label ?? "";

  if (sent) {
    const rows: [string, string][] = [
      [copy.booking.outlet.label, outletName],
      [copy.booking.session.label, session?.name ?? ""],
      [copy.booking.date.label, values.date ? longDate(values.date) : ""],
      [copy.booking.time.label, values.time ? timeLabel(values.time) : ""],
      ...DETAILS.map(({ field }): [string, string] => [copy.fields[field].label, values[field]]),
    ];
    return (
      <div className="fvp-sent" ref={sentRef} tabIndex={-1} role="status">
        {import.meta.env.DEV ? <p className="fvp-preview-tag">{copy.sent.localTag}</p> : null}
        <h3 className="fvp-sent-heading">
          {sent.booked ? copy.sent.bookedHeading : copy.sent.heading}
        </h3>
        <p>{sent.booked ? copy.sent.bookedBody : copy.sent.body}</p>
        <h4 className="fvp-sent-summary">{copy.sent.summary}</h4>
        <dl className="fvp-sent-list">
          {rows
            .filter(([, value]) => value.trim())
            .map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
        <button
          type="button"
          className="arrange-button arrange-button--outline"
          onClick={() => {
            setValues(initialValues());
            setSent(false);
          }}
        >
          {copy.sent.again}
        </button>
      </div>
    );
  }

  /** A group of tiles or buttons (radio buttons underneath), with its
      legend and its error. */
  const group = (field: "outlet" | "session" | "date" | "time", legend: string, body: ReactNode) => (
    <fieldset
      className="ct-field ct-choice"
      data-field={field}
      aria-invalid={errors[field] ? true : undefined}
      aria-describedby={errors[field] ? `${id}-${field}-error` : undefined}
    >
      <legend>
        {legend}
        <span className="ct-required" aria-hidden="true">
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

  const option = (
    field: "outlet" | "session" | "date" | "time",
    value: string,
    className: string,
    content: ReactNode,
  ) => (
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

  /** Each control's own type and autofill. */
  const kind: Record<Detail, { type?: string; autoComplete: string; inputMode?: "tel" | "email" }> = {
    firstName: { type: "text", autoComplete: "given-name" },
    lastName: { type: "text", autoComplete: "family-name" },
    email: { type: "email", autoComplete: "email", inputMode: "email" },
    phone: { type: "tel", autoComplete: "tel", inputMode: "tel" },
    message: { autoComplete: "off" },
  };

  return (
    <form className="ct-form" ref={formRef} onSubmit={submit} noValidate>
      {group(
        "outlet",
        copy.booking.outlet.label,
        <div className="ct-tiles ct-tiles--two">
          {outletOptions
            .filter((o) => !o.disabled)
            .map((o) =>
              option("outlet", o.value, "ct-tile", <span className="ct-tile-name">{o.label}</span>),
            )}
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

      {DETAILS.map(({ field, required }) => {
        const control = {
          id: `${id}-${field}`,
          className: "ct-control",
          placeholder: copy.placeholder,
          value: values[field],
          autoComplete: kind[field].autoComplete,
          required,
          "aria-invalid": errors[field] ? true : undefined,
          "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
        };
        return (
          <div className="ct-field" data-field={field} key={field}>
            <label htmlFor={`${id}-${field}`}>
              {copy.fields[field].label}
              {required ? (
                <span className="ct-required" aria-hidden="true">
                  {copy.requiredMark}
                </span>
              ) : null}
            </label>
            {field === "message" ? (
              // One line, like the others, growing as the visitor writes.
              <textarea
                {...control}
                rows={1}
                onChange={(event) => set(field, event.target.value)}
              />
            ) : (
              <input
                {...control}
                type={kind[field].type}
                inputMode={kind[field].inputMode}
                onChange={(event) => set(field, event.target.value)}
              />
            )}
            {errors[field] ? (
              <p className="ct-error" id={`${id}-${field}-error`}>
                {errors[field]}
              </p>
            ) : null}
          </div>
        );
      })}

      {/* Not for visitors: off screen, out of the tab order, unannounced. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input
          id={`${id}-company`}
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <div className="ct-submit">
        <button type="submit" className="ct-send" aria-disabled={sending || undefined}>
          {sending ? copy.sending : copy.submit}
        </button>
        {/* Always present, so an error summary is announced. */}
        <p className="ct-summary" role="alert">
          {hasErrors
            ? copy.errorSummary
            : failed === "booking"
              ? copy.bookingFailed
              : failed
                ? copy.failed
                : ""}
        </p>
      </div>
    </form>
  );
}

/**
 * Section 02, The Botanical Sanctuary: its one-time entrance and the
 * pointer-led drift of its botanical ground.
 *
 * Entrance: the section is marked `data-reveal="wait"` before the first
 * paint and "in" as it comes into view; CSS runs the sequence
 * (first-visit-page.css). Reduced motion, or no IntersectionObserver:
 * never marked, so everything is simply there.
 *
 * Drift: with a hovering pointer only, the ground follows it by a few
 * pixels (CSS eases it). It rests while the pointer is over the form,
 * while anything in the form has focus, and while a dropdown is open.
 */
function useSanctuary() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    section.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        section.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0 },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.reveal;
    };
  }, []);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const MAX = 6; // px
    const FORM = ".fvp-form, .fvp-sent";
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      section.style.setProperty("--drift-x", `${x.toFixed(2)}px`);
      section.style.setProperty("--drift-y", `${y.toFixed(2)}px`);
    };
    const set = (nextX: number, nextY: number) => {
      x = nextX;
      y = nextY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const resting = (target: EventTarget | null) =>
      (target instanceof Element && target.closest(FORM) !== null) ||
      section.querySelector(FORM)?.contains(document.activeElement) ||
      section.querySelector('[data-state="open"]') !== null;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || resting(event.target)) return set(0, 0);
      const box = section.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width - 0.5;
      const py = (event.clientY - box.top) / box.height - 0.5;
      // Against the pointer, like something further away.
      set(-px * 2 * MAX, -py * 2 * MAX);
    };
    const rest = () => set(0, 0);
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", rest);
    section.addEventListener("focusin", rest);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", rest);
      section.removeEventListener("focusin", rest);
      section.style.removeProperty("--drift-x");
      section.style.removeProperty("--drift-y");
    };
  }, []);

  return ref;
}

export function ContactPage() {
  const sanctuaryRef = useSanctuary();
  // Arriving at /contact/#visit-form: the form does not exist until the
  // page has rendered, so the browser's own jump finds nothing. Go there now.
  useEffect(() => {
    const target = decodeURIComponent(window.location.hash.slice(1));
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: "instant" });
  }, []);

  const other = page.form.otherWays;

  return (
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      <main id="main" className="fvp">
        {/* A. Get in touch (English: the field guide's "Book a visit at KOMO
            Singapore"; its "Book now" goes to the visit request below). */}
        <PageHero
          id="contact-h1"
          eyebrow={guide ? undefined : page.intro.heading}
          title={guide?.h1 ?? page.h1}
          lead={guide?.lead ?? page.intro.lead}
          note={guide ? undefined : page.intro.body}
          image={page.intro.image}
          focus={page.intro.focus}
        >
          <a className="session-request" href={(guide?.action ?? page.intro.action).href}>
            {(guide?.action ?? page.intro.action).label} <Arrow down />
          </a>
          <a className="session-detail-link" {...linkProps(page.intro.secondary.href)}>
            {page.intro.secondary.label} <Arrow />
          </a>
        </PageHero>

        {/* B. Request a visit, and the other ways to reach an outlet */}
        <section
          className={`fvp-request${guide ? " has-questions" : ""}`}
          id={page.form.id}
          ref={sanctuaryRef}
          aria-labelledby="fvp-form-heading"
        >
          {/* The botanical ground (decoration): one existing picture, toned
              and veiled in CSS; the original file is untouched. */}
          <div className="fvp-request-ground" aria-hidden="true">
            <img
              className="fvp-request-leaves"
              {...responsive(SANCTUARY_GROUND, SIZES.full)}
              alt=""
              decoding="async"
            />
          </div>
          <div className="fvp-request-inner">
            <div className="fvp-request-head">
              <h2 className="fvp-title ct-form-title" id="fvp-form-heading">
                {page.form.heading}
              </h2>
              <p className="fvp-lead">{page.form.lead}</p>
            </div>
            {/* The owner's form (22 December 2026): no eyebrow or motif,
                the heading and its line straight above the fields. */}
            <VisitForm />
          </div>
        </section>

        {/* The field guide's five questions, in its order, in the site's
            shared question accordion on the cream, as on the other pages
            (the owner, 21 December 2026); the form no longer runs into the
            green. */}
        {guide ? (
          <section className="ct-questions" aria-label={tr("Questions about booking")}>
            <QuestionList
              eyebrow={faqs.contact.eyebrow}
              heading={faqs.contact.heading}
              items={faqs.contact.items}
            />
          </section>
        ) : null}

        {/* The closing ground without the invitation (the owner,
            10 December 2026): the form floats over its curve, the other
            ways to get in touch sit on the green beneath it, and with the
            footer it is one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual bare labelledBy={guide ? undefined : "fvp-other-heading"}>
          {guide ? null : (
            <div className="fvp-other">
              <h2 id="fvp-other-heading">{other.heading}</h2>
              <ul>
                <li>
                  <a
                    className="ritual-link"
                    {...(other.whatsapp.pending
                      ? { "aria-disabled": true, "data-pending": other.whatsapp.href }
                      : { href: other.whatsapp.href, target: "_blank", rel: "noreferrer" })}
                  >
                    <span>{other.whatsapp.label}</span> <Arrow />
                  </a>
                </li>
                <li>
                  <a className="ritual-link" {...linkProps(other.call.href)}>
                    <span>{other.call.label}</span> <Arrow />
                  </a>
                </li>
              </ul>
            </div>
          )}
          {/* KOMO's social accounts (src/content/social.ts), beneath the
              other ways to get in touch (the owner's change list, item 3). */}
          {/* The English site follows with "Follow KOMO Singapore" itself
              (the footer's FollowKomo). */}
          {/* The Chinese site now has the footer's FollowKomo too (both
              languages follow the guide, 20 December 2026). */}
        </FinalRitual>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
