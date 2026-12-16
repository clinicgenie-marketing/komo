# P2-07 · Scalp & Hair Concerns

Build 01 of 11 · /scalp-hair-concerns/

Reference: Existing homepage concern language

## Draft opening copy

**Eyebrow** · SCALP & HAIR CONCERNS

**H1** · What have you noticed about your scalp or hair?

Perhaps your roots feel oily by lunchtime, or you’ve noticed flakes when you brush your hair. Start with what feels familiar.

## Section order and layout

### 01 · Introduction

Compact warm cream split hero with an everyday portrait. Let the first reading path come into view below the opening.

### 02 · Choose a concern

Two frameless photographic rows. “My roots feel oily by lunchtime.” My hair feels freshly washed in the morning, but by midday the roots begin to sit flat. Link: Explore oily scalp & buildup.

“I notice flakes, itching or tightness.” Sometimes it’s a feeling of tightness after washing. Other times, it’s the flakes I notice first. Link: Explore scalp dryness, flakes & itching.

### 03 · Something else on your mind?

Perhaps your parting looks different, your lengths feel dry, or you’d simply like someone to talk it through with. There’s room for that conversation at your first visit. Link: What to expect at KOMO.

## Claude CLI prompt

```text
Build P2-07, Scalp & Hair Concerns, at /scalp-hair-concerns/ in the existing KOMO project. Read 00_START_HERE.md and this brief (01_P2-07_concerns.md) in the supplied build pack. Implement this page for private Phase 2 review. Inspect the actual route first and refine any existing implementation in place. Keep the public release configuration intact.

Build the hub with two reading paths targeting /scalp-hair-concerns/oily-scalp/ and /scalp-hair-concerns/flaky-itchy-scalp/. Use the project’s existing availability logic while the child routes are being built. Reuse the homepage visual language and keep its own discovery component untouched.

Use the opening and section copy in this file as working editorial copy. Read layout notes as instructions for the designer. Give newer approved project content precedence and flag any conflict. Apply the shared checks in 00_START_HERE.md. Page-specific acceptance check: The visitor can distinguish the two paths on mobile and reach /first-visit/ from the closing text.

Run the available build and preview checks. Report changed files, what you verified and any copy, assets or facts still needed.
```
