import React, { useState } from "react";
import { useProducts } from "../context/ProductsContext";

// Import all asset images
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

// Map product names to images
const assets = [
  { name: "Biscuits", img: biscuitsImg },
  { name: "Bottles", img: bottlesImg },
  { name: "Burger", img: burgerImg },
  { name: "Cakes", img: cakesImg },
  { name: "Cheetose", img: cheetoseImg },
  { name: "Cholates", img: cholatesImg },
  { name: "Jalley", img: jalleyImg },
  { name: "Kurke", img: kurkeImg },
  { name: "Lays", img: laysImg },
  
  { name: "Papas", img: papasImg },
  { name: "Saldes", img: saldesImg },
  { name: "Toffes", img: toffesImg }
];

const Create = () => {
  const { addProduct } = useProducts();
  const [form, setForm] = useState({ name: "", sku: "", price: "", stock: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.sku) return;

    // Get image for the product name
    const asset = assets.find(a => a.name === form.name);
    const image = asset ? asset.img : null;

    addProduct({
      name: form.name,
      sku: form.sku,
      price: Number(form.price),
      stock: Number(form.stock),
      image
    });

    setForm({ name: "", sku: "", price: "", stock: "" });
  };

  return (
    <div className="container mt-4">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="SKU"
          value={form.sku}
          onChange={(e) => setForm({ ...form, sku: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          className="form-control mb-2"
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
        />
        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>
    </div>
  );
};

export default Create;
