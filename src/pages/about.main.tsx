/* Entry for /about/ (about/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/about-page.css";
import { AboutPage } from "./About";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AboutPage />
  </React.StrictMode>,
);
