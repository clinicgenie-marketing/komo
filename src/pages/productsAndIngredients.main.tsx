/* Entry for /products-and-ingredients/ (products-and-ingredients/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
// The split hero shared with the treatment pages (.fvi.tt-hero).
import "../styles/individual-treatment.css";
import "../styles/products-guide.css";
import { ProductsAndIngredientsPage } from "./ProductsAndIngredients";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ProductsAndIngredientsPage />
  </React.StrictMode>,
);
