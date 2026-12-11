# The Unfolding Collection V1.0

**Approved Main Treatments Catalogue Design** (the owner's brief, 11 December 2026). The catalogue on `/treatments/`: the five categories of the official KOMO Treatment Menu as one editorial gallery, in which the chosen photograph itself unfolds into that category's treatments. It replaces the four alternating image-and-text listings and the row of in-page category links above them.

- Component: `src/sections/TreatmentCollection.tsx` (`TreatmentCollection`)
- Styles: `src/styles/unfolding-collection.css` (imported by the component); a treatment's own rows keep the page's `.tp-entry` styles (`src/styles/treatments-page.css`)
- Used by: `src/pages/Treatments.tsx`, between the page hero and "Still deciding?"
- Menu data: `src/content/treatments.ts`, the site's record of the official treatment content, `docs/content/KOMO_Treatment_Content.csv` (supplied as `KOMO_Treatment_Content(1).csv`, 11 December 2026; shared with the homepage, the category pages and the treatment pages). Order, links and the note beneath: `src/content/treatmentsPage.ts`. Interface words (count, "Close"): `src/content/ui.ts`, `src/content/zh/ui.ts`

## The menu it shows

Five categories, thirteen treatments, in the official order. Names, durations, descriptions and options come from `src/content/treatments.ts`; nothing is written in the component.

What the open spread shows, each from one column of the sheet: the category's description ("category description"); for each treatment its name, its duration, its introductory statement ("Quote": the menu's line, never set as a testimonial) and, for Signature and Advanced, its care options ("Product Matrix"). Full descriptions, steps, targeted concerns and category purposes are not shown here: they belong to the treatment and category pages.

Where a statement or description makes a claim that awaits review, the site's earlier, more measured line is shown in its place (`claimsReview` in the data; the list is `docs/reports/treatment-content/CONTENT_REVIEW.md`).

| | Category | Character | Treatments |
|---|---|---|---|
| 01 | Scalp Care | Balance | Signature Scalp Care (45 min, one of six options) · Advanced Scalp Care (60 min, one of four options) |
| 02 | Scalp SPA | Stillness | Aromatic Waterfall Relaxing Scalp SPA (50 min) · Meridian Hydro Restoring Scalp SPA (60 min) |
| 03 | Hair Care | Texture | Moisturising Cuticle (65 min) · Nourishing Cortex (70 min) · Revitalising Chemical Damage (70 min) |
| 04 | Deep Scalp Care | Precision | Hair Fortifying (70 min) · Polypeptide Colour Shield (70 min) · Dual Collagen Regenerating (65 min) |
| 05 | Featured Treatment | Renewal | Scalp & Hair Pre-cleanse (50 min) · Scalp Exfoliation Cleanse (no duration: unconfirmed, none shown) · Tension Relief Therapy (30 min) |

Signature Scalp Care and Aromatic Waterfall Relaxing Scalp SPA stay in their official categories; Featured Treatment is the menu's own category, not a list of promoted treatments. No prices are shown.

Links are the built pages only (`src/content/launch.ts`): four treatment pages (Signature, Advanced, Waterfall, Moisturising Cuticle) and the five category pages (Scalp SPA's is "Head Spa", /treatments/head-spa/; Featured Treatment's is "Featured Treatments", /treatments/featured-treatments/). The other nine treatments have no page yet and so no link.

## States

**Closed (the start).** All five categories: photograph, number, name, treatment count, a plus sign. Nothing opens on hover; nothing rotates.

**Open.** One category at a time. It closes from its "Close" control, by choosing it again, by choosing another, or with Escape.

### Wide screens (761px and over)

- Closed: an uneven collage on twelve columns, three rows. Scalp Care near square and largest (5 columns); Scalp SPA wide, set lower (6); Hair Care square, inset and lower (4); Deep Scalp Care upright (4); Featured Treatment the widest (9 columns, 21 : 9). Names sit beneath the photographs, never on them.
- Open: the other four close ranks into a row of small photographs (one height, each its own width); beneath them the chosen category is a spread, photograph 45 and words 55: number, name, count and "Close", the category's introduction, its treatments (name, duration, statement, any care options, its own page where there is one) between fine rules, and the link to the category's page. The spread is as tall as its words.

### Stacked (760px and under)

One column: photograph (each its own crop, every other one a little narrower), then number, name, count and sign. A category's treatments unfold directly beneath it and the ones after it move down. Between 601 and 760px every photograph is cropped wide (1.7 : 1 at least).

