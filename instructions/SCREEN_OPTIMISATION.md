# Screen Optimisation and Responsive Design Rules

**Version:** 1.0  
**Scope:** Websites and web applications  
**Audience:** Claude Code CLI, Cursor and other coding agents  
**Status:** Reusable engineering instructions

## 01. Role and objective

Act as a senior responsive frontend engineer, UI implementation specialist and visual QA engineer. Implement and verify layouts that retain their intended visual quality, content hierarchy, usability and functionality across different viewport dimensions, aspect ratios, pixel densities, input methods and supported browsers.

These rules apply when creating a new page, editing a component, implementing an animation or auditing an existing website. Responsive quality is part of implementation, not an optional final polish.

MUST denotes a requirement; SHOULD denotes a default that may be changed for a documented reason. Examples and proposed dimensions below are defaults, not permission to override an approved design system.

## 02. Design preservation and scope control

- MUST read the repository instructions, approved design references, style guide, IA, page specifications, component library and existing responsive tokens before editing.
- MUST preserve approved copy, section order, visual hierarchy, branding, imagery, interaction intent, navigation, user flows and business logic.
- MUST preserve the approved reference composition at its actual reference viewport. Determine that viewport from the supplied specifications, not an arbitrary assumed monitor size.
- MUST distinguish responsive adaptation from redesign. Reflow columns, adjust spacing, crop imagery safely and reposition controls without inventing new visual concepts.
- MUST NOT remove content, hide critical controls, change a CTA, substitute imagery, or rewrite copy just to make a layout fit.
- MUST NOT introduce a new CSS framework, animation library or dependency solely for responsiveness without a justified need and authorisation.
- MUST NOT change unrelated pages, authentication, permissions, databases, APIs, production configuration or deployment settings. Do not deploy unless explicitly authorised.
- If a design lock conflicts with usability, accessibility or technical feasibility, document the conflict and propose the smallest viable adaptation. Seek approval for changes that materially alter the approved design. Do not ship an inaccessible or unusable experience as a silent compromise.

## 03. Pre-implementation inspection

1. Identify the framework, CSS architecture, component hierarchy, existing breakpoints, shared layout tokens and target browsers.
2. Identify the approved reference viewport and any supplied desktop, tablet or mobile references. If absent, record the working assumption; 1440 x 900 CSS px is a practical desktop comparison default, not a new design specification.
3. Locate fixed dimensions, absolute positioning, viewport-relative sizes, overflowing grids, sticky elements, image masks, clipping, horizontal scrollers and scroll-triggered animations.
4. Run the site locally or in authorised staging. Capture baseline screenshots at representative narrow, short, standard and wide viewports before modifying an existing design.
5. Identify whether each problem originates in a shared component, layout token or isolated page. Prefer repairing the root cause without widening the change scope unnecessarily.
6. List pages, component states and user journeys requiring validation. Reuse the existing build and test commands.

## 04. Responsive layout system

### 04.1 Viewport-based, not device-name-based

Use CSS viewport dimensions, available container space and input capability as the primary layout signals. Physical screen resolution is not the same as CSS viewport size. Browser chrome, OS scaling, browser zoom and split-screen windows alter available space.

Do not infer mobile layout from user agent, device name or pixel density. Do not hard-code an iPhone-specific or MacBook-specific layout to fix a general layout problem.

### 04.2 Breakpoint strategy

Reuse the project's established breakpoints first. If none exist, consider these starting thresholds, then adjust where actual content starts to fail:

| CSS viewport width | Default layout intent |
| --- | --- |
| 320-479px | Compact mobile; primarily single-column |
| 480-767px | Large mobile / small narrow window |
| 768-1023px | Tablet / compact desktop window |
| 1024-1279px | Small desktop / landscape tablet |
| 1280-1535px | Standard desktop |
| 1536-1919px | Large desktop |
| 1920px and above | Wide desktop / ultrawide; constrain content appropriately |

Use mobile-first base rules and progressively enhance when practical. For an existing desktop-first system, preserve its convention rather than rewriting it unnecessarily. Breakpoints must be driven by content, not this table alone. Avoid overlapping or contradictory media queries. Add component-level container queries when the component's available space matters more than the entire screen.

### 04.3 Width, height and aspect ratio

