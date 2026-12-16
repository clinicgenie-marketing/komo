# KOMO Phase 2 · Build order and Claude CLI prompts

Working copy for private design review. This pack covers the eleven requested pages. The sequence numbers are build order. P2 codes are permanent references.

## How to run

Place this folder inside the existing KOMO repository. Open Claude CLI at the repository root. Paste the setup prompt once, then use the prompt at the end of each numbered file in order. Reuse existing completed work and check the rendered page at each step.

| Build | Code | Page brief and prompt | Starting point |
|---|---|---|---|
| 01 | P2-07 | [Scalp & Hair Concerns](01_P2-07_concerns.md) | Existing homepage concern language |
| 02 | P2-08 | [Oily Scalp & Buildup](02_P2-08_oily_scalp.md) | P2-07 hub |
| 03 | P2-09 | [Dry, Flaky or Itchy Scalp](03_P2-09_flaky_itchy_scalp.md) | P2-08 concern article |
| 04 | P2-11 | [How Scalp Imaging Works](04_P2-11_scalp_imaging.md) | Existing About imagery and P2-08/P2-09 links |
| 05 | P2-12 | [Products & Ingredients](05_P2-12_product_library.md) | Existing Ritual Library design |
| 06 | P2-13 | [Shampoos](06_P2-13_shampoos.md) | P2-12 catalogue records |
| 07 | P2-14 | [Scalp Essences](07_P2-14_scalp_essences.md) | P2-13 range layout |
| 08 | P2-15 | [Great World](08_P2-15_great_world.md) | Existing outlet layout |
| 09 | P2-16 | [Privacy Policy](09_P2-16_privacy.md) | Existing policy draft P022_Privacy_Policy |
| 10 | P2-17 | [Website Terms](10_P2-17_website_terms.md) | Existing policy draft P023_Website_Terms |
| 11 | P2-18 | [Booking, Trial & Cancellation Information](11_P2-18_booking_terms.md) | Existing policy draft P024_Booking_Trial_and_Cancellation_Information |

## Setup prompt

```text
Read 00_START_HERE.md in KOMO_Phase_2_Build_Pack. Inspect the project instructions, actual routes, phase visibility configuration, existing layouts, product catalogue, policy Markdown sources and approved media. For the 11 pages in the build table, report the matching route or closest reusable component, source content, missing inputs and existing preview command. Check the current public Phase 1 baseline. This setup pass is read-only. Implement each page when I provide its numbered prompt.
```

## Shared build rules

- Build privately using the project’s preview workflow. Preserve existing Phase 1 routes, public navigation, sitemap and booking behaviour. No deployment or phase switch is part of the brief.
- Use existing typography, official KOMO leaves where called for, cream and sage tokens, radii and spacing. Prefer approved real photography. Never invent product facts, opening information, policy terms or finished photography.
- On mobile, group eyebrow, heading and description in one wrapper at 90% of inner content width. Use the existing gutters, 17–18px default body text, content-driven heights and an 8px spacing grid with 4px minimum. Keep media and CTAs outside the copy width constraint.
- Treat all editorial text as provisional. Preserve approved source wording where available. Report missing inputs in the implementation summary.
- Check desktop, mobile, keyboard operation, heading order and contextual links. Record pending links to pages built later and revisit them in the final pass.

## Final preview check prompt

```text
Review all 11 routes in 00_START_HERE.md in the private Phase 2 preview. Trace both concern paths to imaging and first visit, the product hub to both ranges, each outlet link and the cross-links between policy pages. Check mobile at 390px and a narrow 320px width, plus desktop and keyboard navigation. Inspect each rendered route and the production visibility rules. Fix in-scope layout or link issues. Keep release settings intact. Return a table by P2 code with route, desktop/mobile checks, missing assets or approvals and readiness for design review. Distinguish browser-tested results from source-only checks.
```
