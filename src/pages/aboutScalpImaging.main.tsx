/* Entry for /about/scalp-imaging/ (about/scalp-imaging/index.html): the
   Phase 2 build pack's P2-11, in private review (src/content/launch.ts). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
// The split hero shared with the treatment pages (.fvi.tt-hero, .tt-back).
import "../styles/individual-treatment.css";
// The concern articles' stage, headings, captions and closing links.
import "../styles/concern-pages.css";
import "../styles/scalp-imaging.css";
import { ScalpImagingPage } from "./ScalpImaging";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ScalpImagingPage />
  </React.StrictMode>,
);
