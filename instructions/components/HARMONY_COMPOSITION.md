# KOMO Harmony Composition V1.0

Several experiences presented as one composition, each with the same visual weight: a curated set of photographs, not a service card grid.

- Component: `src/components/HarmonyComposition.tsx` (`HarmonyComposition`)
- Styles: `src/styles/harmony-composition.css` (imported by the component)
- First use: About KOMO, "Three purposes within one menu" (`src/pages/About.tsx`, content in `src/content/aboutPage.ts`)

## Structure

1. Centred eyebrow (optional) and H2.
2. Equal photographs, one column per item, each with a centred heading and description.
3. The Harmony Wave: one fine organic line beneath the descriptions with a dot under every card.
4. Supporting statement and a text link (both optional).

## Properties

| Property | Type | Notes |
|---|---|---|
| `heading` | `string` | Required. The section's H2. |
| `items` | `HarmonyCompositionItem[]` | Required. Three is the designed case; any count lays out in equal columns. |
| `eyebrow` | `string` | Small uppercase label above the heading. |
| `supportingText` | `string` | Closing statement beneath the wave. |
| `cta` | `{ label, href }` | Text link beneath the statement. A page that is not built renders inert (`src/content/routes.ts`). |
| `sectionId` | `string` | `id` for in-page links. |
| `animationEnabled` | `boolean` | Default `true`. `false` shows the finished composition at once. |

`HarmonyCompositionItem`: `id`, `image { src, alt, focalPosition? }`, `heading`, `description`, `href?`. `image.src` is a path under `public/` registered in `scripts/media.config.mjs`. With `href`, the card's heading becomes a link that covers the card; without it the card is not focusable.

## Use

```tsx
import { HarmonyComposition } from "@/components/HarmonyComposition";

<HarmonyComposition
  eyebrow="Care in Harmony"
  heading="Three purposes within one menu"
  items={[
    {
      id: "scalp",
      image: { src: "/images/scenes/scalp-care-treatment.png", alt: "…", focalPosition: "55% 38%" },
      heading: "Care for your scalp",
      description: "Signature Scalp Care focuses on cosmetic scalp care.",
    },
    // …
  ]}
  supportingText="…"
  cta={{ label: "Compare treatments", href: "/treatments/" }}
/>
```

## What a page may change

Eyebrow, heading, photographs and their focal positions, card headings and descriptions, the supporting statement, the link.

## What stays the same everywhere

Plain warm ivory ground; equal 4 : 5 photographs (5 : 4 on phones) at the 24px radius; centred type on the site's scales; the wave and its dots; the entrance; the hover; the responsive behaviour. Do not restyle the component from a page's stylesheet: change the component, and every use follows.

## The Harmony Wave

Drawn from one function (`waveAt`) in the composition's own pixels. The line is that function sampled across the width; each dot is the same function at its card's measured centre, so a dot is always on the line and under its card, at any width and for any number of cards. On phones the same line runs down the left of the stacked cards with a dot beside each heading.

## Motion

Entrance, once, as the section comes into view: eyebrow and heading (0 – 0.6s); photographs out of a light frost, 130ms apart, 0.85s each (from 0.15s); card text (from 0.55s); the wave drawn from its start, each dot arriving as the line reaches it (0.95 – 2.05s); closing statement and link (from 1.9s). Hover or focus: the photograph scales to 1.025 and brightens slightly inside its frame, and its dot grows; nothing else moves.

Reduced motion, no JavaScript observer, or `animationEnabled={false}`: the finished composition, no entrance, no scaling.
