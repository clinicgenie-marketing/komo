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
 * Arrival: a `message` in the address is prefilled. A `service` or `outlet`
 * (/contact/?service=help#visit-form, from buttons across the site) has no
 * field since the owner's five-field form (22 December 2026); it goes with
 * the request, unseen.
 * /contact/#visit-form opens the form with its placeholders.
 *
 * Copy, fields and links: src/content/contactPage.ts. Links to pages that
 * are not built yet render as plain text (src/content/routes.ts). Styles:
 * the form's, shared with /first-visit/ (src/styles/first-visit-page.css).
 * ------------------------------------------------------------------------- */
import { SocialLinks } from "@/components/SocialLinks";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { PageHero } from "@/components/PageHero";
import {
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
import { QuestionList } from "@/sections/GuideParts";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";
import { faqs } from "@/content/faqs";

/** The request section's botanical ground: maidenhair leaves in the corners
    of a soft ivory field, quiet through the middle (public/images/backgrounds). */
const SANCTUARY_GROUND = "/images/backgrounds/leaf-ground-09.png";

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

/** The fields, in the owner's order (22 December 2026). */
const FIELDS: { field: Field; required: boolean }[] = [
  { field: "firstName", required: true },
  { field: "lastName", required: false },
  { field: "email", required: true },
  { field: "phone", required: false },
  { field: "message", required: false },
];

/** A `message` a link may carry is prefilled. */
function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  return { firstName: "", lastName: "", email: "", phone: "", message: params.get("message") ?? "" };
}

/**
 * The form has no outlet or treatment choice, but a link may still name one
 * (/contact/?service=help, ?outlet=holland, from buttons across the site): it
 * goes with the request, unseen, so the team knows where the visitor came
 * from. Anything else is ignored.
 */
function linkedChoices() {
  const params = new URLSearchParams(window.location.search);
  const pick = (options: { value: string; label: string; disabled?: boolean }[], key: string) => {
    const given = params.get(key)?.toLowerCase();
    const wanted = (key === "outlet" && given && OLD_OUTLET_VALUES[given]) || given;
    return (
      options.find((o) => !o.disabled && (o.value === wanted || o.label.toLowerCase() === wanted))
        ?.value ?? ""
    );
  };
  return { outlet: pick(outletOptions, "outlet"), service: pick(serviceOptions, "service") };
}

function validate(values: Values): Errors {
  const copy = page.form.fields;
  const errors: Errors = {};
  if (!values.firstName.trim()) errors.firstName = copy.firstName.error;
  if (!values.email.trim()) errors.email = copy.email.error;
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = copy.email.invalid;
  // Optional, but a number that is there must be one the outlet can call.
  const digits = values.phone.replace(/\D/g, "").length;
  if (values.phone.trim() && digits < 8) errors.phone = copy.phone.invalid;
  return errors;
}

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
    const first = FIELDS.find(({ field }) => found[field]);
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`#${CSS.escape(`${id}-${first.field}`)}`)
        ?.focus();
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
        body: JSON.stringify({
          ...values,
          ...linkedChoices(),
          company,
          locale: isZh ? "zh" : "en",
        }),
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

  if (sent) {
    return (
      <div className="fvp-sent" ref={sentRef} tabIndex={-1} role="status">
        {import.meta.env.DEV ? <p className="fvp-preview-tag">{copy.sent.localTag}</p> : null}
        <h3 className="fvp-sent-heading">{copy.sent.heading}</h3>
        <p>{copy.sent.body}</p>
        <h4 className="fvp-sent-summary">{copy.sent.summary}</h4>
        <dl className="fvp-sent-list">
          {FIELDS.filter(({ field }) => values[field].trim()).map(({ field }) => (
            <div key={field}>
              <dt>{copy.fields[field].label}</dt>
              <dd>{values[field]}</dd>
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

  /** Each control's own type and autofill. */
  const kind: Record<Field, { type?: string; autoComplete: string; inputMode?: "tel" | "email" }> = {
    firstName: { type: "text", autoComplete: "given-name" },
    lastName: { type: "text", autoComplete: "family-name" },
    email: { type: "email", autoComplete: "email", inputMode: "email" },
    phone: { type: "tel", autoComplete: "tel", inputMode: "tel" },
    message: { autoComplete: "off" },
  };

  return (
    <form className="fvp-form ct-form" ref={formRef} onSubmit={submit} noValidate>
      {FIELDS.map(({ field, required }) => {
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
          <div className="ct-field" key={field}>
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
          {hasErrors ? copy.errorSummary : failed ? copy.failed : ""}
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
