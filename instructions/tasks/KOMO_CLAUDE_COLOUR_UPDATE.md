# Claude CLI | KOMO website colour update

## 1. Objective

Update the **existing** KOMO Wellness website to the proposed Botanical Harmony palette defined in `KOMO_COLOUR_STYLE_GUIDE.md`. This is a targeted colour-system revision, not a redesign or new website build. Treat the style guide as the colour source of truth and the actual repository as the source of truth for architecture and existing behaviour.

Use the hero screenshot and official product photograph if provided in the working directory. Do not require those images to be added to the application. The HEX values in the guide are sufficient for implementation. If the guide is absent, stop and report that dependency rather than inventing values.

## 2. Scope and safety

- Inspect the current repository, branch, dirty working tree, framework, CSS structure, global tokens, theme mechanism and existing preview stylesheet before editing. Preserve all unrelated user changes; never reset, stash or overwrite them. If an overlap cannot be safely reconciled, report it.
- Locate the existing `?palette=ivory` mechanism, `html[data-palette="ivory"]` selectors, stylesheet loading order and any palette toggle/persistence logic. The supplied original and Botanical Warmth CSS files are references; inspect the actual repo version, not assumed paths.
- Prefer updating the existing ivory preview in place, so `?palette=ivory` displays Botanical Harmony. Keep the default palette, route behaviour and existing preview mechanism intact. If the mechanism differs or is absent, add the smallest reversible, opt-in preview consistent with the existing architecture; report the chosen URL and approach.
- Do not push, deploy, publish, change production settings, switch the default palette or commit without separate authorisation. No new dependencies for a colour-only task.
- Preserve all layouts, dimensions, fonts, spacing, assets, copy, links, bilingual support, form functionality, mobile behaviour and interactions. No unrelated refactoring.

## 3. Audit before applying colour

Identify all colour sources affecting the preview: root tokens, component overrides, hard-coded HEX/RGB/HSL, inline styles, CSS modules, gradients, pseudo-elements, SVG fill/stroke, glass tints, shadows, borders, focus states and JS-driven colour transitions. Include responsive styles, menus, modals/lightboxes, forms, footer and pages beyond the homepage where the existing palette is applicable.

Do not perform blind global find/replace. Classify each occurrence by semantic role; the same old HEX may serve multiple different purposes. Exclude photos, SVG path geometry, logos, product packaging, third-party branding, functional status colours and unrelated code. Prefer scoped CSS overrides and existing token conventions over scattered literals.

## 4. Implement tokens

Merge the following values into the existing ivory-preview scope. Do not replace existing unrelated declarations. Adapt names only when the repo uses a different established convention, and preserve existing aliases so references do not break.

```css
html[data-palette="ivory"] {
  /* Core surfaces and typography */
  --ivory: #F5EDE1;
  --soft-cream: #FAF5EB;
  --olive: #35463A;
  --charcoal: #303B31;
  --sage: #D8DFD0;
  --sunlit-sand: #DFD3BD;

  /* Supporting colours */
  --taupe: #B5A28B;
  --stone: var(--taupe);
  --water-ritual: #586B4D;
  --functional-line: #796A55;
  --focus-bronze: #795F45;

  /* Product-inspired accents */
  --accent-eucalyptus: #849581;
  --accent-mineral: #99BCB5;
  --accent-lavender: #A39AA6;
  --accent-amber: #B98658;
  --accent-botanical: #919677;

  /* Provisional category surfaces */
  --mist-eucalyptus: #E4E9DF;
  --mist-mineral: #E0ECE8;
  --mist-lavender: #EAE5EB;
  --mist-amber: #EDE1D1;
}
```

If existing alpha colours are hard-coded, update their RGB channels while retaining existing opacity and effect geometry. Use the project's existing supported syntax; the following are reference channels, not instructions to globally change opacity:

| Token | RGB |
|---|---|
| Ivory | 245 237 225 |
| Linen | 250 245 235 |
| Olive | 53 70 58 |
| Charcoal | 48 59 49 |
| Mist | 216 223 208 |
| Sand | 223 211 189 |
| Taupe | 181 162 139 |

Example: previous `.arrange-veil` used a sage tint at 0.8 opacity; preserve that opacity if still appropriate, updating to `rgb(216 223 208 / 0.8)`. For existing cream glass at 0.94 opacity, use `rgb(250 245 235 / 0.94)`. Review nested `.tone-dark` token overrides so they do not retain stale colour values. Do not flatten all sections into one colour or inadvertently make footer text dark on dark.

## 5. Apply by component and section

Use the style guide's section mapping. The following selectors are observed in the supplied preview CSS, not guaranteed to be exhaustive or identical to the live repository. Discover current equivalents first.

