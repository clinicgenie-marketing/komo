# Treatment content review

The official treatment content update of 11 December 2026.

- Source: `docs/content/KOMO_Treatment_Content.csv` (supplied as `KOMO_Treatment_Content(1).csv`): 13 records, 10 columns, 5 categories.
- The site's record of it: `src/content/treatments.ts`. Every field of every record is there and matches the sheet (checked field by field against the parsed file).
- This document lists what was held back, what differs, and what has no place on the site yet. Nothing in the sheet was dropped.

## 1. Wording held for review (not shown)

These lines make claims of the kinds the brief asked to be reviewed first. Each is stored in `src/content/treatments.ts` with a `claimsReview` note; the site shows its existing, more measured line instead. To publish one, delete its `claimsReview`.

| Where it would show | The sheet's wording | Claim | Shown meanwhile | Suggested revision |
|---|---|---|---|---|
| /treatments/, Deep Scalp Care introduction | "High-performance scalp programmes that target follicle vitality, pigment stability, and collagen support for long-term scalp health." | Follicles, pigment, collagen, lasting result | "Longer, more intensive treatments for hair loss, greying and scalp ageing, each with time to ease scalp tightness and stress." | "Longer scalp programmes focused on the roots, natural colour and the scalp as it matures." |
| /treatments/, Hair Fortifying Treatment | "A fortifying scalp treatment designed to activate your follicles, enhance microcirculation, and strengthen root resilience." | Follicle activation, circulation | "Hair loss, scalp tightness and stress." | "A fortifying scalp treatment focused on the roots, for concerns about shedding or thinning." |
| /treatments/, Polypeptide Colour Shield Treatment | "A pigment-supporting scalp treatment designed to enhance your melanocyte activity, preserve natural colour, and slow early greying." | Melanocyte activity, slowing greying | "Greying, pigment loss and stress." | "A scalp treatment for changes in natural hair colour, including early greying." |
| /treatments/, Dual Collagen Regenerating Treatment | "A collagen-powered scalp treatment designed to strengthen your scalp support structure and optimise the environment for new growth." | Collagen, new growth | "Scalp ageing, loss of hair density and stress." | "A collagen-focused scalp treatment for concerns about scalp ageing or less fullness at the roots." |
| /treatments/, Meridian Hydro Restoring Scalp SPA | "A hydrating and revitalising scalp treatment that improves your circulation, eases tension, and boosts long-lasting moisture." | Circulation, lasting result | "Meridian head massage, hydrating micro-mist and scalp gua sha." | "A hydrating scalp SPA of meridian head massage, micro-mist and gua sha, to ease tension." |
| /treatments/, Tension Relief Therapy | "A relaxing meridian-based treatment designed to ease your shoulder and neck tension, improve circulation, and support full-body comfort." | Circulation | "Neck and shoulder tension. Includes massage, thermal infusion and a hot compress." | "A relaxing meridian-based treatment designed to ease shoulder and neck tension." |

## 2. Claims in content that is stored but shown nowhere

The sheet's full descriptions and category purposes are in the data. They are not on any page (see section 5), so none of this is public. Review before any of it is used.

| Record | The sheet's wording | Claim |
|---|---|---|
| Scalp Care, purpose | "Strengthens barrier", "Relieves scalp problems" | Therapeutic effect |
| Scalp SPA, purpose | "Enhances circulation", "Relieves emotional stress" | Circulation |
| Deep Scalp Care, purpose | "Strengthens follicles", "Supports pigment production", "Delays scalp ageing", "Enhances density & resilience" | Follicles, pigment, ageing, density |
| Signature Scalp Care, description | "anti-itch, anti-hair loss, anti-dandruff" | Hair loss, therapeutic effect |
| Advanced Scalp Care, description | "improved comfort, balance, and resilience that lasts beyond the treatment itself" | Lasting result |
| Meridian Hydro Restoring Scalp SPA, description | "unblocks head meridians, promotes healthy blood flow"; "With enhanced circulation" | Circulation |
| Nourishing Cortex Hair Care, description | "antioxidant protection to reduce pigment loss" | Pigment |
| Hair Fortifying Treatment, description | "boosts follicle vitality, reduces androgen activity, improves dermal papilla function"; "With follicle activation"; "your hair becomes fuller" | Follicle activation, androgen activity, regrowth |
| Polypeptide Colour Shield Treatment, description | "stimulates pigment production, reduces pigment loss"; "long-lasting colour stability"; "With melanin activation" | Pigment production, melanocytes, lasting result |
| Dual Collagen Regenerating Treatment, description | "uses type III and XVII collagen to reinforce structural integrity, repair the basement membrane, and promote healthy follicle differentiation"; "collagen renewal"; "more growth-supportive" | Collagen regeneration, basement membrane, growth |
| Tension Relief Therapy, description | "unblocks meridians, enhances blood flow"; "With circulation improved" | Circulation |

