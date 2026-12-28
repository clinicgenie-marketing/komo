# KOMO Wellness | Colour Style Guide

**Direction:** Official KOMO brand colours (aligned 9 December 2026)  
**Design language:** Organic Experiential Luxury  
**Status:** Implemented in `src/styles/palette-ivory.css` (the live palette)  
**Supersedes:** the photograph-informed Botanical Harmony values (2 December 2026) and the 8 December photo-sampled heading and selection colours. All other established design decisions remain unchanged.

## 0. The official KOMO colour kit (28 December 2026): the live palette

The owner received KOMO's official colour kit and chose "Match, keep brown": the site's greens and its stone moved to the kit; the brown body copy stays. This replaces the eight colours of 21 December 2026. It is on **every page** (English and Chinese) through `src/styles/palette-komo8.css` (`<html data-colours="komo8">` in each page's HTML). The sections below describe the earlier colours, which this palette re-points.

**Temporary, for review:** a faint dot centred under the footer's last line (`ColourSwitch` in `src/sections/Footer.tsx`, styles at the end of `src/index.css`) swaps to the earlier colours and back, remembered in the browser (`src/lib/colours.ts`; also `?colours=current` / `?colours=komo8`). Remove all three for the final version.

| Colour | HEX | In the kit | Website role | Tokens it takes over |
|---|---|---|---|---|
| Cream (奶白) | `#FDF8EE` | Yes | Page canvas, panels, text on dark | `--ivory`, `--warm-ivory`, `--soft-cream`, `--cream` |
| KOMO Green (KOMO 绿) | `#D5DCC8` | Yes | Botanical surfaces, selected states | `--sage`, `--sage-soft`, `--leaf-lime` |
| KOMO Green at half strength over Cream | 50% mix | A tint of two kit colours | Soft supporting surfaces (KOMO in the press, open questions, Still deciding?) | `--sunlit-sand`, `--color-muted` |
| Deep Green (深绿) | `#64715D` | Yes | h2s, h4s, primary buttons, eyebrows, icons, organic and functional lines | `--water-ritual` (h2), `--h4-ink`, `--btn-fill`, `--eyebrow-ink`, `--functional-line`, `--accent-eucalyptus`, `--accent-botanical`, `--taupe` |
| Darkest Green | `#263F31` | Yes (supporting) | Navigation, deep ink, footer, dark sections, button hover | `--green`, `--olive`, `--footer-green`, `--btn-water` |
| Dark Earth Brown | `#422B20` | No: kept by the owner | Body copy, h3s, supporting text, keyboard focus | `--body-text`, `--charcoal`, `--h3-ink`, `--focus-bronze` |
| Muted Gold | `#E0C58F` | No | Not in use | `--accent-amber` |

Also in the kit: White `#FFFFFF`, Grey `#B2B9AE` (too pale for text on cream, 1.9:1) and Light Grey `#EFEFEF` (tried for the soft surfaces; it reads cold and bluish beside the cream). **Never use the kit's pink `#F5D6D8` or blue `#A9D4D4`** (the owner, 28 December 2026).

Contrast on Cream: Earth 12.4:1, Darkest Green 10.8:1, Deep Green 4.9:1; cream on a Deep Green button 4.9:1. Deep Green is under 4.5:1 on KOMO Green and on its tint, so small text there takes Earth or the Darkest Green. Opacity, gradients and glass may use these colours; photography, logo and packaging stay as they are, and WhatsApp, Google and review-star colours remain third-party exceptions.

## 1. Sources

Colour values are the client-supplied extractions from KOMO's own documents. Retain them exactly: do not round, merge neighbouring shades, or substitute nearest values.

- **BO**: KOMO Brand Overview, April 2026
- **TM**: KOMO Treatment Menu, 2026

These are the previously reported extractions; they are not yet confirmed against a headquarters visual identity manual. Do not recolour logos, product packaging or photography to match them.

## 2. Core palette (website tokens)

| Colour | HEX | CSS token | Role | Source |
|---|---|---|---|---|
| Deep Forest Green | `#273F31` | `--olive`, `--green`, `--footer-green` | Headings, navigation, primary CTA, icons, lines, footer | BO pp. 5, 17 |
| Warm Cream | `#FDF8EE` | `--ivory`, `--warm-ivory` | Main page canvas | BO pp. 2–7 |
| (embedded) | `#FEFDF9` | `--soft-cream`, `--cream` | Panels, cards, glass tint, text on dark | BO embedded |
| Earth Brown | `#6E5A4A` | `--body-text`, `--h3-ink`, `--eyebrow-ink`, `--functional-line`, `--focus-bronze` | Body text, h3s, eyebrows, essential outlines, keyboard focus | BO pp. 4, 6, 11 |
| Olive Green | `#5F6E5C` | `--h2-ink` (via `--water-ritual`), `--h4-ink` | h2s, h4s, Water Ritual CTA layer | TM |
| Pale Sage | `#D5DCC9` | `--sage`, `--sage-soft` | Botanical surfaces | BO pp. 3, 15 |
| Light Botanical Green | `#D3DCCA` | `--leaf-lime` (`--selected-ink`) | Selected states, secondary button hover fill | TM pp. 7, 13, 19, 27, 35 |
| Charcoal | `#38383A` | `--charcoal` | Supporting text; body text on Natural Sand | TM |
| Pale Grey Green | `#E8EBE4` | `--color-muted`, `--color-secondary`, `--color-accent` | UI-component panels | TM |

## 3. Accents

| Colour | HEX | CSS token | Role | Source |
|---|---|---|---|---|
| Grey Sage | `#8E938B` | `--accent-botanical` | Botanical linework (decorative only, 3.0:1) | BO p. 13 |
| Muted Olive | `#7A8477` | `--accent-eucalyptus` | Dividers, ticket lines, product markers | TM |
| Mineral Aqua | `#99BCB5` | `--accent-mineral` | Product details (packaging-led, kept) | — |
| Dusty Lavender | `#A39AA6` | `--accent-lavender` | Product details (packaging-led, kept) | — |
| Natural Amber | `#B98658` | `--accent-amber` | Product details (packaging-led, kept) | — |

Other official extractions (Sage Green `#B2B9AE`, Botanical Green `#4C7E6B`, Off-White `#F9F9F7`, Soft Neutral Green `#EAEBE4` and the remaining embedded values) are available references but not currently assigned. Sage Green as a section background passes AA only with Deep Forest Green or Charcoal text; Botanical Green is 4.40:1 on Warm Cream, so use it only for large text or graphics.

**Kept without an official equivalent:** Natural Sand `#DFD3BD` (`--sunlit-sand`), Taupe `#B5A28B` (`--taupe`, `--stone`). The product-range photograph's own backdrop `#F0E5D6` is photography, not palette, and stays wherever it meets that photograph.

## 4. Soft category surfaces

These are provisional website design associations, not official product or treatment classifications. Use them only as restrained accents in the preview, not as new product claims, new category labels or full-width saturated colour blocks. Preserve existing photography-led treatment columns and mirror cards.

| Existing category | Surface token | HEX | Accent |
|---|---|---|---|
| Scalp Care | `--mist-eucalyptus` | `#E4E9DF` | Eucalyptus `#849581` |
| Deep Scalp Care | `--mist-mineral` | `#E0ECE8` | Mineral Aqua `#99BCB5` |
| Hair Care | `--mist-lavender` | `#EAE5EB` | Dusty Lavender `#A39AA6` |
| Scalp SPA | `--mist-amber` | `#EDE1D1` | Natural Amber `#B98658` |

Use Deep Forest Green for text on all four surfaces. Apply only to existing small labels, supporting panels or restrained selection backgrounds where appropriate; do not create additional UI elements.

## 5. Supporting functional colours

| Token | HEX | Role |
|---|---|---|
| `--taupe`, `--stone` | `#B5A28B` | Decorative outlines, quiet dividers; not the sole functional boundary |
| `--water-ritual` | `#5F6E5C` | Water Ritual primary CTA hover layer (Olive Green) |
| `--functional-line` | `#6E5A4A` | Essential outlines on light surfaces (Earth Brown), 4.4:1 or more on every light surface |
| `--focus-bronze` | `#6E5A4A` | Visible keyboard focus on light surfaces (Earth Brown) |

WhatsApp, Google and review-star colours are third-party functional colours and stay as they are.

## 6. Colour hierarchy and distribution

Indicative distribution excluding photography and footer, not a pixel-coverage target:

- 75% warm neutral surfaces (35% ivory, 25% linen, 15% sand).
- 10% botanical surfaces (Pale Sage).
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
| Visit KOMO | `#FEFDF9` supporting canvas; Orchard Pale Sage; Great World Natural Sand; outlet photography untouched |
| Arrange your visit | Pale Sage background, `#FEFDF9` form panel, ivory fields, functional borders |
| Reviews | Ivory canvas, botanical mist portrait backgrounds, decorative taupe details |
| Footer | Deep Forest Green with `#FEFDF9` typography and suitable focus indicators |
| Other existing pages | Same semantic palette; adapt to context without changing information architecture |

Map to the actual component names and current section order found in the repository. This table assigns colours only, not layout or content changes. Do not restore a removed FAQ or other removed sections. Apply a light treatment to FAQs only if they already exist on a page.

## 8. Button system | Water Ritual

The selected primary CTA direction is B — Water Ritual. Use the established shape and typography unless a separate button-redesign task authorises changes.

- Resting primary: Deep Forest Green `#273F31`, `#FEFDF9` text.
- Water layer: Olive Green `#5F6E5C`; a gentle curved water surface rises from below, not a horizontal colour sweep. If already implemented, retain its timing and easing. Design reference for future implementation: 900–1200 ms, natural easing, minimal directional arrow movement, no perpetual animation.
- Secondary: transparent or existing translucent linen surface, olive text and outline on light backgrounds; inverse linen treatment where required on dark backgrounds.
- Tertiary: olive editorial text link with existing underline/line-draw interaction; linen on dark backgrounds.
- Focus: visible outline independent of hover; use bronze on light surfaces and a contrasting linen indicator on dark surfaces.
- Press/disabled states: retain current behaviour and distinguish disabled states without depending solely on hue.

Colour-only scope: recolour the Water Ritual layer if present, or define its token for future use. Do not build or replace hover animation, change CTA shapes or modify link targets as part of the palette update. Preserve arrow direction appropriate to the existing action.

## 9. Glass, illustration and photography

- Glass: use `#FEFDF9` (`--soft-cream`) as the tint, preserving current opacity, blur, mask and shape unless a local contrast correction is necessary. Retain reflection/glare animation.
- Illustrations: Botanical Olive or Eucalyptus for decorative leaf linework, olive for meaningful icons. Retain exact existing paths and line weights.
- Product hotspots: olive or a verified product-specific accent, existing angular connector and dot retained, legible text on linen glass.
- Photography: never modify image files, filters, grading, crops, positions, masks, asset URLs, brand marks or product packaging. Existing UI overlay tints may be adjusted only as necessary for colour harmony and legibility.

## 10. Accessibility and QA

Use WCAG 2.2 AA contrast targets: at least 4.5:1 for normal text, 3:1 for qualifying large text and essential non-text UI boundaries/icons. Evaluate actual adjacent colours and composited image/transparent surfaces, not just raw tokens. Ensure keyboard focus is clearly visible; verify meaningful selected and error states are not conveyed by colour alone. Retain existing semantic error/success/warning colours unless a specific accessibility correction is necessary.

Representative opaque colour pair calculations (sRGB relative luminance):

| Foreground / background | Contrast |
|---|---:|
| `#FEFDF9` / Deep Forest Green | 11.20:1 |
| Warm Cream / Olive Green (Water Ritual layer) | 5.12:1 |
| Deep Forest Green / Warm Cream | 10.77:1 |
| Earth Brown / Warm Cream | 6.15:1 |
| Earth Brown / Pale Sage | 4.62:1 |
| Earth Brown / Natural Sand | 4.40:1 (fails; Sand surfaces use Charcoal 7.91:1 and Deep Forest Green 7.71:1) |
| Olive Green / Warm Cream | 5.12:1 |
| Olive Green / Pale Sage | 3.85:1 (large text only; h2s on Pale Sage use Earth Brown) |
| Deep Forest Green / Light Botanical Green | 8.07:1 |

These are calculated token pairs, not results of a live website audit. Recheck glass, hero, focus, hover, active, disabled and responsive states in the application.

## 11. Scope lock

This guide changes colour direction only. Preserve the approved homepage, bilingual content, typography, spacing, sizing, component shapes, navigation, icon artwork, photographs, scroll choreography, steam transition, mirror-reflection transition, session expansion, care journey, product hotspots, outlet interactions, review interactions and booking flow. Keep the default palette and production deployment unchanged until visual approval. See `KOMO_CLAUDE_COLOUR_UPDATE.md` for the implementation procedure.
