/* Entry for /products-and-ingredients/ (products-and-ingredients/index.html). */
import React from "react";
import ReactDOM from "react-dom/client";
import "./fonts";
import "../styles/products-page.css";
import { ProductsAndIngredientsPage } from "./ProductsAndIngredients";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ProductsAndIngredientsPage />
  </React.StrictMode>,
);
