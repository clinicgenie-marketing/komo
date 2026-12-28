// Lato on every page (head office, 24 December 2026; DM Sans and Manrope
// before). Lato has no 500 or 600: those weights fall to 400 and 700.
import "@fontsource/lato/latin-300.css";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Typefaces, self-hosted (WOFF2, served with the build and cached with it):
// the same families and weights the site used from Google Fonts, Latin
// subset (all the site's copy; Chinese falls back to system fonts as before).
import "./index.css";
import "./lib/colours";
import "./lib/zhTypeset";

// Palette: Botanical Harmony (src/styles/palette-ivory.css) is the site's
// palette, set on <html data-palette="ivory"> in index.html so it applies
// before any script runs. /?palette=classic shows the earlier dark-green-led
// palette for comparison.
if (new URLSearchParams(window.location.search).get("palette") === "classic") {
  delete document.documentElement.dataset.palette;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
