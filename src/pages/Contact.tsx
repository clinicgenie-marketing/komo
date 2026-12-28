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
 * ONE FORM (the owner, 28 December 2026): the booking form
 * (src/sections/contact/BookingForm.tsx), with what MASE needs to book. The
 * simple five-detail form it was compared with is gone.
 *
 * Arrival: links across the site may choose the outlet (?outlet=holland),
 * a treatment (its name at the start of ?message=) or "Help me choose"
 * (?service=help); BookingForm reads them. /contact/#visit-form opens the
 * form.
 *
 * Copy, fields and links: src/content/contactPage.ts. Links to pages that
 * are not built yet render as plain text (src/content/routes.ts). Styles:
 * the form's, shared with /first-visit/ (src/styles/first-visit-page.css).
 * ------------------------------------------------------------------------- */
import { SocialLinks } from "@/components/SocialLinks";
import { useEffect, useLayoutEffect, useRef } from "react";
import { BookingForm } from "@/sections/contact/BookingForm";
import { LazyMotion, domAnimation } from "motion/react";
import { Arrow } from "@/components/Arrow";
import { PageHero } from "@/components/PageHero";
import {
  contactGuide as guide,
  contactPage as page,
  type ContactGuideLink,
} from "@/content/contactPage";
import { tr } from "@/content/i18n";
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
            <BookingForm />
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
