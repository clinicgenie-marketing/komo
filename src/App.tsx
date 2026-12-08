import { useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import { Hero } from "@/sections/Hero";
import { Concerns } from "@/sections/Concerns";
import { SessionsAndRange } from "@/sections/SessionsAndRange";
import { CareJourney } from "@/sections/CareJourney";
import { Outlets } from "@/sections/Outlets";
import { Reviews } from "@/sections/Reviews";
import { OrchardTrials } from "@/sections/OrchardTrials";
import { SiteFooter } from "@/sections/Footer";
// 00 Header: shared with the other pages (src/sections/SiteHeader.tsx).
import { SiteHeader } from "@/sections/SiteHeader";

export default function App() {
  useEffect(() => {
    document.title = "KOMO Singapore | Scalp Care, Hair Care & Head Spa";
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content =
      "Explore KOMO scalp care, waterfall head spa and moisturising hair care in Singapore. Compare your options and enquire about your first visit.";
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
      <main id="main">
        <Hero />
        <Concerns />
        <SessionsAndRange />
        <CareJourney />
        <Outlets />
        <Reviews />
        {/* The page's close. It replaces The Final Ritual
            (src/sections/FinalRitual.tsx, kept but no longer mounted). */}
        <OrchardTrials />
      </main>
      <SiteFooter />
    </LazyMotion>
  );
}