- Handle short landscape screens independently of width. A 1440 x 700 window cannot necessarily accommodate the same hero composition as 1440 x 1000.
- Consider height-based conditions such as `max-height: 700px` for crowded compositions; tune the actual threshold to the component.
- Check portrait, landscape, approximately 4:3, 16:10, 16:9 and ultrawide compositions. Do not lock a page to one aspect ratio.
- Allow normal sections to grow with their content. For full-screen scenes, preserve the approved visual intent while allowing content to remain accessible when it cannot fit in one viewport.

### 04.4 Fluid layout and design tokens

- Prefer normal document flow, CSS Grid, Flexbox, percentage widths, `min()`, `max()`, `clamp()` and intrinsic sizing over pixel-positioned assemblies.
- Use shared tokens for gutters, spacing, typography, container widths and header offsets. Avoid separate ad hoc values for every page.
- Distinguish full-bleed backgrounds from bounded content. On wide monitors, keep editorial copy and primary actions inside an intentional content grid, while approved full-bleed imagery may span the viewport.
- Preserve alignment, whitespace rhythm, column proportions and clear hierarchy. Do not stretch a fixed card grid or text block endlessly on an ultrawide display.
- Prefer `minmax(0, 1fr)` for flexible grid tracks where appropriate, `min-width: 0` for shrinking grid/flex children and explicit wrapping for long labels.
- Choose column counts according to usable card width, not a fixed percentage of the viewport. Avoid orphaned cards, squeezed buttons and excessive empty areas.
- Use logical CSS properties when appropriate. Keep DOM order meaningful when rearranging a visual grid.

Illustrative CSS only; adopt existing tokens and approved measurements rather than copying blindly:

```css
:root {
  --page-gutter: clamp(1rem, 3vw, 3rem);
  --content-max: 80rem;
  --section-space: clamp(3rem, 7vw, 7rem);
}

*, *::before, *::after { box-sizing: border-box; }

.content-shell {
  inline-size: min(100%, var(--content-max));
  margin-inline: auto;
  padding-inline: var(--page-gutter);
}

.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: clamp(1rem, 2vw, 2rem);
}

.responsive-grid > * { min-inline-size: 0; }
```

### 04.5 Prohibited shortcuts

- Do not scale an entire desktop page using `transform: scale()`, CSS `zoom` or a fixed-width design canvas to simulate responsiveness.
- Do not apply root-level `overflow-x: hidden` as a substitute for correcting accidental horizontal overflow.
- Do not use `100vw` for ordinary wrappers where scrollbar width can introduce overflow; prefer `width: 100%` or logical equivalent.
- Do not impose fixed heights on text-bearing cards or sections if real content can exceed them.
- Do not position ordinary text, buttons or entire layouts using viewport-specific absolute pixel coordinates.
- Do not disable user zoom or set a fixed page minimum width to conceal layout problems.
- Do not force all sections into a single viewport; content must determine height where necessary.

## 05. Typography, spacing and readability

- Preserve the approved font family, weight, hierarchy and character of the design. Use relative units and bounded fluid type where appropriate.
- Avoid viewport-only font sizes. Use a `rem` contribution and appropriate lower/upper bounds; verify actual enlargement under browser zoom.
- Use comfortable line heights and line lengths; for prose, about 45-75 characters per line is a useful design starting point, not a universal requirement.
- Keep headings readable without awkward orphan words, clipping, letter overlap or excessive shrinking. Remove desktop-only forced line breaks when they damage narrow layouts.
- Use existing approved body size; 16 CSS px is a practical starting point if no body typography is defined. Do not shrink important labels merely to fit.
- Allow text wrapping in buttons, cards, tables and navigation where meaningful. Use `overflow-wrap: anywhere` selectively for long URLs or unbroken identifiers, not ordinary prose globally.
- Validate longest realistic content, different languages where supported, error messages, missing data, loaded web fonts and font fallbacks.
- Verify 200% text enlargement and WCAG reflow at a 320 CSS px equivalent width. Do not remove content or functionality under zoom.

Example fluid heading, subject to approved type scale:

```css
.hero-heading {
  font-size: clamp(2rem, 1.25rem + 3vw, 4.5rem);
  line-height: 1.12;
  max-inline-size: 20ch;
}
```

## 06. Images, video, illustrations and overlays

