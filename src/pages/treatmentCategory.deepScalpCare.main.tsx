/* Entry for /treatments/deep-scalp-care/ (treatments/deep-scalp-care/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/treatment-category-page.css";
import { treatmentSubpages } from "@/content/treatmentSubpages";
import { TreatmentCategoryPage } from "./TreatmentCategory";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TreatmentCategoryPage page={treatmentSubpages.deepScalpCare} />
  </React.StrictMode>,
);
