/**
 * KOMO media pipeline: which images get responsive derivatives, and how.
 * Run `pnpm media` after adding or replacing a photograph. Full guide:
 * docs/reports/KOMO_MEDIA_OPTIMISATION.md.
 *
 * Originals in public/ are never modified. Derivatives go to public/media/
 * with a content hash in the name (safe to cache forever) and are listed in
 * src/content/media.json, which the site reads through src/lib/media.ts.
 */

/**
 * Quality profiles. WebP quality is tuned per kind of photograph rather than
 * one setting for everything: faces, hair and water keep fine texture;
 * product labels keep crisp lettering (higher quality, sharp-YUV
 * chroma subsampling); everything
 * else can go a little lower without visible loss.
 */
export const profiles = {
  // Full-bleed hero frames: skin, individual hair strands, water and foam.
  hero: {
    widths: [768, 1024, 1440, 1920, 2560],
    webp: { quality: 88, effort: 6, smartSubsample: true },
  },
  // Product photography: label text and packaging must stay readable.
  product: {
    widths: [768, 1024, 1440, 1920, 2560],
    webp: { quality: 88, effort: 6, smartSubsample: true },
  },
  // Section photography shown full-bleed (treatment scenes, outlets).
  scene: {
    widths: [480, 768, 1024, 1440, 1920],
    webp: { quality: 82, effort: 6, smartSubsample: true },
  },
  // Small square thumbnails (Hero 3's scalp concern close-ups, about 112px
  // drawn: 1x, 2x and 3x), plus 560 and 880 for the photograph filling its
  // card on hover (about 420px drawn).
  thumb: {
    widths: [128, 224, 336, 560, 880],
    webp: { quality: 82, effort: 6, smartSubsample: true },
  },
  // A soft, frosted ground drawn larger than its own pixels (The Final
  // Ritual and footer): one full-size copy at near-lossless quality, so its
  // smooth tones never break into blocks when enlarged.
  ground: { widths: [1672], webp: { quality: 96, effort: 6, smartSubsample: true } },
  // Photography shown at card or column size.
  card: { widths: [480, 768, 1024, 1440], webp: { quality: 82, effort: 6, smartSubsample: true } },
};

/**
 * Sources, as the site references them (paths under public/). Widths larger
 * than the original are skipped; the original width is always included as
 * the top candidate when it is smaller than the profile's largest width.
 * `preload` writes a <link rel="preload"> for the first screen into
 * index.html (only the opening hero frame should have it).
 */
