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
 * Arrival: /contact/?service=help#visit-form preselects "Help me choose"
 * (any `service` or `outlet` value from the CSV works the same way; a
 * `message` is prefilled); the selection stays editable.
 * /contact/#visit-form opens the form with its placeholders.
 *
 * Copy, fields and links: src/content/contactPage.ts. Links to pages that
 * are not built yet render as plain text (src/content/routes.ts). Styles:
 * the form's, shared with /first-visit/ (src/styles/first-visit-page.css).
 * ------------------------------------------------------------------------- */
import { SocialLinks } from "@/components/SocialLinks";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { Motif } from "@/components/Motif";
import { PageHero } from "@/components/PageHero";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  HELP_SERVICE,
  contactGuide as guide,
  contactPage as page,
  outletOptions,
  OLD_OUTLET_VALUES,
  serviceOptions,
  type ContactGuideLink,
} from "@/content/contactPage";
import { isZh, tr } from "@/content/i18n";
import { linkProps } from "@/content/routes";
import { SIZES, responsive } from "@/lib/media";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** The request section's botanical ground: maidenhair leaves in the corners
    of a soft ivory field, quiet through the middle (public/images/backgrounds). */
const SANCTUARY_GROUND = "/images/backgrounds/leaf-ground-09.png";

type Values = {
  outlet: string;
  service: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

/** Selections a link may carry in the address; anything else is ignored. */
function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  // An option that cannot be chosen (Great World, not open) is never
  // preselected.
  const pick = (options: { value: string; label: string; disabled?: boolean }[], key: string) => {
    const given = params.get(key)?.toLowerCase();
    const wanted = (key === "outlet" && given && OLD_OUTLET_VALUES[given]) || given;
    return (
      options.find((o) => !o.disabled && (o.value === wanted || o.label.toLowerCase() === wanted))
        ?.value ?? ""
    );
  };
  return {
    outlet: pick(outletOptions, "outlet"),
    service: pick(serviceOptions, "service"),
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: params.get("message") ?? "",
  };
}

function validate(values: Values): Errors {
  const copy = page.form.fields;
  const errors: Errors = {};
  if (!values.outlet) errors.outlet = copy.outlet.error;
  if (!values.service) errors.service = copy.service.error;
  if (!values.firstName.trim()) errors.firstName = copy.firstName.error;
  if (values.phone.replace(/\D/g, "").length < 8) errors.phone = copy.phone.error;
  if (!values.email.trim()) errors.email = copy.email.error;
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = copy.email.invalid;
  return errors;
}

/** Fields the form validates: only these can show as completed. */
const VALIDATED: Field[] = ["outlet", "service", "firstName", "phone", "email"];

/** Order of the fields on the page, for moving focus to the first error. */
const FIELD_ORDER: Field[] = [
  "outlet",
  "service",
  "firstName",
  "lastName",
  "phone",
  "email",
  "message",
];

