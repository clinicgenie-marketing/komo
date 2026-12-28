# Entrance animation

The one entrance for every section of the KOMO site (the owner, 28 December 2026). Read this before adding a section or a page. Every section comes in; none simply stands there.

## What it looks like

- **Photographs and cards** rise 24px out of a soft blur (6px) and fade in; the picture settles inside its frame from 1.06 to its own size.
- **Words** rise 24px and fade in, after the photograph or heading they belong to.
- **Pace:** 1s for each part, 1.6s for a picture settling, parts arriving together 0.12s apart. Easing `cubic-bezier(0.22, 1, 0.36, 1)`: quick to start, slow to rest.
- Calm and slow. No bounce, no spin, no sliding in from the sides, no new effect for one section.

## How it behaves

- Each part plays once per visit to a page, as it comes into view itself.
- A page's opening plays as the page opens.
- Visitors who ask their device for less motion see the finished page at once.
- What is already on screen further down a page (after a reload, for example) does not disappear to play again.
- English and Chinese alike.

## Adding it to a section

Add the section's parts (heading, photograph, each card) to `PARTS` in `src/lib/brandReveal.ts`. A page opening goes in `OPENINGS`. A part that is a photograph or a card also joins the blur list in `src/styles/brand-reveal.css`. The header runs it on every page: nothing to add to the page itself.

List a part or its parent, never both.

## Sections with an entrance of their own

These keep theirs and are not listed: the homepage hero and its six points, the trials, "What have you noticed lately?", the steps of a visit, "A closer look at your scalp", the photograph-led page openings, About's story, philosophy, basin and science sections, the locations gallery, getting there, the contact form, the treatment pages' own sections, the closing invitation and the footer. One entrance each, never two.
