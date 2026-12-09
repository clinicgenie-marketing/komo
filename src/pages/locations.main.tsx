/* Entry for /locations/ (locations/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
// The split hero shared with the treatment pages (.fvi.tt-hero, .tt-back).
import "../styles/individual-treatment.css";
import "../styles/locations-page.css";
import { LocationsPage } from "./Locations";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LocationsPage />
  </React.StrictMode>,
);