function VisitForm() {
  const id = useId();
  const copy = page.form;
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  // A field no visitor sees: automated senders fill it (api/visit-request.ts).
  const [company, setCompany] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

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

  // Validate, send, and show the confirmation only once the request is
  // stored. A failure keeps the form and everything typed in it.
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    setFailed(false);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${id}-${first}`)}`)?.focus();
      return;
    }
    // The local dev server has no /api: the confirmation, marked as unsent.
    if (import.meta.env.DEV) {
      setSent(true);
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/visit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company, locale: isZh ? "zh" : "en" }),
      });
      const answer: { ok?: boolean } = await response.json();
      if (!response.ok || !answer.ok) throw new Error(`visit request: ${response.status}`);
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const hasErrors = Object.keys(errors).length > 0;
  const label = (options: { value: string; label: string }[], value: string) =>
    options.find((option) => option.value === value)?.label ?? "";

  /** aria wiring shared by every control. */
  const describe = (field: Field, hint?: boolean) => ({
    id: `${id}-${field}`,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby":
      [hint ? `${id}-${field}-hint` : "", errors[field] ? `${id}-${field}-error` : ""]
        .filter(Boolean)
        .join(" ") || undefined,
  });

  /** The line under a control: its error, else its hint; the space is kept. */
  const under = (field: Field, hint?: string) => (
    <p className="fvp-under">
      {errors[field] ? (
        <span className="fvp-error" id={`${id}-${field}-error`}>
          {errors[field]}
        </span>
      ) : null}
      {hint ? (
        <span className="fvp-hint" id={`${id}-${field}-hint`} hidden={Boolean(errors[field])}>
          {hint}
        </span>
      ) : null}
    </p>
  );

  // Completed: a validated field that holds a value and passes its own
  // rule (the same `validate` the submit uses). Optional, unvalidated
  // fields never show as completed.
  const passing = validate(values);
  const complete = (field: Field) =>
    VALIDATED.includes(field) && Boolean(values[field].trim()) && !passing[field];

  /** The label's words, with an asterisk on required fields (the controls
      carry aria-required, so the mark itself is not read out). */
  const name = (text: string, required: boolean) => (
    <span>
      {text}
      {required ? (
        <span className="fvp-required" aria-hidden="true">
          {copy.requiredMark}
        </span>
      ) : null}
    </span>
  );

  /** "Optional" on optional fields, and the completion tick on validated
      ones. The tick is always in the layout (hidden until earned), so
      nothing moves. */
  const tag = (required: boolean, field: Field) => (
    <span className="fvp-tag">
      {VALIDATED.includes(field) ? (
        <Check className="fvp-tick" data-on={complete(field) || undefined} aria-hidden="true" />
      ) : null}
      {required ? null : copy.optional}
    </span>
  );

  if (sent) {
    const rows: [string, string][] = [
      [copy.fields.outlet.label, label(outletOptions, values.outlet)],
      [copy.fields.service.label, label(serviceOptions, values.service)],
      [copy.fields.firstName.label, values.firstName],
      [copy.fields.lastName.label, values.lastName],
      [copy.fields.phone.label, values.phone],
      [copy.fields.email.label, values.email],
      [copy.fields.message.label, values.message],
    ];
    return (
      <div className="fvp-sent" ref={sentRef} tabIndex={-1} role="status">
        {import.meta.env.DEV ? <p className="fvp-preview-tag">{copy.sent.localTag}</p> : null}
        <h3 className="fvp-sent-heading">{copy.sent.heading}</h3>
        <p>{copy.sent.body}</p>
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
        <p className="fvp-note">{copy.note}</p>
        <button
          type="button"
          className="arrange-button arrange-button--outline"
          onClick={() => {
            // A further request starts clean, the outlet kept.
            setValues((current) => ({ ...initialValues(), outlet: current.outlet }));
            setSent(false);
          }}
        >
          {copy.sent.again}
        </button>
      </div>
    );
  }

  return (
    <form className="fvp-form" ref={formRef} onSubmit={submit} noValidate>
      <p className="fvp-required-note">{copy.requiredNote}</p>
      {/* Row 1: the outlet beside the treatment (one column on phones). */}
      <div className="fvp-pair">
        <div className="fvp-field" data-complete={complete("outlet") || undefined}>
          <label id={`${id}-outlet-label`} htmlFor={`${id}-outlet`}>
            {name(copy.fields.outlet.label, true)} {tag(true, "outlet")}
          </label>
          <Select value={values.outlet} onValueChange={(value) => set("outlet", value)}>
            <SelectTrigger
              {...describe("outlet")}
              aria-required="true"
              aria-labelledby={`${id}-outlet-label`}
              className="arrange-control arrange-trigger"
            >
              <SelectValue placeholder={copy.fields.outlet.placeholder} />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={6} className="arrange-menu">
              {outletOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                  className="arrange-option"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {under("outlet")}
        </div>

        <div className="fvp-field" data-complete={complete("service") || undefined}>
          <label id={`${id}-service-label`} htmlFor={`${id}-service`}>
            {name(copy.fields.service.label, true)} {tag(true, "service")}
          </label>
          <Select value={values.service} onValueChange={(value) => set("service", value)}>
            <SelectTrigger
              {...describe("service", true)}
              aria-required="true"
              aria-labelledby={`${id}-service-label`}
              className="arrange-control arrange-trigger"
            >
              <SelectValue placeholder={copy.fields.service.placeholder} />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={6} className="arrange-menu">
              {serviceOptions.map((option) => (
                <div key={option.value}>
                  {option.value === HELP_SERVICE ? <SelectSeparator /> : null}
                  <SelectItem value={option.value} className="arrange-option">
                    {option.label}
                  </SelectItem>
                </div>
              ))}
            </SelectContent>
          </Select>
          {under("service", copy.fields.service.hint)}
        </div>
      </div>

      <div className="fvp-pair">
        <div className="fvp-field" data-complete={complete("firstName") || undefined}>
          <label htmlFor={`${id}-firstName`}>
            {name(copy.fields.firstName.label, true)} {tag(true, "firstName")}
          </label>
          <input
            {...describe("firstName")}
            className="arrange-control fvp-input"
            type="text"
            autoComplete="given-name"
            required
            value={values.firstName}
            onChange={(event) => set("firstName", event.target.value)}
          />
          {under("firstName")}
        </div>

        <div className="fvp-field">
          <label htmlFor={`${id}-lastName`}>
            {name(copy.fields.lastName.label, false)} {tag(false, "lastName")}
          </label>
          <input
            {...describe("lastName")}
            className="arrange-control fvp-input"
            type="text"
            autoComplete="family-name"
            value={values.lastName}
            onChange={(event) => set("lastName", event.target.value)}
          />
          {under("lastName")}
        </div>
      </div>

      <div className="fvp-pair">
        <div className="fvp-field" data-complete={complete("phone") || undefined}>
          <label htmlFor={`${id}-phone`}>
            {name(copy.fields.phone.label, true)} {tag(true, "phone")}
          </label>
          <input
            {...describe("phone", true)}
            className="arrange-control fvp-input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(event) => set("phone", event.target.value)}
          />
          {under("phone", copy.fields.phone.hint)}
        </div>

        <div className="fvp-field" data-complete={complete("email") || undefined}>
          <label htmlFor={`${id}-email`}>
            {name(copy.fields.email.label, true)} {tag(true, "email")}
          </label>
          <input
            {...describe("email")}
            className="arrange-control fvp-input"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
          />
          {under("email")}
        </div>
      </div>

      <div className="fvp-field">
        <label htmlFor={`${id}-message`}>
          {name(copy.fields.message.label, false)} {tag(false, "message")}
        </label>
        <textarea
          {...describe("message", true)}
          className="arrange-control fvp-textarea"
          rows={4}
          value={values.message}
          onChange={(event) => set("message", event.target.value)}
        />
        {under("message", copy.fields.message.hint)}
      </div>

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

      <div className="fvp-submit">
        <button type="submit" className="session-request" aria-disabled={sending || undefined}>
          {sending ? copy.sending : copy.submit} <Arrow />
        </button>
        {/* Always present, so an error summary is announced and the layout
            does not move when it appears. */}
        <p className="fvp-summary" role="alert">
          {hasErrors ? copy.errorSummary : failed ? copy.failed : ""}
        </p>
      </div>

      {/* Under the fine divider: what sending means, and the policy. */}
      <div className="fvp-foot">
        <p className="fvp-note">{copy.note}</p>
        <p className="fvp-privacy">
          {copy.privacyLead}{" "}
          <a className="fvp-inline-link" {...linkProps(copy.privacy.href)}>
            {copy.privacy.label}
          </a>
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

/** A help link: WhatsApp opens in a new tab; a page of this site goes
    through the site's link helper. */
const helpLink = (link: ContactGuideLink) =>
  link.external ? { href: link.href, target: "_blank", rel: "noreferrer" } : linkProps(link.href);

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
          className="fvp-request"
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
              <p className="hero-eyebrow fvp-request-eyebrow">{page.form.eyebrow}</p>
              <h2 className="fvp-title" id="fvp-form-heading">
                {page.form.heading}
              </h2>
              <p className="fvp-lead">{page.form.lead}</p>
            </div>
            {/* A KOMO botanical motif between the words and the form (the
                owner, 10 December 2026; a drawn line with a dot stood here
                first). Decoration. */}
            <Motif name="branch" className="fvp-request-motif" />
            <VisitForm />
          </div>
        </section>

        {/* The closing ground without the invitation (the owner,
            10 December 2026): the form floats over its curve, the other
            ways to get in touch sit on the green beneath it, and with the
            footer it is one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual bare labelledBy={guide ? undefined : "fvp-other-heading"}>
          {guide ? (
            // English: the field guide's five questions, in its order, in
            // place of "Prefer to talk?" (the same WhatsApp and outlets).
            <ul className="fvp-help">
              {guide.help.map((item) => (
                <li key={item.heading}>
                  <h2>{item.heading}</h2>
                  <p>{item.body}</p>
                  {item.link ? (
                    <a className="ritual-link" {...helpLink(item.link)}>
                      <span>{item.link.label}</span> <Arrow />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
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
          {isZh ? (
            <div className="fvp-follow">
              <p>{tr("Follow KOMO")}</p>
              <SocialLinks className="fvp-follow-row" />
            </div>
          ) : null}
        </FinalRitual>
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