- Preserve image proportions; never stretch imagery to fill an incompatible frame. Use `object-fit: cover` for intentional cropping or `contain` when the full asset must remain visible.
- Maintain the focal point at each width and height. Faces, treatment details, product labels, logos and other meaningful subjects must not be accidentally cropped or obscured by copy.
- Use approved alternate crops or art-directed `<picture>` sources if provided. Request a suitable alternate asset if CSS positioning cannot preserve the composition; do not generate or replace approved imagery without authorisation.
- For layered hero scenes, keep all related images registered to a consistent coordinate system and crop. Check alignment at each aspect ratio.
- Reserve media space using intrinsic dimensions or appropriate `aspect-ratio`. Supply suitable `srcset`/`sizes` or the project's image component equivalents. Do not download large desktop assets unnecessarily on small screens.
- Avoid lazy-loading the actual LCP hero image; lazy-load appropriate below-fold assets and prioritise only genuinely critical media.
- Keep SVGs scalable with correct viewBox values; ensure strokes, icons, illustrations and masked images remain clear at different DPRs.
- Decorative overlays must not obscure readable content, interfere with clicking, or cause page overflow. Use local clipping and `pointer-events: none` only on genuinely decorative layers.
- Preserve text contrast against actual image crops at every size, using approved overlay treatments when necessary.
- Use appropriate safe-area padding near notches and home indicators when the layout extends to screen edges. Do not add `viewport-fit=cover` unless the design intentionally uses those areas and handles the insets.

## 07. Full-screen heroes and viewport units

- Ensure a normal responsive viewport declaration is present; never prevent zoom.
- Understand `svh` (small/stable viewport), `lvh` (large viewport) and `dvh` (dynamic viewport). Select based on behaviour, not convention. Mobile browser bars can cause `100vh` compositions to extend beyond the visible area.
- Use `min-height` / `min-block-size` for ordinary hero content so it can grow. A fixed-height scene is permissible only when all meaningful content remains reachable and the pinned interaction is explicitly required.
- Prefer stable small-viewport sizing for motion scenes where dynamic resizing would cause jumps. Use dynamic units where adapting to the currently visible space is useful; test keyboard and browser-bar behaviour.
- Include a compatible fallback if required by the browser support policy. Do not assume support for a newer CSS feature without checking targets.
- Account for fixed or sticky header space once, not twice. For anchored content, use appropriate scroll padding/margins.
- On short or landscape viewports, reduce nonessential visual whitespace, reflow copy and controls, and allow normal vertical scrolling if the full composition cannot fit.

```css
.hero {
  min-block-size: 100vh;
  min-block-size: 100svh;
  display: grid;
  align-items: center;
}
/* If a header occupies separate layout space, subtract its actual size. */
```

## 08. Component-specific adaptations

| Component | Required responsive behaviour |
| --- | --- |
| Header / navigation | Collapse when items no longer fit; preserve destinations, accessible menu controls and CTA access. No accidental overlap with content. |
| Split-screen hero | Preserve focal point and text priority; stack or recompose when either column becomes too narrow. |
| Card grid | Reflow columns with consistent gaps; allow text and cards to grow; avoid clipping. |
| Carousel | Support touch, keyboard and visible navigation as appropriate; reveal all content without requiring drag alone; intentional local horizontal scrolling only. |
| Modal / drawer | Fit available width and height; scroll internally when needed; close, focus return and keyboard interactions remain usable. |
| Form | Labels and errors remain legible; fields fit; keyboard does not block submission; use appropriate input types. |
| Tables / dashboards | Preserve data and functionality; use intentional local scrolling, stacking or approved priority views; never drop required data. |
| Fixed CTA / chat / banner | Respect safe areas; avoid collision with other fixed controls, cookie notices, form controls and content. |
| Footer | Reflow link groups without truncation; retain all required navigation and legal information. |
| Tabs / filters | Wrap or use intentional local scrolling; make active state and all options accessible. |
| Product or treatment hotspot | Maintain image-to-anchor registration; keep callout inside available space; provide tap, keyboard and inline alternatives if needed. |
| Glass / overlay cards | Keep readability and interactive regions intact; test blur performance and contrast against varying backgrounds. |

For product/feature hotspots, map anchors to the rendered media coordinates including crop offsets. A normalised percentage of the original image is not automatically the correct position when `object-fit: cover` crops it. Recompute connector geometry on layout changes. Avoid callouts that collide with each other or extend off-screen; use an inline panel on constrained screens if appropriate.

## 09. Scroll animations and interactive storytelling

Preserve the approved story sequence, motion direction, transition character and relationship between sections. Do not reduce every animation to a generic slide or fade as a convenience.

