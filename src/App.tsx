import { useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { HeroBanner } from "@/sections/HeroBanner";
import { Concerns } from "@/sections/Concerns";
import { SessionsAndRange } from "@/sections/SessionsAndRange";
import { CareJourney } from "@/sections/CareJourney";
import { Outlets } from "@/sections/Outlets";
import { LocationReviews } from "@/sections/LocationReviews";
import { FindKomo } from "@/sections/FindKomo";
import { MediaMentions } from "@/sections/MediaMentions";
import { OrchardTrials } from "@/sections/OrchardTrials";
import { FinalRitual } from "@/sections/FinalRitual";
import { SiteFooter } from "@/sections/Footer";
import { aboutPage } from "@/content/aboutPage";
import { ScalpAndAppointment } from "@/sections/HomeGuide";
import { ProductMatrix } from "@/sections/ProductMatrix";
import { PHASE1_HOME, home } from "@/content/home";
import "@/styles/home.css";
// 00 Header: shared with the other pages (src/sections/SiteHeader.tsx).
import { SiteHeader } from "@/sections/SiteHeader";
import { ui } from "@/content/ui";

export default function App() {
  useEffect(() => {
    document.title = ui.homeTitle;
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = ui.homeDescription;
  }, []);

  // Arriving from another page at a section ("/#arrange-your-visit"): the
  // pinned sections only take their full height once they are set up, so the
  // browser's own jump lands short. Go there again once the page has settled.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const timers = [window.setTimeout(go, 400), window.setTimeout(go, 1200)];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    // Motion's lighter build: only the animation features the header and
    // Section 05 use (no drag or layout animation code in the bundle).
    <LazyMotion features={domAnimation} strict>
      <SiteHeader />
      {/* Sections are built one at a time; see docs/homepage/KOMO_HOMEPAGE_BASELINE.md. */}
      {/* The order follows the Phase 1 field guide (18 December 2026, W01):
          on the English site the hero's steam gives way to the first visit
          cards (the owner, 18 December 2026), then Section 02. The Chinese
          site keeps its order (the cards after Sections 02 to 04). Words:
          content/home.ts. The guide's new sections are on the English site
          only. */}
      <main id="main">
        <HeroBanner />
        {/* The Orchard listing, KOMO in six markets, Choose your first visit
            and the first visit terms: the hero's "Compare first visits"
            lands here. */}
        {PHASE1_HOME ? <OrchardTrials closing={false} /> : null}
        {/* What have you noticed lately? */}
        <Concerns />
        {/* What's in the bottle? Chinese site: here, after Section 02. The
            English site: after the reviews (field guide order). */}
        {PHASE1_HOME ? null : <SessionsAndRange />}
        {PHASE1_HOME ? null : <OrchardTrials closing={false} />}
        {/* The KOMO experience (not in the guide; kept): the visit in six
            photographs, then the guide's words about it. */}
        <CareJourney />
        {/* A closer look at your scalp, At your appointment. */}
        {PHASE1_HOME ? <ScalpAndAppointment /> : null}
        {/* What guests say. */}
        {/* By outlet (the owner, 21 December 2026): the homepage first;
            the other pages keep their reviews until it is confirmed. */}
        <LocationReviews />
        {/* What's in the bottle?, after the reviews and before the press
            (field guide order; the owner, 20 December 2026). The concerns'
            "Explore" still zooms into its Section 03, wherever it sits. */}
        {PHASE1_HOME ? <ProductMatrix /> : null}
        {/* KOMO in the press: after guest feedback and products, before the
            outlets (field guide, trust page 86). */}
        <MediaMentions />
        {/* Find KOMO in Singapore: the section itself is unchanged; the
            English site gives it the guide's heading and line. */}
        {PHASE1_HOME ? <FindKomo anchor /> : <Outlets />}
        {/* Head office (24 December 2026): the homepage has no questions. */}
        {/* The page's close: Ready to visit KOMO? (the Chinese site keeps the
            About page's own invitation, the owner, 17 December 2026). */}
        <FinalRitual invitation={PHASE1_HOME ? home.ready : aboutPage.closing} />
        {/* Follow KOMO Singapore: after the enquiry action, beside the
            footer's links (field guide, trust page 88). */}
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
