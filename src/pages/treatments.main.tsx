/* Entry for /treatments/ (treatments/index.html). Each page beyond the
   homepage is its own Vite entry, so its URL works without rewrites. */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/treatments-page.css";
import { TreatmentsPage } from "./Treatments";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <TreatmentsPage />
  </React.StrictMode>,
);