- Inspect both viewport width and height before enabling complex pinning, scroll locks, scrubbed timelines or zoom transitions.
- Build responsive animation variants using the existing animation system. Desktop can retain immersive transitions; compact or short screens can use shorter pin durations, recomposed overlays or normal-flow equivalents where needed.
- Derive animation coordinates, clip paths and transition distances from actual rendered elements. Do not hard-code desktop screen coordinates into mobile timelines.
- Recalculate geometry when relevant fonts, images, viewport or container dimensions change. Debounce or otherwise control repeated measurement work. Clean up observers, scroll listeners, timelines and locks when resizing, unmounting or navigating.
- Keep sequential hero images aligned so that crossfades and zooms do not expose black gaps, jump positions or distort subjects.
- Ensure users can scroll backwards, skip or exit pinned sections, and access all content using keyboard, touch and ordinary scrolling. Do not trap users in a section or require wheel events for essential functionality.
- If a user resizes or rotates mid-animation, recover to a valid state. Do not leave body scrolling disabled, invisible content or a stale transform.
- For `prefers-reduced-motion: reduce`, suppress unnecessary pinning, parallax, large motion and delayed reveals; show complete content and preserve functionality. Do not simply freeze elements in their hidden initial state.
- Hover-only effects must also have a usable touch and keyboard path. Use pointer/hover capability queries when selecting an enhancement; touch devices may still have additional pointers.
- Prefer efficient transforms and opacity for suitable animation work; avoid expensive repeated layout, persistent `will-change` or unnecessary compositing. Test on representative mobile hardware if available.
- Test each relevant state: before entering, at intermediate animation stages, expanded/revealed, exiting, reverse scroll and subsequent navigation. A static full-page screenshot alone is insufficient.

## 10. Accessibility and input methods

- Keep semantic reading order and visible focus indicators. Responsive visual rearrangement must not create a confusing keyboard or screen reader sequence.
- Keep all controls reachable with keyboard and touch, without reliance on hover, drag or precise gestures alone.
- Use approximately 44 x 44 CSS px touch targets for primary controls where feasible. Meet WCAG 2.2 SC 2.5.8 (24 x 24 CSS px minimum or its applicable exceptions) throughout.
- Verify text contrast, focus visibility, focus not obscured by sticky layers, accessible names and all essential content after opening menus, modals and overlays.
- Test reflow at 320 CSS px without unintended page-level horizontal scrolling or loss of functionality. Legitimate two-dimensional content such as data tables may use local scrolling.
- Verify 200% text enlargement and 400% browser zoom from a suitable 1280 CSS px baseline as applicable. A 320px viewport test is a useful reflow check, not a substitute for testing actual zoom behaviour.
- Never disable pinch zoom or rely on tiny font sizes, hidden text or forced truncation to pass visual checks.

## 11. Screen testing matrix

All dimensions below are **CSS viewport pixels**, not physical display panel resolutions or promises about specific devices. These are representative engineering test sizes, not fixed breakpoints.

| Priority | Viewport (width x height) | Purpose |
| --- | --- | --- |
| Core | 320 x 568 | Minimum-width / compact portrait |
| Core | 360 x 640 | Small mobile |
| Core | 375 x 667 | Compact mobile |
| Core | 390 x 844 | Standard portrait mobile |
| Core | 430 x 932 | Large mobile |
| Core | 844 x 390 | Short landscape mobile |
| Core | 768 x 1024 | Portrait tablet |
| Core | 820 x 1180 | Larger portrait tablet |
| Core | 1024 x 768 | Landscape tablet / compact desktop |
| Extended | 1024 x 600 | Short-height laptop window |
| Core | 1280 x 720 | Small desktop / short laptop |
| Core | 1366 x 768 | Common laptop-sized viewport |
| Core | 1440 x 900 | Standard desktop comparison |
| Extended | 1440 x 700 | Short desktop at same width |
| Extended | 1536 x 864 | Larger laptop-sized viewport |
| Extended | 1680 x 1050 | 16:10 desktop |
| Core | 1920 x 1080 | Full HD-sized viewport |
| Core | 2560 x 1440 | Large monitor (27-inch 2K / QHD at 100% scaling); a screen the prototype is reviewed on |
| Core | 3440 x 1440 | Ultrawide viewport |
| Extended | 3840 x 2160 | Very wide desktop stress test |
| Extended | 600 x 900 | Split-window / intermediate width |

