import React, { createContext, useContext, useState, useEffect } from "react";

const SalesmenContext = createContext();
export const useSalesmen = () => useContext(SalesmenContext);

export const SalesmenProvider = ({ children }) => {
  const [salesmen, setSalesmen] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("salesmen");
    if (stored) setSalesmen(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("salesmen", JSON.stringify(salesmen));
  }, [salesmen]);

  const addSalesman = (name) =>
    setSalesmen([...salesmen, { id: Date.now(), name, assigned: [] }]);

  const editSalesman = (id, updatedData) =>
    setSalesmen(
      salesmen.map((s) => (s.id === id ? { ...s, ...updatedData } : s))
    );

  const deleteSalesman = (id) =>
    setSalesmen(salesmen.filter((s) => s.id !== id));

  // ✅ Assign stock to salesman
  const assignStockToSalesman = (salesmanId, productId, quantity) => {
    setSalesmen(
      salesmen.map((s) =>
        s.id === salesmanId
          ? {
              ...s,
              assigned: [
                ...(s.assigned || []),
                { productId, quantity } // assign product
              ]
            }
          : s
      )
    );
  };

  return (
    <SalesmenContext.Provider
      value={{
        salesmen,
        addSalesman,
        editSalesman,
        deleteSalesman,
        assignStockToSalesman
      }}
    >
      {children}
    </SalesmenContext.Provider>
  );
};
