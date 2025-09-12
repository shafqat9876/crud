import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ProductsProvider } from "./context/ProductsContext";
import { StockProvider } from "./context/StockContext";
import { SalesmenProvider } from "./context/SalesmenContext";
import { CategoryProvider } from "./context/CategoryContext";
import { StoresProvider } from "./context/StoresContext";
import { TransactionsProvider } from "./context/TransactionsContext";
import { DeliveriesProvider } from "./context/DeliveriesContext";

import Navbar from "./components/Navbar";
import ProductsList from "./components/ProductsList";
import ProductForm from "./components/ProductForm";
import AssetsStore from "./components/AssetsStore";
import CategoryList from "./components/CategoryList";
import SalesmenList from "./components/SalesmenList";
import StoreList from "./components/StoreList";
import StockActions from "./components/StockActions";
import TransactionsList from "./components/TransactionsList";
import Dashboard from "./components/Dashboard";
import DeliveriesForm from "./components/DeliveriesForm";
import DeliveriesList from "./components/DeliveriesList";

function App() {
  return (
    <BrowserRouter>
      <ProductsProvider>
        <StockProvider>
          <SalesmenProvider>
            <CategoryProvider>
              <StoresProvider>
                <TransactionsProvider>
                  <DeliveriesProvider>
                    <Navbar />
                    <div className="container mt-3">
                      <Routes>
                        <Route path="/" element={<ProductsList />} />
                        <Route path="/product-form" element={<ProductForm />} />
                        <Route path="/categories" element={<CategoryList />} />
                        <Route path="/salesmen" element={<SalesmenList />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/stock-actions" element={<StockActions />} />
                        <Route path="/assets-store" element={<AssetsStore />} />
                        <Route path="/stores" element={<StoreList />} />
                        <Route path="/transactions" element={<TransactionsList />} />
                        <Route path="/deliveries-form" element={<DeliveriesForm />} />
                        <Route path="/deliveries" element={<DeliveriesList />} />
                      </Routes>
                    </div>
                  </DeliveriesProvider>
                </TransactionsProvider>
              </StoresProvider>
            </CategoryProvider>
          </SalesmenProvider>
        </StockProvider>
      </ProductsProvider>
    </BrowserRouter>
  );
}

export default App;
