/* Entry for /website-terms/ (website-terms/index.html): a private review draft, served
   by the local development server only (not a build input). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/policy-page.css";
import { policyPages } from "@/content/policyPages";
import { PolicyPage } from "./Policy";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PolicyPage page={policyPages.websiteTerms} />
  </React.StrictMode>,
);
