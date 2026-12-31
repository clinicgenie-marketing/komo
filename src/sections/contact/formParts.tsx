/* ---------------------------------------------------------------------------
 * The parts of the Contact page's booking form (./BookingForm.tsx) that are
 * not about the booking itself: the visitor's
 * five details in rounded boxes, first and last name side by side, phone
 * and email beneath, the message the full width (the owner, 22 December
 * 2026, after the first design); the send button with what sending means
 * and the privacy line beneath it; the hidden field automated senders fill;
 * and the confirmation.
 *
 * Copy: src/content/contactPage.ts. Styles: src/styles/first-visit-page.css
 * (".ct-" rules, "The booking form").
 * ------------------------------------------------------------------------- */
import { useEffect, useRef, type ReactNode } from "react";
import { Arrow } from "@/components/Arrow";
import { contactPage as page } from "@/content/contactPage";
import { linkProps } from "@/content/routes";

export type Details = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};
export type Detail = keyof Details;

/** The details in page order, for moving focus to the first error. */
export const DETAILS: { field: Detail; required: boolean }[] = [
  { field: "firstName", required: true },
  { field: "lastName", required: false },
  { field: "phone", required: true },
  { field: "email", required: true },
  { field: "message", required: false },
];

/** The rows: two pairs, then the message alone. */
const ROWS: Detail[][] = [["firstName", "lastName"], ["phone", "email"], ["message"]];

/** A `message` a link may carry is prefilled. */
export function emptyDetails(): Details {
  const params = new URLSearchParams(window.location.search);
  return { firstName: "", lastName: "", email: "", phone: "", message: params.get("message") ?? "" };
}

/** First name, phone and email are required (MASE books no visit without a
    mobile number: found in its sandbox, 29 December 2026); the phone number
    must be one the outlet can call. The server checks the same
    (api/visit-request.ts). */
export function detailErrors(values: Details): Partial<Record<Detail, string>> {
  const copy = page.form.fields;
  const errors: Partial<Record<Detail, string>> = {};
  if (!values.firstName.trim()) errors.firstName = copy.firstName.error;
  if (!values.email.trim()) errors.email = copy.email.error;
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = copy.email.invalid;
  if (!values.phone.trim()) errors.phone = copy.phone.error;
  else if (values.phone.replace(/\D/g, "").length < 8) errors.phone = copy.phone.invalid;
  return errors;
}

/** Each control's own type and autofill. */
const KIND: Record<Detail, { type?: string; autoComplete: string; inputMode?: "tel" | "email" }> = {
  firstName: { type: "text", autoComplete: "given-name" },
  lastName: { type: "text", autoComplete: "family-name" },
  email: { type: "email", autoComplete: "email", inputMode: "email" },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel" },
  message: { autoComplete: "off" },
};

/** The "* Required" key, then the five details in rounded boxes. */
export function DetailFields({
  id,
  values,
  errors,
  onChange,
}: {
  id: string;
  values: Details;
  errors: Partial<Record<string, string>>;
  onChange: (field: Detail, value: string) => void;
}) {
  const copy = page.form;
  const required = (field: Detail) => DETAILS.find((d) => d.field === field)?.required ?? false;

  const field = (name: Detail) => {
    const control = {
      id: `${id}-${name}`,
      className: `arrange-control ${name === "message" ? "fvp-textarea" : "fvp-input"} ct-box`,
      placeholder: copy.fields[name].placeholder,
      value: values[name],
      autoComplete: KIND[name].autoComplete,
      required: required(name),
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    };
    return (
      <div className="fvp-field" data-field={name} key={name}>
        <label htmlFor={`${id}-${name}`}>
          <span>
            {copy.fields[name].label}
            {required(name) ? (
              <span className="fvp-required" aria-hidden="true">
                {copy.requiredMark}
              </span>
            ) : null}
          </span>
          {required(name) ? null : <span className="fvp-tag">{copy.optional}</span>}
        </label>
        {name === "message" ? (
          <textarea {...control} onChange={(event) => onChange(name, event.target.value)} />
        ) : (
          <input
            {...control}
            type={KIND[name].type}
            inputMode={KIND[name].inputMode}
            onChange={(event) => onChange(name, event.target.value)}
          />
        )}
        {errors[name] ? (
          <p className="fvp-under">
            <span className="fvp-error" id={`${id}-${name}-error`}>
              {errors[name]}
            </span>
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <>
      {ROWS.map((row) =>
        row.length > 1 ? (
          <div className="fvp-pair" key={row.join()}>
            {row.map(field)}
          </div>
        ) : (
          field(row[0])
        ),
      )}
    </>
  );
}

/** Not for visitors: off screen, out of the tab order, unannounced. */
export function Honeypot({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="visually-hidden" aria-hidden="true">
      <label htmlFor={`${id}-company`}>Company</label>
      <input
        id={`${id}-company`}
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

/** Send, its error summary, then under a fine line what sending means and
    the privacy line. */
export function SendAndFoot({ sending, summary }: { sending: boolean; summary: string }) {
  const copy = page.form;
  return (
    <>
      <div className="fvp-submit">
        <button type="submit" className="session-request" aria-disabled={sending || undefined}>
          {sending ? copy.sending : copy.submit} <Arrow />
        </button>
        {/* Always present, so an error summary is announced. */}
        <p className="fvp-summary" role="alert">
          {summary}
        </p>
      </div>
      <div className="fvp-foot">
        <p className="fvp-note">{copy.note}</p>
        <p className="fvp-privacy">
          {copy.privacyLead}{" "}
          <a className="fvp-inline-link" {...linkProps(copy.privacy.href)}>
            {copy.privacy.label}
          </a>
        </p>
      </div>
    </>
  );
}

/** The confirmation, once the request is stored: what was sent, and a way
    to send another. */
export function SentView({
  heading,
  body,
  rows,
  onAgain,
}: {
  heading: string;
  body: ReactNode;
  rows: [string, string][];
  onAgain: () => void;
}) {
  const copy = page.form;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="fvp-sent" ref={ref} tabIndex={-1} role="status">
      {import.meta.env.DEV ? <p className="fvp-preview-tag">{copy.sent.localTag}</p> : null}
      <h3 className="fvp-sent-heading">{heading}</h3>
      <p>{body}</p>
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
      <button type="button" className="arrange-button arrange-button--outline" onClick={onAgain}>
        {copy.sent.again}
      </button>
    </div>
  );
}
