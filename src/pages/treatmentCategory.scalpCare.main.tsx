/* Entry for /treatments/scalp-care/ (treatments/scalp-care/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/treatment-category-page.css";
import { treatmentSubpages } from "@/content/treatmentSubpages";
import { TreatmentCategoryPage } from "./TreatmentCategory";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TreatmentCategoryPage page={treatmentSubpages.scalpCare} />
  </React.StrictMode>,
);
