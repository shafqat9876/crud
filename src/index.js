import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ProductsProvider } from "./context/ProductsContext";
import { SalesmenProvider } from "./context/SalesmenContext";
import { StockProvider } from "./context/StockContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <ProductsProvider>
    <SalesmenProvider>
      <StockProvider>
        <App />
      </StockProvider>
    </SalesmenProvider>
  </ProductsProvider>
);
