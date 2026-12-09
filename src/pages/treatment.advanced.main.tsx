/* Entry for /treatments/scalp-care/advanced/ (treatments/scalp-care/advanced/index.html):
   the Individual Treatment Master Template, with placeholder copy. */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/individual-treatment.css";
import { advancedScalpCare } from "@/content/individualTreatments";
import { IndividualTreatmentPage } from "./IndividualTreatment";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <IndividualTreatmentPage page={advancedScalpCare} />
  </React.StrictMode>,
);
