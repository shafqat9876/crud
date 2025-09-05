import React, { createContext, useContext, useState } from "react";
import { useProducts } from "./ProductsContext";
import { useSalesmen } from "./SalesmenContext";

const StockContext = createContext();
export const useStock = () => useContext(StockContext);

export const StockProvider = ({ children }) => {
  const [stockAssignments, setStockAssignments] = useState([]);
  const { products, updateProduct } = useProducts();
  const { assignStock: assignToSalesman } = useSalesmen(); // Use SalesmenContext

  const assignStock = (productId, quantity, salesmanId) => {
    const pId = parseInt(productId);
    const sId = parseInt(salesmanId);
    const qty = parseInt(quantity);

    const product = products.find((p) => p.id === pId);
    if (!product) return { error: "Product not found" };
    if (product.stock < qty) return { error: "Not enough stock" };

    // Decrease product stock
    updateProduct(pId, { ...product, stock: product.stock - qty });

    // Assign to salesman using SalesmenContext
    assignToSalesman(sId, pId, qty);

    // Keep a local record in StockContext
    setStockAssignments((prev) => [
      ...prev,
      { id: Date.now(), salesmanId: sId, productId: pId, quantity: qty },
    ]);

    return { success: true };
  };

  return (
    <StockContext.Provider value={{ stockAssignments, assignStock }}>
      {children}
    </StockContext.Provider>
  );
};
