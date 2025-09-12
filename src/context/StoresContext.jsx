import React, { createContext, useContext, useState } from "react";

const StoresContext = createContext();
export const useStores = () => useContext(StoresContext);

export const StoresProvider = ({ children }) => {
  const [stores, setStores] = useState([
    { id: 1, name: "Warehouse", owner: "System", address: "Main Area", payment: "N/A" },
    { id: 2, name: "Assets Store", owner: "System", address: "City Center", payment: "N/A" },
  ]);

  // ➕ Add Store
  const addStore = (store) => {
    setStores((prev) => [...prev, { ...store, id: Date.now() }]);
  };

  // ✏️ Update Store
  const updateStore = (id, updatedStore) => {
    setStores((prev) =>
      prev.map((store) => (store.id === id ? { ...store, ...updatedStore } : store))
    );
  };

  // ❌ Delete Store
  const deleteStore = (id) => {
    setStores((prev) => prev.filter((store) => store.id !== id));
  };

  return (
    <StoresContext.Provider value={{ stores, addStore, updateStore, deleteStore }}>
      {children}
    </StoresContext.Provider>
  );
};
