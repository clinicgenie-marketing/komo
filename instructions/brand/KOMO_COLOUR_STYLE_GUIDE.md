# KOMO Wellness | Colour Style Guide

**Direction:** Botanical Harmony  
**Design language:** Organic Experiential Luxury  
**Status:** Proposed website palette for implementation and visual approval  
**Supersedes:** Botanical Warmth colour proposal only; all other established design decisions remain unchanged.

## 1. Visual intent and references

The website should feel like an extension of KOMO's physical spa environment and product collection: warm, tactile, calm, sensorial and refined. Photography is the dominant visual element; colour supports it rather than competing with it.

Reference hierarchy:

1. `product/komo-series-expand.png`: official KOMO product range as supplied, including packaging and botanical material cues. Reference for the brand's secondary colour family.
2. `Screenshot 2026-12-02 at 10.59.49.png`: waterfall hero, natural light, basin, towel and foliage. Reference for atmospheric warmth and neutral surfaces.
3. `palette-ivory.css` and `palette-ivory-botanical-warmth.css`: existing preview implementation and prior colour direction. Reference for integration, not the final palette.

The values below are photograph-informed, visually refined digital colour proposals, not measured or certified official packaging/print specifications. Do not recolour product labels, logos or photography to force a match.

## 2. Core palette

| Colour | HEX | CSS token | Primary role |
|---|---|---|---|
| Deep Botanical Green | `#35463A` | `--olive` | Logo presentation, headings, navigation, primary CTA, active controls |
| Natural Ivory | `#F5EDE1` | `--ivory` | Main page canvas and transitional backgrounds |
| Soft Linen | `#FAF5EB` | `--soft-cream` | Light panels, cards, glass surfaces, text on dark surfaces |
| Natural Sand | `#DFD3BD` | `--sunlit-sand` | Warm supporting surfaces, first-visit section |
| Botanical Mist | `#D8DFD0` | `--sage` | Selected botanical surfaces, appointment section |
| Forest Charcoal | `#303B31` | `--charcoal` | Body text and footer |

## 3. Secondary product-inspired palette

| Colour | HEX | CSS token | Role |
|---|---|---|---|
| Eucalyptus | `#849581` | `--accent-eucalyptus` | Botanical details, product markers |
| Mineral Aqua | `#99BCB5` | `--accent-mineral` | Product details, selected interactive accents |
| Dusty Lavender | `#A39AA6` | `--accent-lavender` | Product details and restrained category accents |
| Natural Amber | `#B98658` | `--accent-amber` | Ingredient and product details |
| Botanical Olive | `#919677` | `--accent-botanical` | Botanical illustrations, decorative details |

Do not use these accents indiscriminately for section backgrounds, primary buttons, body text or functional indicators. Use the relevant existing verified product data to associate a marker with packaging; otherwise use neutral olive. Preserve original product assets and labels.

## 4. Soft category surfaces

These are provisional website design associations, not official product or treatment classifications. Use them only as restrained accents in the preview, not as new product claims, new category labels or full-width saturated colour blocks. Preserve existing photography-led treatment columns and mirror cards.

| Existing category | Surface token | HEX | Accent |
|---|---|---|---|
| Scalp Care | `--mist-eucalyptus` | `#E4E9DF` | Eucalyptus `#849581` |
| Deep Scalp Care | `--mist-mineral` | `#E0ECE8` | Mineral Aqua `#99BCB5` |
| Hair Care | `--mist-lavender` | `#EAE5EB` | Dusty Lavender `#A39AA6` |
| Scalp SPA | `--mist-amber` | `#EDE1D1` | Natural Amber `#B98658` |

Use Deep Botanical Green for text on all four surfaces. Apply only to existing small labels, supporting panels or restrained selection backgrounds where appropriate; do not create additional UI elements.

## 5. Supporting functional colours

| Token | HEX | Role |
|---|---|---|
| `--taupe`, `--stone` | `#B5A28B` | Decorative outlines, quiet dividers; not the sole functional boundary |
| `--water-ritual` | `#586B4D` | Water Ritual primary CTA hover layer |
| `--functional-line` | `#796A55` | Essential outlines on core light surfaces |
| `--focus-bronze` | `#795F45` | Visible keyboard focus on light surfaces |

The functional line is intentionally darker than the preceding Botanical Warmth proposal (`#897962`), which has only about 2.85:1 contrast on Natural Sand. The revised line achieves about 3.54:1 on that surface. These utility colours are digital implementation decisions, not additional official brand colours.

## 6. Colour hierarchy and distribution

Indicative distribution excluding photography and footer, not a pixel-coverage target:

- 75% warm neutral surfaces (35% ivory, 25% linen, 15% sand).
- 10% botanical surfaces (Botanical Mist).
- 10% deep green for hierarchy and interactions.
- 5% product-inspired accents collectively.

