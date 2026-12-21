import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// Typefaces, self-hosted (WOFF2, served with the build and cached with it):
// the same families and weights the site used from Google Fonts, Latin
// subset (all the site's copy; Chinese falls back to system fonts as before).
import "@fontsource/dm-sans/latin-300.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/manrope/latin-200.css";
import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "./index.css";
import "./lib/colours";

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
