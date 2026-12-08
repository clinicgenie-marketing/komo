/* Entry for /locations/landmark-orchard/ (locations/landmark-orchard/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/locations-page.css";
import "../styles/outlet-page.css";
import { orchardPage } from "@/content/outletPages";
import { OutletPage } from "./OutletPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <OutletPage page={orchardPage} />
  </React.StrictMode>,
);
