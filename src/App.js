import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ProductsProvider } from "./context/ProductsContext";
import { StockProvider } from "./context/StockContext";
import { SalesmenProvider } from "./context/SalesmenContext";
import { CategoryProvider } from "./context/CategoryContext";

import Navbar from "./components/Navbar";
import ProductsList from "./components/ProductsList";
import Create from "./components/Create";
import Read from "./components/Read";
import Update from "./components/Update";
import Dashboard from "./components/Dashboard";
import StockActions from "./components/StockActions";
import SalesmenList from "./components/SalesmenList";
import ProductForm from "./components/ProductForm";
import AssetsStore from "./components/AssetsStore";
import CategoryList from "./components/CategoryList";

function App() {
  return (
    <BrowserRouter>
      <ProductsProvider>
        <StockProvider>
          <SalesmenProvider>
            <CategoryProvider>
              {/* Navbar here will show on all pages */}
              <Navbar />

              <div className="container mt-3">
                <Routes>
                  <Route path="/" element={<ProductsList />} />
                  <Route path="/categories" element={<CategoryList />} />
                  <Route path="/create" element={<Create />} />
                  <Route path="/read" element={<Read />} />
                  <Route path="/update/:id" element={<Update />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/stock-actions" element={<StockActions />} />
                  <Route path="/salesmen" element={<SalesmenList />} />
                  <Route path="/product-form" element={<ProductForm />} />
                  <Route path="/assets-store" element={<AssetsStore />} /> 
                </Routes>
              </div>
            </CategoryProvider>
          </SalesmenProvider>
        </StockProvider>
      </ProductsProvider>
    </BrowserRouter>
  );
}

export default App;
