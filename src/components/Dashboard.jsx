import React from "react"; 
import { useProducts } from "../context/ProductsContext";
import { useStock } from "../context/StockContext";
import { useSalesmen } from "../context/SalesmenContext";

// Import all images from src/components/assets
import biscuitsImg from "./assets/biscuits.jpg";
import bottlesImg from "./assets/bottles.jpg";
import burgerImg from "./assets/burger.jpg";
import cakesImg from "./assets/cakes.jpg";
import cheetoseImg from "./assets/cheetose.jpg";
import cholatesImg from "./assets/cholates.jpg";
import jalleyImg from "./assets/jalley.jpg";
import kurkeImg from "./assets/Kurke.jpg";
import laysImg from "./assets/Lays.jpg";

import papasImg from "./assets/papas.jpg";
import saldesImg from "./assets/saldes.jpg";
import toffesImg from "./assets/toffes.jpg";

const Dashboard = () => {
  const { products = [] } = useProducts();
  const { transactions = [] } = useStock();
  const { salesmen = [] } = useSalesmen();

  // Build a map of product stock starting from base stock
  const stockMap = products.reduce((acc, p) => {
    acc[p.id] = p.stock || 0;
    return acc;
  }, {});

  // Apply stock transactions (delta)
  transactions.forEach(t => {
    if (stockMap[t.productId] !== undefined) {
      stockMap[t.productId] += t.delta;
    }
  });

  // Apply stock assigned to salesmen (subtract from stock)
  salesmen.forEach(s => {
    s.assigned.forEach(a => {
      const product = products.find(p => p.name === a.product);
      if (product && stockMap[product.id] !== undefined) {
        stockMap[product.id] -= a.qty;
      }
    });
  });

  const totalSKUs = products.length;
  const totalStock = Object.values(stockMap).reduce((sum, s) => sum + s, 0);
  const lowStockCount = Object.values(stockMap).filter(s => s < 5).length;

  const recentTx = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);

  // Map product names to imported images
  const imgMap = {
    "Biscuits": biscuitsImg,
    "Bottles": bottlesImg,
    "Burger": burgerImg,
    "Cakes": cakesImg,
    "Cheetose": cheetoseImg,
    "Cholates": cholatesImg,
    "Jalley": jalleyImg,
    "Kurke": kurkeImg,
    "Lays": laysImg,
    
    "Papas": papasImg,
    "Saldes": saldesImg,
    "Toffes": toffesImg
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Dashboard</h2>

      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <h3>Total SKUs</h3>
          <p>{totalSKUs}</p>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <h3>Low Stock (below 5)</h3>
          <p>{lowStockCount}</p>
        </div>
      </div>

      <h3>📦 Products Stock</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", width: "150px", textAlign: "center" }}>
            <img
              src={imgMap[p.name]}
              alt={p.name}
              style={{ width: "100%", height: "100px", objectFit: "cover", marginBottom: "5px" }}
            />
            <div>{p.name}</div>
            <div>Stock: {stockMap[p.id]}</div>
          </div>
        ))}
      </div>

      <h3>👨‍💼 Assignment Stats</h3>
      {salesmen.length === 0 ? (
        <p>No salesmen found</p>
      ) : (
        salesmen.map((s) => (
          <div key={s.id} style={{ marginBottom: "10px" }}>
            <strong>{s.name}</strong>
            <ul>
              {s.assigned.length === 0
                ? <li>No stock assigned</li>
                : s.assigned.map((a, idx) => <li key={idx}>{a.product} — {a.qty}</li>)}
            </ul>
          </div>
        ))
      )}

      <h3>📝 Recent Transactions</h3>
      <ul>
        {recentTx.length === 0 ? <li>No transactions</li> :
          recentTx.map(t => (
            <li key={t.id}>
              {t.date} — {t.productName} — Qty: {t.delta} — {t.reason}
            </li>
          ))
        }
      </ul>
    </div>
  );
};

export default Dashboard;
