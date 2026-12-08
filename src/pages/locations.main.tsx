/* Entry for /locations/ (locations/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/locations-page.css";
import { LocationsPage } from "./Locations";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LocationsPage />
  </React.StrictMode>,
);