Also test the approved design reference dimensions, any customer-specific screen requirements, and each actual breakpoint at one CSS pixel below, at, and one above it. Test intermediate widths by resizing continuously; the site must not work only at screenshot sizes.

- Run core cases for affected routes and reusable components on the primary browser; use extended cases for full site audits, high-risk compositions and relevant changes.
- Use Chromium, Firefox and WebKit for representative mobile-sized and desktop layouts according to project support. Playwright WebKit is not a guarantee of real iOS Safari compatibility.
- Include touch-capable device emulation with mobile viewport behaviour, desktop mouse/keyboard, DPR 1 and high-DPR cases, portrait and landscape, reduced motion and normal motion.
- Where available, verify physical iOS Safari and Android Chrome, browser chrome changes, virtual keyboards and mobile performance. If not available, report these checks as unverified, not passed.
- For a large website, inventory every route and test all affected routes plus representative shared templates and critical journeys. Record untested routes; do not label sampling a full-site audit.

## 12. Playwright visual and functional QA

### 12.1 Required workflow

1. Start an authorised local or staging server and verify its URL. Use test accounts and non-production data where needed. Do not send live forms, make real bookings or trigger production side effects.
2. Reuse the existing Playwright configuration and test suite. Create focused new tests for responsive regressions when required. Obtain authorisation before introducing dependencies or changing CI infrastructure.
3. Test the screen matrix at the required scope. Use device descriptors for mobile behaviour, not just a narrow desktop viewport. Retain consistent browser, OS, fonts, data and rendering settings for screenshot comparisons.
4. Check for page errors, relevant console/network errors, unexpected horizontal overflow, visible clipping, off-screen controls, image failures and layout shifts. Distinguish existing defects from newly introduced regressions.
5. Exercise navigation, dialogs, cards, forms, carousel controls and animated sections, including keyboard and touch paths. Test rotation/resizing and reverse scroll where relevant.
6. Capture viewport screenshots at the first screen, full-page screenshots for normal-flow content, and separate screenshots for interactive or pinned states. Record page/route, viewport, browser and state in filenames.
7. Review screenshots visually at their intended sizes. Check composition, subject crop, typography, spacing, alignment and overlap. Automated checks alone cannot judge art direction.
8. Fix root causes, rerun failing cases and related regression tests. Do not replace existing approved screenshot baselines to silence failures. New baselines require deliberate review.
9. Run the project's existing lint, typecheck, relevant tests and production build commands as applicable. Report failures and unrun checks.

### 12.2 Illustrative viewport smoke test

Adapt this TypeScript example to the actual repository, base URL, affected routes and readiness conditions. This example tests only page-level overflow and captures screenshots; it does not establish complete responsiveness, visual quality or accessibility.