Avoid dominant dark green section blocks, cool grey backgrounds, harsh white, vivid product accents, unnecessary gradients and repeated abrupt colour changes. Use natural tonal transitions that support the existing scroll narrative. Retain existing glass and botanical motifs; do not introduce them merely to meet a colour quota.

## 7. Homepage application

| Existing section | Preferred colour application |
|---|---|
| Header / navigation | Olive text and icons over hero; ivory open menu; mist accents; preserve transparent header behaviour |
| Hero / scroll stages | Original photography unchanged; olive copy where legible, charcoal supporting text, ivory fallback beneath imagery |
| What brings you in? | Ivory canvas; existing mirror shapes and translucent linen glass; neutral botanical details |
| Choose your session | Linen supporting surfaces; existing treatment photography and selected-state clarity; optional soft category accents |
| Your first visit | Natural Sand supporting background; linen glass/captions; existing cards and journey intact |
| A closer look at products | Ivory supporting canvas, linen glass hotspot panels, restrained packaging-inspired accents |
| Visit KOMO | Linen supporting canvas; Orchard Botanical Mist; Great World Natural Sand; outlet photography untouched |
| Arrange your visit | Botanical Mist background, linen form panel, ivory fields, functional borders |
| Reviews | Ivory canvas, botanical mist portrait backgrounds, decorative taupe details |
| Footer | Forest Charcoal with Soft Linen typography and suitable focus indicators |
| Other existing pages | Same semantic palette; adapt to context without changing information architecture |

Map to the actual component names and current section order found in the repository. This table assigns colours only, not layout or content changes. Do not restore a removed FAQ or other removed sections. Apply a light treatment to FAQs only if they already exist on a page.

## 8. Button system | Water Ritual

The selected primary CTA direction is B — Water Ritual. Use the established shape and typography unless a separate button-redesign task authorises changes.

- Resting primary: Deep Botanical Green `#35463A`, Soft Linen text `#FAF5EB`.
- Water layer: `#586B4D`; a gentle curved water surface rises from below, not a horizontal colour sweep. If already implemented, retain its timing and easing. Design reference for future implementation: 900–1200 ms, natural easing, minimal directional arrow movement, no perpetual animation.
- Secondary: transparent or existing translucent linen surface, olive text and outline on light backgrounds; inverse linen treatment where required on dark backgrounds.
- Tertiary: olive editorial text link with existing underline/line-draw interaction; linen on dark backgrounds.
- Focus: visible outline independent of hover; use bronze on light surfaces and a contrasting linen indicator on dark surfaces.
- Press/disabled states: retain current behaviour and distinguish disabled states without depending solely on hue.

Colour-only scope: recolour the Water Ritual layer if present, or define its token for future use. Do not build or replace hover animation, change CTA shapes or modify link targets as part of the palette update. Preserve arrow direction appropriate to the existing action.

## 9. Glass, illustration and photography

- Glass: use Soft Linen as the tint, preserving current opacity, blur, mask and shape unless a local contrast correction is necessary. Retain reflection/glare animation.
- Illustrations: Botanical Olive or Eucalyptus for decorative leaf linework, olive for meaningful icons. Retain exact existing paths and line weights.
- Product hotspots: olive or a verified product-specific accent, existing angular connector and dot retained, legible text on linen glass.
- Photography: never modify image files, filters, grading, crops, positions, masks, asset URLs, brand marks or product packaging. Existing UI overlay tints may be adjusted only as necessary for colour harmony and legibility.

## 10. Accessibility and QA

Use WCAG 2.2 AA contrast targets: at least 4.5:1 for normal text, 3:1 for qualifying large text and essential non-text UI boundaries/icons. Evaluate actual adjacent colours and composited image/transparent surfaces, not just raw tokens. Ensure keyboard focus is clearly visible; verify meaningful selected and error states are not conveyed by colour alone. Retain existing semantic error/success/warning colours unless a specific accessibility correction is necessary.

Representative opaque colour pair calculations (sRGB relative luminance):

| Foreground / background | Contrast |
|---|---:|
| Soft Linen / Deep Botanical Green | 9.25:1 |
| Soft Linen / Water Ritual hover layer | 5.33:1 |
| Forest Charcoal / Natural Ivory | 10.07:1 |
| Deep Botanical Green / Natural Sand | 6.79:1 |
| Deep Botanical Green / Botanical Mist | 7.37:1 |
| Functional Line / Natural Sand | 3.54:1 |
| Deep Botanical Green / four category mist surfaces | 7.80–8.30:1 |

These are calculated token pairs, not results of a live website audit. Recheck glass, hero, focus, hover, active, disabled and responsive states in the application.

## 11. Scope lock

This guide changes colour direction only. Preserve the approved homepage, bilingual content, typography, spacing, sizing, component shapes, navigation, icon artwork, photographs, scroll choreography, steam transition, mirror-reflection transition, session expansion, care journey, product hotspots, outlet interactions, review interactions and booking flow. Keep the default palette and production deployment unchanged until visual approval. See `KOMO_CLAUDE_COLOUR_UPDATE.md` for the implementation procedure.
