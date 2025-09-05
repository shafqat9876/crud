// src/context/ProductsContext.jsx
import React, { createContext, useContext, useState } from "react";

// Images imports
import biscuitsImg from "../components/assets/biscuits.jpg";
import bottlesImg from "../components/assets/bottles.jpg";
import burgerImg from "../components/assets/burger.jpg";
import cakesImg from "../components/assets/cakes.jpg";
import cheetoseImg from "../components/assets/cheetose.jpg";
import cholatesImg from "../components/assets/cholates.jpg";
import jalleyImg from "../components/assets/jalley.jpg";
import kurkeImg from "../components/assets/Kurke.jpg";
import laysImg from "../components/assets/Lays.jpg";
import papasImg from "../components/assets/papas.jpg";
import saldesImg from "../components/assets/saldes.jpg";
import toffesImg from "../components/assets/toffes.jpg";

const ProductsContext = createContext();
export const useProducts = () => useContext(ProductsContext);

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: 1, name: "Biscuits", img: biscuitsImg, stock: 50, price: 20 },
    { id: 2, name: "Bottles", img: bottlesImg, stock: 30, price: 50 },
    { id: 3, name: "Burger", img: burgerImg, stock: 40, price: 100 },
    { id: 4, name: "Cakes", img: cakesImg, stock: 25, price: 200 },
    { id: 5, name: "Cheetose", img: cheetoseImg, stock: 60, price: 30 },
    { id: 6, name: "Cholates", img: cholatesImg, stock: 80, price: 40 },
    { id: 7, name: "Jalley", img: jalleyImg, stock: 70, price: 35 },
    { id: 8, name: "Kurke", img: kurkeImg, stock: 55, price: 25 },
    { id: 9, name: "Lays", img: laysImg, stock: 90, price: 45 },
    { id: 10, name: "Papas", img: papasImg, stock: 100, price: 20 },
    { id: 11, name: "Saldes", img: saldesImg, stock: 60, price: 15 },
    { id: 12, name: "Toffes", img: toffesImg, stock: 75, price: 10 },
  ]);

  const addProduct = (product) => setProducts([...products, product]);
  const updateProduct = (id, updated) =>
    setProducts(products.map(p => (p.id === id ? { ...p, ...updated } : p)));
  const deleteProduct = (id) =>
    setProducts(products.filter(p => p.id !== id));

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  );
};
