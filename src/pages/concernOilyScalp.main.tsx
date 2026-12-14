/* Entry for /scalp-hair-concerns/oily-scalp/
   (scalp-hair-concerns/oily-scalp/index.html): the Phase 2 build pack's
   P2-08, in private review (src/content/launch.ts). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
// The split hero shared with the treatment pages (.fvi.tt-hero, .tt-back).
import "../styles/individual-treatment.css";
import "../styles/concern-pages.css";
import { oilyScalpArticle } from "@/content/concernPages";
import { ConcernArticlePage } from "./ConcernArticle";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConcernArticlePage page={oilyScalpArticle} />
  </React.StrictMode>,
);