export const sources = [
  // 01 The opening banner: its first slide is the first screen (LCP). `sizes`
  // is the same as that photograph's own in src/sections/HeroBanner.tsx.
  {
    src: "/images/scenes/home-hero-wash.jpg",
    profile: "hero",
    preload: { sizes: "(max-width: 760px) 150vw, (max-width: 1100px) 130vw, 82vw" },
  },
  { src: "/images/scenes/home-hero-waterfall.jpg", profile: "scene" },
  // The earlier full-screen opening's three (Hero.tsx, kept, not in use).
  { src: "/images/placeholders/hero-1.jpg", profile: "hero" },
  { src: "/images/placeholders/hero-2.jpg", profile: "hero" },
  { src: "/images/placeholders/hero-3.jpg", profile: "hero" },

  // 02 Treatments (arches) and 03 sessions (the same photographs full-bleed).
  { src: "/images/scenes/scalp-care-treatment.png", profile: "scene" },
  { src: "/images/scenes/deep-scalp-care.png", profile: "scene" },
  { src: "/images/scenes/head-massage.jpg", profile: "scene" },
  { src: "/images/scenes/meridian-gua-sha.jpg", profile: "scene" },

  // 02 What brings you in?: the frosted botanical ground behind the gallery.
  { src: "/images/home/treatment-bg-1.png", profile: "scene" },

  // 08 The Final Ritual and the footer: their one shared botanical ground.
  { src: "/images/home/treatment-bg-3.png", profile: "ground" },

  // Soft leaf grounds behind sections on the inner pages
  // (src/components/LeafGround.tsx).
  { src: "/images/backgrounds/leaf-ground-03.png", profile: "ground" },
  // leaf-ground-03 retoned as 07 below, for the homepage's concerns (the
  // owner, 11 December 2026).
  { src: "/images/backgrounds/leaf-ground-03-komo.png", profile: "ground" },
  { src: "/images/backgrounds/leaf-ground-07.png", profile: "ground" },
  // leaf-ground-07 retoned from yellow-green to the greens of the official
  // KOMO leaves (the owner, 11 December 2026): a gradient map, ivory ground
  // kept, leaves to the deep greens of the bowls still life.
  { src: "/images/backgrounds/leaf-ground-07-komo.png", profile: "ground" },
  { src: "/images/backgrounds/leaf-ground-08.png", profile: "ground" },
  // leaf-ground-08 retoned the same way, for the About hero and the
  // homepage's concerns (the owner, 11 December 2026).
  { src: "/images/backgrounds/leaf-ground-08-komo.png", profile: "ground" },
  // First Visit, Section 02 (The Botanical Sanctuary): the section's ground.
  { src: "/images/backgrounds/leaf-ground-09.png", profile: "ground" },

  // Products & Ingredients: the soft leaf ground behind the bottle scene.
  { src: "/images/product/ivory-botanical-leaf-ground.png", profile: "ground" },

  // 02 Treatments: still of the looping wall film (its poster).
  { src: "/videos/treatments-wall.jpg", profile: "scene" },

  // 04 Product range.
  { src: "/images/product/komo-series-expand.png", profile: "product" },

  // 01 Hero 3 scalp concern close-ups (small square thumbnails).
  { src: "/images/concerns/oily-itchy-scalp.jpg", profile: "thumb" },
  { src: "/images/concerns/dry-flaking-scalp.jpg", profile: "thumb" },
  { src: "/images/concerns/thinning-parting.jpg", profile: "thumb" },

  // KOMO in the press: one tall image per publication (the owner's
  // magazine images, 21 December 2026), drawn about 160px wide.
  { src: "/images/press/press-harpers-bazaar.jpg", profile: "thumb" },
  { src: "/images/press/press-vogue.jpg", profile: "thumb" },
  { src: "/images/press/press-grazia.jpg", profile: "thumb" },
  { src: "/images/press/press-womens-weekly.jpg", profile: "thumb" },
  // /about/ Scalp imaging: the two circular details (square crops of the
  // scanning photograph: src/content/images.ts).
  { src: "/images/about/lens-monitor.png", profile: "thumb" },
  { src: "/images/about/lens-camera.png", profile: "thumb" },
  // /about/ the two botanical still lifes on the cream (cut-outs with a
  // transparent ground: src/content/images.ts).
  // /about/ Our people: the team photograph, from edge to edge of the screen.
  { src: "/images/about/team.jpg", profile: "scene" },
  { src: "/images/about/botanical-beaker.png", profile: "card" },
  { src: "/images/about/botanical-bowls.png", profile: "thumb" },
  // The homepage product range's corner: a bunch of leaves (generated 11
  // December 2026 at the owner's request; trimmed and turned over so its
  // stems point up-left).
  { src: "/images/about/botanical-leaves.png", profile: "card" },

  // 05 Care Journey: the Scanning and Imaging steps.
  { src: "/images/scenes/scalp-consultation-male.jpg", profile: "scene" },
  // Waterfall and Moisturising Cuticle: their own consultation photographs
  // (the owner, 23 December 2026).
  { src: "/images/scenes/scalp-consultation-waterfall.jpg", profile: "scene" },
  { src: "/images/scenes/scalp-consultation-cuticle.jpg", profile: "scene" },
  { src: "/images/scenes/time-discussion-waterfall.jpg", profile: "scene" },
  { src: "/images/scenes/time-discussion-cuticle.jpg", profile: "scene" },
  { src: "/images/scenes/time-discussion-signature.jpg", profile: "scene" },
  { src: "/images/scenes/scalp-consultation-moisturising.jpg", profile: "scene" },
  { src: "/images/scenes/scalp-analysis-workstation.png", profile: "card" },

  // 02 What brings you to KOMO?: the Oil balance and Hair changes concerns,
  // and the Waterfall service on the Relaxation tab.
  { src: "/images/scenes/problem-oily-roots.jpg", profile: "scene" },
  { src: "/images/scenes/problem-oily-roots-green.jpg", profile: "scene" },
  { src: "/images/scenes/problem-flaky-scalp.jpg", profile: "scene" },
  { src: "/images/scenes/problem-parting.jpg", profile: "scene" },
  { src: "/images/scenes/problem-dry-ends.jpg", profile: "scene" },
  { src: "/images/scenes/concern-oil-balance.jpg", profile: "scene" },
  { src: "/images/scenes/concern-hair-changes.jpg", profile: "scene" },
  { src: "/images/scenes/concern-sensitivity.jpg", profile: "scene" },
  { src: "/images/scenes/concern-greying.jpg", profile: "scene" },
  { src: "/images/scenes/concern-relaxation-waterfall.jpg", profile: "scene" },

  // The treatment pages' conversation; /first-visit/ Before your first visit.
  { src: "/images/scenes/considered-care-products.jpg", profile: "scene" },
  { src: "/images/first-visit/scalp-care-chair.jpg", profile: "scene" },

  // The Signature treatment page's hero.
  { src: "/images/scenes/signature-hero.jpg", profile: "hero" },

  // The Signature page's essence bottles, from KOMO's own website (the
  // owner, 18 December 2026; 598x400, the best supplied so far).
  { src: "/images/scenes/signature-essences.jpg", profile: "scene" },

  // The Advanced Scalp Care page's hero (the owner, 18 December 2026).
  { src: "/images/scenes/advanced-hero.jpg", profile: "hero" },
  // The owner, 21 December 2026: Advanced's ampoules and gua sha; the six
  // 100 ml scalp essences (Products & Ingredients' opening).
  { src: "/images/scenes/advanced-ampoules-gua-sha.jpg", profile: "scene" },
  { src: "/images/scenes/scalp-essences-100ml.jpg", profile: "hero" },
  { src: "/images/scenes/scalp-essences-100ml-close.jpg", profile: "scene" },

  // The Waterfall treatment page's hero.
  { src: "/images/scenes/waterfall-hero.jpg", profile: "hero" },
  { src: "/images/scenes/waterfall-closeup.jpg", profile: "scene" },

  // 05 Care Journey: its six wide stage photographs, drawn up to 135vw.
  // The KOMO experience, one upright photograph per step.
  { src: "/images/scenes/process-consultation.jpg", profile: "scene" },
  { src: "/images/scenes/process-analysis.jpg", profile: "scene" },
  { src: "/images/scenes/process-plan.jpg", profile: "scene" },
  { src: "/images/scenes/process-treatment.jpg", profile: "scene" },
  { src: "/images/scenes/process-service.jpg", profile: "scene" },
  { src: "/images/scenes/process-follow-up.jpg", profile: "scene" },
  // The homepage's two photographs beside words (HomeGuide.tsx).
  { src: "/images/scenes/scalp-report-wide.jpg", profile: "scene" },
  { src: "/images/scenes/basin-head-massage.jpg", profile: "scene" },
  { src: "/images/scenes/first-look-scanning.jpg", profile: "hero" },
  { src: "/images/scenes/first-look-imaging.jpg", profile: "hero" },
  // The first visit trials' three circles (31 December 2026).
  { src: "/images/scenes/first-visit-waterfall.jpg", profile: "scene" },
  { src: "/images/scenes/first-visit-advanced.jpg", profile: "scene" },
  { src: "/images/scenes/first-visit-moisturising-cuticle.jpg", profile: "scene" },
  { src: "/images/scenes/trial-moisturising-cuticle.jpg", profile: "scene" },
  { src: "/images/scenes/trial-moisturising-cuticle-thumb.jpg", profile: "scene" },
  // The Moisturising Cuticle page's hero: the same photograph, whole.
  { src: "/images/scenes/moisturising-cuticle-hero.jpg", profile: "scene" },
  { src: "/images/scenes/first-look-discussion.jpg", profile: "hero" },
  { src: "/images/scenes/first-look-cleansing.jpg", profile: "hero" },
  { src: "/images/scenes/first-look-massage.jpg", profile: "hero" },
  { src: "/images/scenes/first-look-care.jpg", profile: "hero" },

  // 05 Care Journey: the Basin step. Also /first-visit/'s hero (temporary),
  // drawn across most of the screen: the scene widths, up to 1920.
  { src: "/images/scenes/basin-shampoo.jpg", profile: "scene" },

  // /first-visit/ "Before you decide": the KOMO folder.
  { src: "/images/brand/komo-folder-cover.png", profile: "card" },

  // 06 Visit KOMO.
  { src: "/images/location/orchard/komo-orchard-storefront.jpg", profile: "scene" },
  // 06 Visit KOMO: the rest of the Orchard gallery.
  { src: "/images/location/orchard/komo-orchard-building-exterior.png", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-waiting-lounge.jpg", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-styling-floor.jpg", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-consultation-room.jpg", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-basin-room.jpg", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-private-room.jpg", profile: "scene" },
  { src: "/images/location/orchard/komo-orchard-vanity.jpg", profile: "scene" },
  // 06 Visit KOMO: each outlet's street map, shown beside its address.
  { src: "/images/location/orchard/komo-orchard-map.png", profile: "scene" },
  { src: "/images/location/holland-village/komo-holland-village-map.png", profile: "scene" },
  { src: "/images/location/great-world/komo-great-world-map.png", profile: "scene" },
  // Outlet pages, "Getting here": each outlet's arrival map, drawn from
  // street data (scripts/arrival-maps.py).
  { src: "/images/location/orchard/komo-orchard-arrival-map.png", profile: "scene" },
  {
    src: "/images/location/holland-village/komo-holland-village-arrival-map.png",
    profile: "scene",
  },

  // 06 Visit KOMO and the /locations/ card: the Holland Village outlet.
  { src: "/images/location/holland-village/komo-holland-village-storefront.jpg", profile: "scene" },
  // 06 Visit KOMO: the rest of the Holland Village gallery.
  {
    src: "/images/location/holland-village/komo-holland-village-building-exterior.jpg",
    profile: "scene",
  },
  { src: "/images/location/holland-village/komo-holland-village-reception.jpg", profile: "scene" },
  {
    src: "/images/location/holland-village/komo-holland-village-waiting-lounge.jpg",
    profile: "scene",
  },
  {
    src: "/images/location/holland-village/komo-holland-village-styling-floor.jpg",
    profile: "scene",
  },
  {
    src: "/images/location/holland-village/komo-holland-village-consultation-room.jpg",
    profile: "scene",
  },
  { src: "/images/location/holland-village/komo-holland-village-basin-room.jpg", profile: "scene" },
  {
    src: "/images/location/holland-village/komo-holland-village-private-room.jpg",
    profile: "scene",
  },

  // 06 Visit KOMO and the /locations/ card: Great World (coming soon).
  {
    src: "/images/location/great-world/komo-great-world-building-exterior.png",
    profile: "scene",
  },
  // First Visit, How do I book? (supplied 18 December 2026).
  { src: "/images/first-visit/basin-hair-wash.jpg", profile: "scene" },
  { src: "/images/about/orchard-storefront-wide.jpg", profile: "hero" },
  { src: "/images/about/scalp-care-drops.jpg", profile: "scene" },
  { src: "/images/about/philosophy-hair.jpg", profile: "scene" },
  { src: "/images/about/komo-team.jpg", profile: "hero" },
  // Signature and Advanced, Your session step by step: a photograph per step
  // (the owner, 22 December 2026), and Advanced's conversation photograph.
  { src: "/images/steps/advanced/advanced-ampoule-application.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-conditioning.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-conversation.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-double-cleanse.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-finishing-touch.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-gentle-blow-dry.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-head-massage.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-scalp-acupressure.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-scalp-essence.jpg", profile: "scene" },
  { src: "/images/steps/advanced/advanced-scalp-gua-sha.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-conditioning.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-double-cleanse.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-finishing-touch.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-gentle-blow-dry.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-head-massage.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-scalp-acupressure.jpg", profile: "scene" },
  { src: "/images/steps/signature/signature-scalp-essence.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-aromatherapy.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-scalp-acupressure.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-double-cleanse.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-waterfall-massage.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-warm-steam.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-gentle-blow-dry.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-head-massage.jpg", profile: "scene" },
  { src: "/images/steps/waterfall/waterfall-finishing-touch.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-scalp-acupressure.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-double-cleanse.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-moisturising-lengths.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-warm-steam.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-gentle-blow-dry.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-head-massage.jpg", profile: "scene" },
  { src: "/images/steps/cuticle/cuticle-finishing-touch.jpg", profile: "scene" },
];
