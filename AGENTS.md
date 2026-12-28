# komo-home

KOMO Singapore homepage: React + Vite + Tailwind CSS, deployed on Vercel (project `komo-home`).

## Development Server

Run `pnpm dev` (or `npx vite`). The server listens on `$PORT`, default 8443, and hot-reloads source changes.

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/content/treatments.ts` - The treatment menu: the one record of the official treatments (names, durations, options, statements, descriptions, steps, concerns), from `docs/content/KOMO_Treatment_Content.csv`, the latest official treatment content. The catalogue, category pages, treatment pages and trial cards read their facts from it; change a treatment fact there only
- `src/content/launch.ts` - Launch visibility: the list of pages and the phase each opens in. It decides the build's pages, every link and `sitemap.xml`. Open a page here; do not edit `vite.config.ts` inputs
- `instructions/SCREEN_OPTIMISATION.md` - Responsive design and screen-testing rules; read before layout or animation work
- `instructions/ENTRANCE_ANIMATION.md` - The one entrance animation for every section; read before adding a section or page

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This project does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.