| Existing selectors / components | Colour application |
|---|---|
| `body`, `main`, `.tone-light`, `.tone-dark` | Ivory base, charcoal body; light preview surfaces unless a section-specific role overrides them |
| `main h2`, `main h3`, `.name-line` | Olive on light surfaces; correct contextual inverse where needed |
| `.hero-stage`, `.hero-bleed`, `.hero-flow-copy` | Ivory fallback, olive hero heading/navigation, charcoal supporting copy as appropriate; keep photographs and all positioning |
| Existing mirror cards | Ivory backing, linen glass, olive text; preserve glare and mirror-to-session transition |
| `.sessions-stage`, `.sessions-left`, `.sessions.is-pinned .sessions-stage::before` | Linen supporting surfaces, consistent pin-stage backing, olive text; preserve full-width treatment photography and zoom |
| Existing first-visit section, `.arc-card figcaption` | Sand section background, linen captions with charcoal text; preserve drag and journey sequence |
| `.ingredient img`, product hotspot panels, `.product-contour` | Ivory canvas, linen glass, existing shadow geometry tinted charcoal, decorative taupe or olive as appropriate |
| `.outlets-view`, `.outlet-field`, `.outlets-heading` | Linen supporting canvas/fields, charcoal text |
| `.outlet-panel--orchard`, `.outlet-panel--greatWorld` | Botanical Mist, Natural Sand respectively |
| `.arrange`, `.arrange-veil`, `.arrange-side`, `.arrange-draft textarea`, `.arrange-sessions label` | Mist section and veil, linen panel, ivory fields, functional-line/olive borders |
| `.review-portrait`, `.review-portrait--google`, `.review-initial`, `.review-silhouette`, `.reviews-controls .arc-button` | Ivory canvas, mist portraits, linen Google card, olive initials with linen text, decorative taupe silhouettes |
| `.site-footer`, `.footer-contour`, `.footer-legal` | Charcoal footer, linen content, taupe decoration; accessible links/focus |
| `.intro-loader`, `.menu-contour`, existing header/menu | Ivory loader/menu, olive functional text, mist menu accents, taupe decoration |
| `.faq`, `.faq-item` (only if currently present) | Ivory canvas, linen rows, functional borders if needed; never reintroduce removed homepage FAQ |

Use category mist accents only in existing compatible small labels, details or selected-state surfaces; no additional UI or changes to category names. Do not force an association between specific products and treatments without verified existing content. Prefer neutral styling where associations are unclear.

## 6. CTA recolouring

Identify actual shared CTA components and relevant selectors including `.session-request` and `.hero-flow-copy .hero-cta`. Apply olive fill/linen text to primary CTAs. Use olive outline/text for existing secondary CTAs on light surfaces and contextual inverse for dark surfaces. Maintain tertiary link underlines and contrast.

The chosen Water Ritual design is a reference for primary CTA motion, not authorisation to rebuild it here. If present, bind the existing water layer to `--water-ritual` and preserve its timings, easing, shape and arrow motion. If not present, define the token only and retain the existing hover mechanics, correcting colours for contrast. Do not add a new animation or replace the existing button geometry in this task. Do not change CTA labels, destinations or scroll targets.

## 7. Preserve homepage choreography and visual assets

Explicit regression guards:

- Three-stage hero scroll, waterfall, steam transition and existing sound control.
- Mirror card hover glare, content reveal and reflection zoom into the next section.
- Session section pin/scroll lock and full-width treatment expansion.
- First-visit drag carousel, timeline and content inside cards.
- Product hotspots, angular connector lines, glass boxes and existing reveal sequence.
- Outlet interactions, arrangement form, reviews and footer reveal.
- Existing botanical illustrations, icon paths/line weights and photographic assets.

Do not alter GSAP/animation timelines, durations, transforms, scroll triggers, pinning logic, z-index, responsive breakpoints, mask geometry, image grading or layout to accomplish colour changes. If a JS colour interpolation requires the new tokens, modify colour endpoints only and leave choreography intact.

## 8. Accessibility and testing

Check actual rendered contrast, including transparent layers, image backgrounds and intermediate hover colours. WCAG 2.2 AA targets: normal text 4.5:1, qualifying large text 3:1, essential non-text boundaries and icons 3:1. Use functional-line rather than decorative taupe for important control edges. Use visible bronze focus on light surfaces and a contrasting indicator on dark surfaces. Do not remove outlines or rely on colour alone for selected, error or disabled states.

Run existing relevant lint, typecheck, tests and build scripts identified from the repository. If Playwright or equivalent browser QA already exists, use it without introducing dependencies or relying on production. Verify both preview and unchanged default.

Test representative viewports: desktop 1920x1080 and 1440x900, laptop 1280x800, tablet 768x1024, mobile 390x844 and 360x800. Check both languages where supported; include normal, hover, focus, pressed, selected, disabled and reduced-motion states where applicable. Check every major homepage section and representative internal pages. Capture screenshots if the local browser tooling is available. Check layout and scroll behaviour against baseline, including sticky/pinned transitions, for unexpected changes. Do not submit real booking forms or modify live data during QA.

If a test or browser cannot run, state exactly why and what remains unverified. Do not claim visual verification from a successful build alone.

## 9. Completion report

Return the following in the CLI output:

1. Actual files changed and a concise summary of changes by semantic role.
2. Preview URL/query parameter and instructions to view it locally using the project's actual dev command and port.
3. Confirmation of unchanged default palette, preserved assets and untouched layout/content/interaction logic, backed by diff review; disclose any exceptions.
4. Test commands, results, viewport/language coverage and screenshots if available.
5. Remaining contrast concerns, unverified states, and any deviations or decisions made without explicit guidance.
6. Final `git diff --stat` and relevant `git status --short`; do not include unrelated diffs as your own work.

Stop at the local preview and report. The revised palette must be reviewed visually before becoming the default or being deployed.
