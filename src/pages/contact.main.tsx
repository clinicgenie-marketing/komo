/* Entry for /contact/ (contact/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/first-visit-page.css";
import { ContactPage } from "./Contact";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ContactPage />
  </React.StrictMode>,
);
