# P2-12 · Products & Ingredients

Build 05 of 11 · /products-and-ingredients/

Reference: Existing Ritual Library design

## Draft opening copy

**Eyebrow** · PRODUCTS & INGREDIENTS

**H1** · The KOMO Ritual Library

A shampoo you reach for on wash day. An essence you apply at the roots. Explore the KOMO collections, see what goes into each formula and find where it fits in your routine.

## Section order and layout

### 01 · The collection

One original collection photo as the main visual. Anchor: Explore the collections.

### 02 · Browse by ritual

Keep seven labelled selectors visible in order: Cleanse, Wash, Care, Nourish, Treat, Style, Body. Selecting a collection updates its photo and associated catalogue entries.

### 03 · Inside the bottle

Give the selected product an editorial detail area with its official name, description, Ingredients, How to use and Care notes. Use its own verified record.

### 04 · Explore a range

KOMO shampoos · Compare the five formulas in the Wash collection. KOMO scalp essences · Explore the six essences in the Nourish collection.

## Claude CLI prompt

```text
Build P2-12, Products & Ingredients, at /products-and-ingredients/ in the existing KOMO project. Read 00_START_HERE.md and this brief (05_P2-12_product_library.md) in the supplied build pack. Implement this page for private Phase 2 review. Inspect the actual route first and refine any existing implementation in place. Keep the public release configuration intact.

Inspect the existing Ritual Library first. Preserve the seven original collection photographs and source their product associations from the project catalogue. Retain all seven categories and identify any missing inventory privately. Add entries to the two child ranges.

Use the opening and section copy in this file as working editorial copy. Read layout notes as instructions for the designer. Give newer approved project content precedence and flag any conflict. Apply the shared checks in 00_START_HERE.md. Page-specific acceptance check: Every selector works by tap and keyboard, updates the correct photo and maintains an accessible selected state.

Run the available build and preview checks. Report changed files, what you verified and any copy, assets or facts still needed.
```
