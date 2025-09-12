import React, { createContext, useContext, useState } from "react";

const DeliveriesContext = createContext();
export const useDeliveries = () => useContext(DeliveriesContext);

export const DeliveriesProvider = ({ children }) => {
  const [deliveries, setDeliveries] = useState([]);

  const addDelivery = (delivery) => {
    setDeliveries((prev) => [...prev, { ...delivery, id: Date.now() }]);
  };

  return (
    <DeliveriesContext.Provider value={{ deliveries, addDelivery }}>
      {children}
    </DeliveriesContext.Provider>
  );
};
