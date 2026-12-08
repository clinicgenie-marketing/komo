/* ---------------------------------------------------------------------------
 * /first-visit/ — Your First Visit (P016, Phase 02).
 *
 * A calm, practical page: a short introduction, then the visit request form
 * straight away (id="visit-form"), the steps from request to confirmed
 * appointment, what to check, what to tell the outlet, and where to browse
 * next. Header and footer are the homepage's.
 *
 * THE FORM IS A LAYOUT PREVIEW. It validates and shows its feedback, but it
 * makes no network request and keeps nothing: what is typed lives only in
 * this component's state and is gone on reload.
 *
 * Arrival: /first-visit/?service=help#visit-form preselects "Help me
 * choose" (any `service` or `outlet` value from the CSV works the same way);
 * the selection stays editable. /first-visit/#visit-form opens the form
 * with its placeholders.
 *
 * Copy, fields and links: src/content/firstVisitPage.ts. Links to pages
 * that are not built yet render as plain text (src/content/routes.ts).
 * Styles: src/styles/first-visit-page.css.
 * ------------------------------------------------------------------------- */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import { Check } from "lucide-react";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { LeafGround } from "@/components/LeafGround";
import { Motif } from "@/components/Motif";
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
  firstVisitPage as page,
  outletOptions,
  serviceOptions,
} from "@/content/firstVisitPage";
import { linkProps } from "@/content/routes";
import { SIZES, mediaColor, responsive } from "@/lib/media";
import { PageHero } from "@/components/PageHero";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { SiteHeader } from "@/sections/SiteHeader";

/** How wide the introduction's photograph is drawn (first-visit-page.css). */
const PHOTO_SIZES = "(max-width: 860px) 100vw, 520px";

/** Section 02's botanical ground: maidenhair leaves in the corners of a
    soft ivory field, quiet through the middle (public/images/backgrounds). */
const SANCTUARY_GROUND = "/images/backgrounds/leaf-ground-09.png";

/** Section 04's photograph: about 43% of the 1200px composition on
    desktop, the full column once it stacks (first-visit-page.css). */
const CARE_PHOTO_SIZES = "(max-width: 860px) 92vw, 520px";

