/* Entry for /scalp-hair-concerns/ (scalp-hair-concerns/index.html): the
   Phase 2 build pack's P2-07, in private review (src/content/launch.ts). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
// The split hero shared with the treatment pages (.fvi.tt-hero).
import "../styles/individual-treatment.css";
import "../styles/concern-pages.css";
import { ConcernsHubPage } from "./ConcernsHub";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConcernsHubPage />
  </React.StrictMode>,
);