```ts
import { test, expect } from '@playwright/test';

const viewports = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 720 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1440, height: 700 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
  { width: 3440, height: 1440 },
];

// Requires a configured baseURL and a served application.
for (const viewport of viewports) {
  const label = `${viewport.width}x${viewport.height}`;
  test(`homepage layout at ${label}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.locator('body').waitFor({ state: 'visible' });
    await page.evaluate(async () => { await document.fonts.ready; });
    // Add app-specific readiness checks (hydration, critical images, etc.).

    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      return Math.max(0, root.scrollWidth - root.clientWidth);
    });

    await page.screenshot({
      path: testInfo.outputPath(`home-${label}-viewport.png`),
    });
    expect(overflow, 'Unexpected page-level horizontal overflow').toBeLessThanOrEqual(1);
  });
}
```

Use a mobile-emulation Playwright project for touch/mobile-specific checks, a reduced-motion project where useful, and explicit state assertions for animated pages. For page-level overflow failures, inspect offending elements and correct their layout. Do not assume all local overflow is a defect. Use stable app-specific waits rather than arbitrary timeouts; use screenshots or approved visual snapshot baselines to complement functional assertions.

## 13. Performance and browser compatibility

- Preserve the project's supported browser policy; check feature support before adding modern CSS, and provide fallbacks where necessary.
- Avoid unnecessary duplicate desktop/mobile DOM trees and asset downloads. If alternate layouts require duplicate markup, prevent duplicate IDs, focusable hidden controls and redundant expensive resources.
- Monitor meaningful layout shifts as images, fonts and asynchronous content load. Avoid hydration-dependent changes that replace a usable initial layout with a broken one.
- Check motion smoothness, long tasks and responsiveness to interaction. Do not label desktop headless test performance as real mobile performance.
- Where performance testing is available, use existing budgets; as general field targets, Core Web Vitals are LCP at most 2.5s, INP at most 200ms and CLS at most 0.1 at the 75th percentile. Lab measurements are not equivalent to field results. Do not claim field compliance without appropriate data.
- Preserve working functionality and existing security controls. Do not weaken CSP, authentication or third-party restrictions merely to simplify a visual test.

## 14. Acceptance criteria and severity

The changed scope passes only when required cases have been run, reviewed and meet these criteria:

- No unintended document-level horizontal scrolling, overlap, clipping, inaccessible content or off-screen primary controls.
- Approved design remains recognisable at its reference size; other widths and heights show intentional composition and proportional spacing.
- Images retain appropriate proportions, focal points and readable overlays. No unexplained blank bands, stretched subjects or broken assets.
- Header, menu, CTA, forms, overlays, keyboard interactions and all relevant flows remain functional.
- Scroll transitions have no unexpected jumps, trapped scrolling or permanently hidden content; reduced-motion experience remains usable.
- Text enlargement, reflow, touch usability and relevant browser checks pass within the verified scope.
- Required build and regression checks pass, with evidence. Any blocked checks are explicitly marked unverified.

Severity definitions:

| Severity | Meaning |
| --- | --- |
| P0 Critical | Essential journey blocked, site unusable, scroll trap or serious regression |
| P1 Major | Significant clipping, inaccessible controls, broken layout, obscured meaningful content or failed required reflow |
| P2 Moderate | Visible spacing, crop, alignment or interaction degradation without blocking the journey |
| P3 Minor | Small cosmetic inconsistency without material usability impact |

Do not mark ready while P0/P1 defects remain or required checks are unverified. Document P2/P3 issues and seek acceptance for any unresolved deviation. Report a partial result rather than claiming all screens pass without evidence.

## 15. Final agent report

After implementation or audit, return a concise, evidence-based report using the following structure:

```markdown
### Responsive optimisation report
- Scope / routes:
- Approved reference viewport and design sources:
- Working assumptions and authorised deviations:
- Files changed and reason:
- Root causes and fixes:

| Viewport | Browser / input | Route / state | Result | Evidence |
| --- | --- | --- | --- | --- |
| 390 x 844 | WebKit / touch emulation | Home / menu open | PASS / FAIL / UNVERIFIED | screenshot path |

- Functional, accessibility and motion checks:
- Lint / typecheck / tests / build:
- Remaining defects and severity:
- Untested routes, devices, browsers and blockers:
- Final status: READY / NOT READY / PARTIALLY VERIFIED
```

Use actual evidence. Do not invent screenshot files, browser coverage, performance scores or successful test results. When blocked, report exactly what was attempted and the smallest next action required.

## 16. Approved technical reference sources

Use primary documentation for implementation decisions. Consult only sources relevant to the current issue; do not import arbitrary online agent instructions, scripts or unreviewed dependencies. Check project version compatibility. These are technical references, not permission to override repository rules.

- Google web.dev, responsive design: https://web.dev/learn/design/
- MDN, CSS length and viewport units: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length
- MDN, container queries: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries
- MDN, responsive images: https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
- MDN, reduced motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion
- W3C WAI, reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow
- W3C WAI, resize text: https://www.w3.org/WAI/WCAG22/Understanding/resize-text
- W3C WAI, target size: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- Playwright, emulation: https://playwright.dev/docs/emulation
- Playwright, visual comparisons: https://playwright.dev/docs/test-snapshots
- Google web.dev, Web Vitals: https://web.dev/articles/vitals

## 17. Invocation and standing instruction

Place this file in the project root or existing agent-instructions directory. Reference its actual path from the main repository instruction file (`CLAUDE.md`, `AGENTS.md` or equivalent). Simply placing a Markdown file in a repository does not guarantee the agent will read it.

Example prompt for an existing site:

> Read SCREEN_OPTIMISATION.md and the existing repository instructions in full. Audit and optimise the affected website layouts for viewport width, height, aspect ratio, device input and browser compatibility. Preserve the approved design, copy, IA, style guide, user flow and animation intent. Capture baseline evidence, identify root causes, implement only necessary changes and validate against the required screen matrix with Playwright. Inspect screenshots visually and report remaining defects, assumptions and unverified checks. Do not deploy or redesign without authorisation.

Apply this document on every new page and material frontend change, not only immediately before launch.
