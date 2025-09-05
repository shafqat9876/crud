// StockActions.jsx
import React, { useState } from "react";
import { useProducts } from "../context/ProductsContext";
import { useSalesmen } from "../context/SalesmenContext";

const StockActions = () => {
  const { products } = useProducts();
  const { salesmen, editSalesman } = useSalesmen();

  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState("");
  const [salesmanId, setSalesmanId] = useState("");
  const [msg, setMsg] = useState("");

  const handleAssign = () => {
    if (!productId || !qty || !salesmanId) {
      setMsg("Please fill all fields");
      return;
    }

    const salesman = salesmen.find(s => s.id === parseInt(salesmanId));
    if (!salesman) return setMsg("Salesman not found");

    const existing = salesman.assigned?.find(a => a.productId === parseInt(productId));
    let updatedAssigned = [];

    if (existing) {
      updatedAssigned = salesman.assigned.map(a =>
        a.productId === parseInt(productId)
          ? { ...a, quantity: a.quantity + parseInt(qty) }
          : a
      );
    } else {
      updatedAssigned = [...(salesman.assigned || []), { productId: parseInt(productId), quantity: parseInt(qty) }];
    }

    editSalesman(parseInt(salesmanId), { assigned: updatedAssigned });
    setMsg("Stock assigned successfully!");
    setProductId("");
    setQty("");
    setSalesmanId("");
  };

  return (
    <div className="container mt-4">
      <h2>Assign Stock to Salesman</h2>
      {msg && <div className="alert alert-info">{msg}</div>}

      <select className="form-select mb-2" value={productId} onChange={(e) => setProductId(e.target.value)}>
        <option value="">Select Product</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name} (Available: {p.stock})
          </option>
        ))}
      </select>

      <input type="number" className="form-control mb-2" placeholder="Quantity" value={qty} onChange={(e) => setQty(e.target.value)} />

      <select className="form-select mb-2" value={salesmanId} onChange={(e) => setSalesmanId(e.target.value)}>
        <option value="">Select Salesman</option>
        {salesmen.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <button className="btn btn-primary" onClick={handleAssign}>Assign Stock</button>
    </div>
  );
};

export default StockActions;