## The line

One fine line (Olive Green, 1.2px, the site's organic line) with a 7px dot for each category.

- Closed, wide: the owner's drawing (11 December 2026). One sweep from the section's upper edge down between the photographs: it turns upright close beside each in turn (Scalp Care, 36% down its side; Scalp SPA, 82%; Hair Care, 23%; Deep Scalp Care, 83%), a dot at each turn 8px from the photograph, and comes to rest on the wide photograph's upper edge, 28% along it. The curve's handles are fitted to the drawing (`weave`, `STRETCHES` in the component), as shares of each stretch, so it keeps its shape at every width.
- Open, wide: the trial collection's arch (`archFor`, `src/components/TrialCollection.tsx`) across the whole page between the row and the spread, an apex at the dot under each small photograph. The chosen dot rides the same line over the space between the photograph and its treatments, and the line comes down from it with a small dot beside each treatment.
- Stacked: down the page's left margin, a dot level with each name.

The dots are placed by CSS; the component measures them as they are laid out and draws the line through them, so a dot is always on the line. It is redrawn for every layout and on resize. It never crosses a photograph's words or a control.

## Motion

Hover or keyboard focus on a closed category: the photograph grows 4% inside its frame and its light frost (a veil of the page's cream, no blur) lifts; the dot lights with a quiet halo; the plus sign turns and the name eases 3px. No box changes size.

Choosing, wide screens, about 850ms in all:

| | |
|---|---|
| 0 – 150ms | The choice is acknowledged: the dot lights, the photograph clears, the line, the other dots and the words that are about to move fade. |
| 150 – 650ms | The layout changes once; every photograph travels from where it was to where it is (motion's layout animation, transforms only, ease `0.45, 0, 0.25, 1`). The chosen photograph is the same element throughout; its picture keeps its own proportions while its frame changes shape. The gallery's height and, if needed, the page's scroll follow on the same curve. |
| 350 – 750ms | The line is drawn to the new places; the dots return where they now belong. No dot is shown while the photographs travel, so none crosses a photograph. |
| 450 – 850ms | The name, the introduction, each treatment in turn and the link arrive (ease `0.22, 1, 0.36, 1`). A category that has just closed has its name back once its photograph has landed. |

Closing is the same in reverse. Choosing again before a move has finished simply redirects it.

Where the page rests: open, the gallery's top just clear of the floating header; closed, the category that has just closed is brought into view only if it lies outside the screen. Stacked, the chosen photograph is held where it is (or brought just clear of the header) while its treatments unfold and any other category closes above it. The visitor's own scrolling always takes over. Nothing is locked.

Reduced motion: every state at once, no travel, no drawing, no scaling.

The layout animation is motion's `domMax`, fetched after the page has drawn (`src/lib/motionLayout.ts`, about 15 kB compressed) and not part of the page's first download; a choice made before it arrives changes the layout at once. No other animation library is used.

## Accessibility and search

- Each category's name is a button inside its H2 (`aria-expanded`, `aria-controls`, described by its count). The photograph and the row around the name are the pointer's larger target for the same action.
- "Close" is its own button, named for its category. Escape closes from anywhere inside. Closing from inside returns the keyboard to the category's button.
- Every category's treatments are in the page from the start; a closed category's are `inert` (not focusable, not announced). So all five category names, all thirteen treatment names and every link are in the document without choosing anything.
- Headings: the page's H1 (the hero), each category an H2, each treatment an H3.
- The open category is kept in the page's history entry (`history.replaceState`, no new entries), so returning from a treatment page finds it open and the browser restores the scroll. A link ending `#scalp-spa` (any category's id) opens that category.

## What a page may change

Nothing in the component: the menu, the order, link labels and the note are content (`src/content/`). A category's photograph and focal point are its entry in `src/content/treatments.ts`; the shape of its frame is `SHAPES` in the component.

## Open points

- Featured Treatment has no photograph of its own: the basin lather stands in (as on the homepage). Hair Care uses the Moisturising Cuticle trial's square photograph.
- Scalp Exfoliation Cleanse has no confirmed duration.
- Six lines of the official content are held for a claims review (Deep Scalp Care's description and five treatment statements): `docs/reports/treatment-content/CONTENT_REVIEW.md`.
- The Chinese interface words added for this design (count, "收起") need the usual review.
