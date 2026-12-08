/* Entry for /treatments/scalp-care/signature/ (treatments/scalp-care/signature/index.html):
   the first page of the Individual Treatment Master Template. */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/individual-treatment.css";
import { individualTreatments } from "@/content/individualTreatments";
import { IndividualTreatmentPage } from "./IndividualTreatment";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <IndividualTreatmentPage page={individualTreatments.signature} />
  </React.StrictMode>,
);
