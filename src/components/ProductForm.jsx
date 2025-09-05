// ProductForm.jsx
import React, { useState } from "react";
import { useProducts } from "../context/ProductsContext";

// Images imports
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

const ProductForm = () => {
  const { addProduct } = useProducts();
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !sku || !price) return;

    const image = imgMap[name] || null; // fallback if image not in map

    addProduct({
      name,
      sku,
      price: Number(price),
      stock: Number(stock),
      img: image // store in same field as used in ProductsList
    });

    setName(""); setSku(""); setPrice(""); setStock("");
  };

  return (
    <div className="container mt-4">
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="form-control mb-2" placeholder="SKU" value={sku} onChange={e => setSku(e.target.value)} />
        <input className="form-control mb-2" type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <input className="form-control mb-2" type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
        <button type="submit" className="btn btn-primary">Add Product</button>
      </form>
    </div>
  );
};

export default ProductForm;
