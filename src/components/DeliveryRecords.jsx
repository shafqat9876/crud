import React from "react";
import { useDeliveries } from "../context/DeliveriesContext";

const DeliveryRecords = () => {
  const { deliveries = [] } = useDeliveries();

  return (
    <div style={{ padding: "20px" }}>
      <h2>🚚 Delivery Records</h2>
      {deliveries.length === 0 ? (
        <p>No delivery records found</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Salesman</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Store</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Product</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Quantity</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Payment</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d) => (
              <tr key={d.id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{d.salesman}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{d.store}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{d.product}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{d.qty}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{d.payment}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {new Date(d.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DeliveryRecords;
