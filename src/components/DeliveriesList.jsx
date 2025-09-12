import React from "react";
import { useDeliveries } from "../context/DeliveriesContext";

const DeliveriesList = () => {
  const { deliveries } = useDeliveries();

  return (
    <div className="container mt-3">
      <h3>📦 Salesman Deliveries Record</h3>
      {deliveries.length === 0 ? (
        <p>No deliveries recorded yet.</p>
      ) : (
        <ul className="list-group">
          {deliveries.map((d) => (
            <li key={d.id} className="list-group-item">
              👨‍💼 <strong>{d.salesmanName}</strong> delivered 
              <strong> {d.qty}</strong> of <strong>{d.productName}</strong>  
              to 🏬 <strong>{d.storeName}</strong>  
              on <em>{d.date}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DeliveriesList;
