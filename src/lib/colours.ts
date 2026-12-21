// The eight KOMO colours (src/styles/palette-komo8.css) are on every page
// (data-colours="komo8" in each page's HTML). TEMPORARY, for review: the
// earlier colours can be brought back with the hidden dot at the foot of the
// footer (src/sections/Footer.tsx, ColourSwitch), remembered on this browser,
// or with ?colours=current (?colours=komo8 for the new). Remove this file,
// its imports and ColourSwitch for the final version.
const KEY = "komo-colours";

export type Colours = "komo8" | "current";

export function applyColours(choice: Colours) {
  if (choice === "komo8") document.documentElement.dataset.colours = "komo8";
  else delete document.documentElement.dataset.colours;
}

export function currentColours(): Colours {
  return document.documentElement.dataset.colours === "komo8" ? "komo8" : "current";
}

export function setColours(choice: Colours) {
  applyColours(choice);
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
}

const asked = new URLSearchParams(window.location.search).get("colours");
let saved: string | null = null;
try {
  saved = localStorage.getItem(KEY);
} catch {
  saved = null;
}
const choice = asked ?? saved;
if (choice === "komo8" || choice === "current") applyColours(choice);