type Values = {
  outlet: string;
  service: string;
  name: string;
  phone: string;
  email: string;
  when: string;
  message: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

/** Selections a link may carry in the address; anything else is ignored. */
function initialValues(): Values {
  const params = new URLSearchParams(window.location.search);
  const pick = (options: { value: string; label: string }[], key: string) => {
    const wanted = params.get(key)?.toLowerCase();
    return options.find((o) => o.value === wanted || o.label.toLowerCase() === wanted)?.value ?? "";
  };
  return {
    outlet: pick(outletOptions, "outlet"),
    service: pick(serviceOptions, "service"),
    name: "",
    phone: "",
    email: "",
    when: "",
    message: params.get("message") ?? "",
  };
}

function validate(values: Values): Errors {
  const copy = page.form.fields;
  const errors: Errors = {};
  if (!values.outlet) errors.outlet = copy.outlet.error;
  if (!values.service) errors.service = copy.service.error;
  if (!values.name.trim()) errors.name = copy.name.error;
  if (values.phone.replace(/\D/g, "").length < 8) errors.phone = copy.phone.error;
  if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = copy.email.error;
  return errors;
}

/** Fields the form validates: only these can show as completed. */
const VALIDATED: Field[] = ["outlet", "service", "name", "phone", "email"];

/** Order of the fields on the page, for moving focus to the first error. */
const FIELD_ORDER: Field[] = ["outlet", "service", "name", "phone", "email", "when", "message"];

function VisitForm() {
  const id = useId();
  const copy = page.form;
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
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

  // PREVIEW ONLY: validate, then show the confirmation. No request is made.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${id}-${first}`)}`)?.focus();
      return;
    }
    setSent(true);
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

  /** "Required" / "Optional", with the completion tick beside it. The tick
      is always in the layout (hidden until earned), so nothing moves. */
  const tag = (required: boolean, field: Field) => (
    <span className="fvp-tag">
      {VALIDATED.includes(field) ? (
        <Check className="fvp-tick" data-on={complete(field) || undefined} aria-hidden="true" />
      ) : null}
      {required ? copy.required : copy.optional}
    </span>
  );

  if (sent) {
    const rows: [string, string][] = [
      [copy.fields.outlet.label, label(outletOptions, values.outlet)],
      [copy.fields.service.label, label(serviceOptions, values.service)],
      [copy.fields.name.label, values.name],
      [copy.fields.phone.label, values.phone],
      [copy.fields.email.label, values.email],
      [copy.fields.when.label, values.when],
      [copy.fields.message.label, values.message],
    ];
    return (
      <div className="fvp-sent" ref={sentRef} tabIndex={-1} role="status">
        <p className="fvp-preview-tag">{copy.sent.tag}</p>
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
          onClick={() => setSent(false)}
        >
          {copy.sent.edit}
        </button>
      </div>
    );
  }

  return (
    <form className="fvp-form" ref={formRef} onSubmit={submit} noValidate>
      <div className="fvp-field" data-complete={complete("outlet") || undefined}>
        <label id={`${id}-outlet-label`} htmlFor={`${id}-outlet`}>
          {copy.fields.outlet.label} {tag(true, "outlet")}
        </label>
        <Select value={values.outlet} onValueChange={(value) => set("outlet", value)}>
          <SelectTrigger
            {...describe("outlet")}
            aria-labelledby={`${id}-outlet-label`}
            className="arrange-control arrange-trigger"
          >
            <SelectValue placeholder={copy.fields.outlet.placeholder} />
          </SelectTrigger>
          <SelectContent position="popper" sideOffset={6} className="arrange-menu">
            {outletOptions.map((option) => (
              <SelectItem key={option.value} value={option.value} className="arrange-option">
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {under("outlet")}
      </div>

      <div className="fvp-field" data-complete={complete("service") || undefined}>
        <label id={`${id}-service-label`} htmlFor={`${id}-service`}>
          {copy.fields.service.label} {tag(true, "service")}
        </label>
        <Select value={values.service} onValueChange={(value) => set("service", value)}>
          <SelectTrigger
            {...describe("service", true)}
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

      <div className="fvp-pair">
        <div className="fvp-field" data-complete={complete("name") || undefined}>
          <label htmlFor={`${id}-name`}>
            {copy.fields.name.label} {tag(true, "name")}
          </label>
          <input
            {...describe("name")}
            className="arrange-control fvp-input"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => set("name", event.target.value)}
          />
          {under("name")}
        </div>

        <div className="fvp-field" data-complete={complete("phone") || undefined}>
          <label htmlFor={`${id}-phone`}>
            {copy.fields.phone.label} {tag(true, "phone")}
          </label>
          <input
            {...describe("phone", true)}
            className="arrange-control fvp-input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => set("phone", event.target.value)}
          />
          {under("phone", copy.fields.phone.hint)}
        </div>
      </div>

      <div className="fvp-pair">
        <div className="fvp-field" data-complete={complete("email") || undefined}>
          <label htmlFor={`${id}-email`}>
            {copy.fields.email.label} {tag(false, "email")}
          </label>
          <input
            {...describe("email")}
            className="arrange-control fvp-input"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => set("email", event.target.value)}
          />
          {under("email")}
        </div>

        <div className="fvp-field">
          <label htmlFor={`${id}-when`}>
            {copy.fields.when.label} {tag(false, "when")}
          </label>
          <input
            {...describe("when", true)}
            className="arrange-control fvp-input"
            type="text"
            value={values.when}
            onChange={(event) => set("when", event.target.value)}
          />
          {under("when", copy.fields.when.hint)}
        </div>
      </div>

      <div className="fvp-field">
        <label htmlFor={`${id}-message`}>
          {copy.fields.message.label} {tag(false, "message")}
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

      <div className="fvp-submit">
        <button type="submit" className="session-request">
          {copy.submit} <Arrow />
        </button>
        {/* Always present, so an error summary is announced and the layout
            does not move when it appears. */}
        <p className="fvp-summary" role="alert">
          {hasErrors ? copy.errorSummary : ""}
        </p>
      </div>

      <p className="fvp-note">{copy.note}</p>
      <p className="fvp-privacy">
        {copy.privacyLead}{" "}
        <a className="fvp-inline-link" {...linkProps(copy.privacy.href)}>
          {copy.privacy.label}
        </a>
      </p>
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

/**
 * A one-time entrance for a section: marked `data-reveal="wait"` before
 * the first paint and "in" as it comes into view; CSS runs the sequence
 * (first-visit-page.css). Reduced motion, or no IntersectionObserver:
 * never marked, so everything is simply there.
 */
function useReveal() {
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
  return ref;
}

export function FirstVisitPage() {
  const sanctuaryRef = useSanctuary();
  // Section 04, The Editorial Unfold.
  const careRef = useReveal();
  // Arriving at /first-visit/#visit-form: the form does not exist until the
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
        {/* A. Start with what you have in mind */}
        <PageHero
          id="fvp-h1"
          eyebrow={page.intro.heading}
          title={page.h1}
          lead={page.intro.lead}
          note={page.intro.body}
          image={page.intro.image}
          focus={page.intro.focus}
        >
          <a className="session-request" href={page.intro.action.href}>
            {page.intro.action.label} <Arrow down />
          </a>
        </PageHero>

        {/* B. Request a visit */}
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
              <h2 className="fvp-title" id="fvp-form-heading">
                {page.form.heading}
              </h2>
              <p className="fvp-lead">{page.form.lead}</p>
            </div>
            {/* A KOMO botanical motif between the words and the other ways
                to get in touch. */}
            <Motif name="branch" className="fvp-request-motif" />
            <div className="fvp-other">
              <h3>{other.heading}</h3>
              <ul>
                <li>
                  <a
                    className="session-detail-link"
                    {...(other.whatsapp.pending
                      ? { "aria-disabled": true, "data-pending": other.whatsapp.href }
                      : { href: other.whatsapp.href, target: "_blank", rel: "noreferrer" })}
                  >
                    {other.whatsapp.label} <Arrow />
                  </a>
                </li>
                <li>
                  <a className="session-detail-link" {...linkProps(other.call.href)}>
                    {other.call.label} <Arrow />
                  </a>
                </li>
              </ul>
            </div>
            <VisitForm />
          </div>
        </section>

        {/* C. From request to appointment */}
        <section className="fvp-section" aria-labelledby="fvp-steps-heading">
          <h2 className="fvp-title" id="fvp-steps-heading">
            {page.steps.heading}
          </h2>
          <ol className="fvp-steps">
            {page.steps.items.map((step, index) => (
              <li key={step.title} className="fvp-step" data-stage={step.stage}>
                <p className="fvp-step-stage">
                  {page.steps.stages[step.stage as keyof typeof page.steps.stages]}
                </p>
                <p className="fvp-step-number" aria-hidden="true">
                  {index + 1}
                </p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <aside className="fvp-internal">
            <p className="fvp-preview-tag">{page.steps.pendingModule.tag}</p>
            <h3>{page.steps.pendingModule.title}</h3>
            <p>{page.steps.pendingModule.body}</p>
          </aside>
        </section>

        {/* D. Before you decide (Section 04, Considered Care V1.0): one
            photograph and one editorial column. The pieces are in the phone's
            reading order; from 861px the grid sets the photograph on the left. */}
        <div className="fvp-care-ground">
          <section className="fvp-section fvp-care" ref={careRef} aria-labelledby="fvp-before-heading">
            <p className="fvp-care-eyebrow">{page.before.eyebrow}</p>
            <h2 className="fvp-title fvp-care-title" id="fvp-before-heading">
              {page.before.heading}
            </h2>
            <div
              className="fvp-care-photo"
              style={{ backgroundColor: mediaColor(page.before.image.src) }}
            >
              <img
                {...responsive(page.before.image.src, CARE_PHOTO_SIZES)}
                alt={page.before.image.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="fvp-care-body">{page.before.body}</p>
            <ol className="fvp-care-rows">
              {page.before.checklist.map((item, index) => (
                <li key={item} style={{ "--row": index } as CSSProperties}>
                  <span className="fvp-care-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <a className="session-detail-link fvp-care-link" {...linkProps(page.before.link.href)}>
              {page.before.link.label} <Arrow />
            </a>
          </section>
        </div>

        {/* E. What to tell the outlet */}
        <div className="fvp-band">
          <section className="fvp-section fvp-split" aria-labelledby="fvp-tell-heading">
            <h2 className="fvp-title" id="fvp-tell-heading">
              {page.tell.heading}
            </h2>
            <div className="fvp-split-body">
              <div className="fvp-tell">
                {[page.tell.share, page.tell.avoid].map((group) => (
                  <div key={group.title}>
                    <h3>{group.title}</h3>
                    <ul
                      className="fvp-checks"
                      data-kind={group === page.tell.avoid ? "avoid" : undefined}
                    >
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="fvp-scope">{page.tell.note}</p>
            </div>
          </section>
        </div>

        {/* F. Choose your starting point */}
        <section className="fvp-section has-leaf-ground" aria-labelledby="fvp-start-heading">
          <LeafGround image={3} className="leaf-ground-bleed" />
          <h2 className="fvp-title" id="fvp-start-heading">
            {page.start.heading}
          </h2>
          <ul className="fvp-start">
            {page.start.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
          <ul className="fvp-links">
            {page.start.links.map((link) => (
              <li key={link.label}>
                <a className="session-detail-link" {...linkProps(link.href)}>
                  {link.label} <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>
        {/* The homepage's closing invitation; with the footer beneath it,
            one continuous botanical ground (FinalRitual.tsx). */}
        <FinalRitual />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
