import React, { useState } from "react";
import { useSalesmen } from "../context/SalesmenContext";
import { useStores } from "../context/StoresContext";
import { useProducts } from "../context/ProductsContext";
import { useDeliveries } from "../context/DeliveriesContext";

const DeliveriesForm = () => {
  const { salesmen } = useSalesmen();
  const { stores } = useStores();
  const { products } = useProducts();
  const { addDelivery } = useDeliveries();

  const [salesmanId, setSalesmanId] = useState("");
  const [storeId, setStoreId] = useState("");
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!salesmanId || !storeId || !productId || qty <= 0) return;

    const salesman = salesmen.find((s) => s.id === parseInt(salesmanId));
    const store = stores.find((s) => s.id === parseInt(storeId));
    const product = products.find((p) => p.id === parseInt(productId));

    addDelivery({
      salesmanName: salesman?.name,
      storeName: store?.name,
      productName: product?.name,
      qty: parseInt(qty),
      date: new Date().toLocaleString(),
    });

    setSalesmanId("");
    setStoreId("");
    setProductId("");
    setQty("");
  };

  return (
    <div className="container mt-3">
      <h3>➕ Add Salesman Delivery</h3>
      <form onSubmit={handleSubmit}>
        <select
          className="form-control mb-2"
          value={salesmanId}
          onChange={(e) => setSalesmanId(e.target.value)}
        >
          <option value="">Select Salesman</option>
          {salesmen.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <select
          className="form-control mb-2"
          value={storeId}
          onChange={(e) => setStoreId(e.target.value)}
        >
          <option value="">Select Store</option>
          {stores.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <select
          className="form-control mb-2"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Quantity"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <button type="submit" className="btn btn-primary w-100">
          Save Delivery
        </button>
      </form>
    </div>
  );
};

export default DeliveriesForm;