## 3. Sensitive wording that is public

Already on the site before this update (the owner's sheets of 9 December 2026), and the same in the new sheet. Left as it is; listed so it can be reviewed with the rest.

| Page | Wording | Claim |
|---|---|---|
| /treatments/head-spa/waterfall/, hero | "This treatment improves your circulation, micro mist eases tightness, and aromatherapy softens emotional stress." | Circulation |
| /treatments/head-spa/waterfall/, Targeted Concerns | "Anxiety", "Poor Sleep" | Anxiety and poor sleep |
| /treatments/scalp-care/advanced/, Care, personalised | "the care goes beyond short-term relief, so your scalp can feel calmer, clearer and more balanced over time" (the site's measured version of the sheet's second paragraph) | Lasting result |
| Homepage, Deep Scalp Care sessions; /treatments/ | "Hair loss, scalp tightness and stress.", "Greying, pigment loss and stress.", "Scalp ageing, loss of hair density and stress." (concerns named, no result promised) | Hair loss, greying |
| Advanced Scalp Care, everywhere | The option "Hair Thinning Control" (its official name) | Hair thinning |

Published by this update, from the sheet, judged within ordinary cosmetic wording but worth a glance:

- /treatments/: "reset your micro-ecology" (Scalp Care), "soften emotional stress" (Scalp SPA), "detox" (Featured Treatment), "enhance strength, elasticity, and colour retention" (Nourishing Cortex), "deep repair" (Revitalising Chemical Damage).
- /treatments/featured-treatments/ (the new page, section 8): "uses intelligent oil-dissolving technology to purify follicles" (Scalp & Hair Pre-cleanse); "unclogs follicle openings, improves breathability, and enhances nutrient absorption" (Scalp Exfoliation Cleanse).

## 4. Where the site and the sheet differed

| | Before | The sheet | What was done |
|---|---|---|---|
| Advanced Scalp Care, steps | Ten, with "LED Light Therapy" eighth (the sheet of 9 December) | Nine, no LED Light Therapy | Now the sheet's nine: the page's steps, its heading ("Nine steps in 60 minutes"), its paragraph and its search description, English and Chinese. **Please confirm the step has been withdrawn.** |
| Signature Scalp Care page, Targeted Concerns | "Oil Balance", "Hydration", "Scalp Comfort" (a placeholder) | "Basic Balancing", "Microbiome Care" | Now the sheet's. |
| Signature Scalp Care page, quote | "Six scalp treatment options, matched gently to how your scalp feels." (a placeholder: its trial card's line) | "A personalised balancing scalp treatment designed just for you." | Now the sheet's. The trial card keeps its own line. |
| Signature Scalp Care page, steps | None shown | Seven | Now shown, in the template's existing steps section ("Seven steps in 45 minutes"). |
| The name "Scalp SPA" | "Aromatic Waterfall Relaxing Scalp Spa", "Meridian Hydro Restoring Scalp Spa", and once "Aromatic Waterfall Scalp Spa", on the trial cards, the menu, the Waterfall page, Your First Visit, About and the homepage | "Scalp SPA" | The official names everywhere they appear, including the visit request's prefilled message. |
| /treatments/, each category's introduction | Draft lines written from the menu | The category descriptions | Now the sheet's (Deep Scalp Care held: section 1). |
| /treatments/, each treatment's line | Its concerns or what it includes; none for Signature and Advanced | The "Quote" statements | Now the sheet's statement, then the care options (five held: section 1). |

Unchanged because they already matched: all twelve durations, the classification of all thirteen treatments, the six Signature and four Advanced options, and the steps of the Waterfall and Moisturising Cuticle pages.

## 5. Terminology in the sheet to settle

1. **Signature Scalp Care: the description and the Product Matrix name different things.** The description offers "one targeted function from: anti-itch, anti-hair loss, anti-dandruff, soothing, hydrating, or oil-balancing". The Product Matrix offers Hydrating, Oil Balancing, Soothing, Refreshing, Purifying, Strengthening. Only three agree. Not reconciled: the site shows the Product Matrix's six, and the description is not shown.
2. **Tension Relief Therapy: the steps read as cut short.** "Neck & Shoulder Stress-Relief", "Neck & Shoulder Thermal", "Neck & Shoulder Hot". The site's existing line says "massage, thermal infusion and a hot compress". Stored as supplied; shown nowhere.
3. **Scalp Exfoliation Cleanse: no duration**, and two steps only. No duration is shown anywhere for it.
4. **"Select One from Six" / "Select One from Four".** The site's wording is kept: "Choose one of six options" (homepage, /treatments/), "Choose one of six care options" (category page, its brief's words). Same fact.
5. **Spelling within the sheet:** "buildup" (statements, concerns) and "build-up" (category purpose); "micro mist" (description) and "Micro-Mist" (step). Kept as supplied.
6. **Em dashes** in three passages ("oil-balancing— and", "manage—restoring", "restore—helping") are set as commas, as the site's copy uses none. No other word of the sheet is changed.

## 6. Content with no place on the site yet

No section was added for these. They are in `src/content/treatments.ts`, ready for the pages when they exist.

- **Nine treatments have no page of their own:** Meridian Hydro Restoring Scalp SPA, Nourishing Cortex Hair Care, Revitalising Chemical Damage Hair Care, the three Deep Scalp Care treatments and the three Featured treatments. Their steps and targeted concerns are shown nowhere, and their descriptions only for the Pre-cleanse and the Exfoliation Cleanse (on the Featured Treatments page). (Four pages exist: Signature, Advanced, Aromatic Waterfall, Moisturising Cuticle.)
- **Category purpose (all five):** no page has a purpose or benefits component.
- **Category description on the category pages:** each page's approved introduction is kept; the description is shown once, on /treatments/.
- **Full descriptions on the four treatment pages:** each page keeps its approved copy. The Waterfall and Moisturising Cuticle heroes are the sheet's first paragraph; the Waterfall page also carries the second. Not shown: Moisturising Cuticle's second paragraph, and Signature's description (item 1 above).

## 7. Not in the sheet: to verify separately

- **Prices.** The sheet has no prices; none was added or changed. Shown today: first visit S$58 (Waterfall, Signature) and S$88 (Advanced, Moisturising Cuticle); usual S$198, S$368 and S$288; Meridian "S$368 à la carte"; KOMO Silky Smooth Conditioner S$65 for 280 ml.
- **Search titles and descriptions.** Only the Advanced page's description changed ("ten-step" to "nine-step"). To review: the English Signature page has no search description (its Chinese twin has one); the Waterfall page's H1 and title say "Head Spa" where the category is "Scalp SPA" (kept: approved search wording).
- **Two link labels still say "Scalp Spa" or "Head Spa":** "Request Waterfall Scalp Spa" (homepage) and "Explore the Waterfall Head Spa" (/treatments/). Existing calls to action, left as they are.
- **Chinese.** The new Chinese lines for /zh/treatments/ and the Signature page are machine translated, like the rest of the phrase book, and need the same native review.

## 8. The category pages (the site plan, 11 December 2026)

After the content update, the five category pages were set to the site plan's names and addresses.

| Page | Address | Change |
|---|---|---|
| Scalp Care | /treatments/scalp-care/ | None |
| Deep Scalp Care | /treatments/deep-scalp-care/ | None |
| Hair Care | /treatments/hair-care/ | None |
| Head Spa | /treatments/head-spa/ | Was "Scalp SPA" at /treatments/scalp-spa/. The old address redirects (vercel.json). Its H1, breadcrumb and search title now say "Head Spa"; its copy and its treatments' official names ("... Scalp SPA") are unchanged. |
| Featured Treatments | /treatments/featured-treatments/ | New page, in the category page template. |

To settle:

1. **The Featured Treatments page has no brief.** Its words are the official content's own: the category description as the introduction, and each treatment's statement and description (Tension Relief Therapy: the site's existing line, its statement being held, section 1). "Plan your visit" uses sentences shared by the other pages' briefs. Its search title and description are provisional: "Featured Treatments | Scalp Cleansing and Tension Relief | KOMO". Scalp Exfoliation Cleanse shows no duration (an empty cell in the table). The photograph is the basin stand-in.
2. **Two names for two categories.** The official menu, and so /treatments/, the homepage and the visit form, say "Scalp SPA" and "Featured Treatment"; the pages say "Head Spa" and "Featured Treatments". If the site plan's names should replace the menu's everywhere, that is one change in `src/content/treatments.ts`.
3. **Order.** /treatments/ keeps the official menu's order (Scalp Care, Scalp SPA, Hair Care, Deep Scalp Care, Featured Treatment); the site plan lists Deep Scalp Care second and Head Spa fourth.
4. The Head Spa page's new search title, "Head Spa in Singapore | Waterfall and Meridian Scalp SPA | KOMO", swaps the two terms of the old one; its description is unchanged.

