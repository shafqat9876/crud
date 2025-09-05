import React, { useState, useEffect } from "react"; 
import { useProducts } from "../context/ProductsContext";
import { useNavigate, useParams } from "react-router-dom";

// Import product images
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

function Update() {
  const { id } = useParams();
  const { products, setProducts, categories } = useProducts();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));

  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [categoryId, setCategoryId] = useState(1);
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  // Map product names to images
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

  useEffect(() => {
    if (product) {
      setName(product.name);
      setSku(product.sku);
      setCategoryId(product.categoryId);
      setPrice(product.price);
      setStock(product.stock);
    }
  }, [product]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedProducts = products.map(p =>
      p.id === product.id 
        ? { 
            ...p, 
            name, 
            sku, 
            categoryId: parseInt(categoryId), 
            price: parseFloat(price), 
            stock: parseInt(stock),
            image: imgMap[name] || p.image || null
          } 
        : p
    );
    setProducts(updatedProducts);
    navigate("/read");
  };

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="container mt-4">
      <h2>Update Product</h2>
      <form onSubmit={handleUpdate}>
        <input 
          className="form-control mb-2"
          placeholder="Name" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          required 
        />
        <input 
          className="form-control mb-2"
          placeholder="SKU" 
          value={sku} 
          onChange={e => setSku(e.target.value)} 
          required 
        />
        <select 
          className="form-select mb-2"
          value={categoryId} 
          onChange={e => setCategoryId(e.target.value)}
        >
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <input 
          className="form-control mb-2"
          type="number" 
          placeholder="Price" 
          value={price} 
          onChange={e => setPrice(e.target.value)} 
          required 
        />
        <input 
          className="form-control mb-2"
          type="number" 
          placeholder="Stock" 
          value={stock} 
          onChange={e => setStock(e.target.value)} 
          required 
        />
        <button type="submit" className="btn btn-primary">Update Product</button>
      </form>
    </div>
  );
}

export default Update;
