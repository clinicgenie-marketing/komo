/* Entry for /first-visit/ (first-visit/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/first-visit-page.css";
import { FirstVisitPage } from "./FirstVisit";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FirstVisitPage />
  </React.StrictMode>,
);
