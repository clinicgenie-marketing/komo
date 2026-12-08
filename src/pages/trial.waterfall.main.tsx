/* Entry for /treatments/head-spa/waterfall/ (treatments/head-spa/waterfall/index.html):
   the Individual Treatment Master Template, as Signature. */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/individual-treatment.css";
import { individualTreatments } from "@/content/individualTreatments";
import { IndividualTreatmentPage } from "./IndividualTreatment";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <IndividualTreatmentPage page={individualTreatments.waterfall} />
  </React.StrictMode>,
);
