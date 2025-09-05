// src/components/AssetsStore.jsx
import React, { useState } from "react";  
import { useProducts } from "../context/ProductsContext";

const AssetsStore = () => {
  const { products, updateProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");

  const handleSave = (id) => {
    updateProduct(id, {
      name: editName,
      price: parseFloat(editPrice),
      stock: parseInt(editStock),
    });
    setEditingId(null);
  };

  return (
    <div className="container mt-4">
      <h2>Warehouse Assets Store</h2>
      <div className="row">
        {products.length === 0 && <p>No products available</p>}
        {products.map((p) => (
          <div key={p.id} className="col-md-3 mb-3">
            <div className="card border border-dark h-100 p-2">
              {p.img && (
                <div style={{ width: "100%", height: "180px", overflow: "hidden" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}
              <div className="card-body">
                {editingId === p.id ? (
                  <>
                    <input
                      className="form-control mb-1"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Name"
                    />
                    <input
                      type="number"
                      className="form-control mb-1"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      placeholder="Price"
                    />
                    <input
                      type="number"
                      className="form-control mb-1"
                      value={editStock}
                      onChange={(e) => setEditStock(e.target.value)}
                      placeholder="Stock"
                    />
                    <button
                      className="btn btn-success btn-sm me-1"
                      onClick={() => handleSave(p.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <h5 className="card-title">{p.name}</h5>
                    <p className="card-text">Price: ${p.price}</p>
                    <p className="card-text">Stock: {p.stock}</p>
                    <button
                      className="btn btn-warning btn-sm me-1"
                      onClick={() => {
                        setEditingId(p.id);
                        setEditName(p.name);
                        setEditPrice(p.price);
                        setEditStock(p.stock);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteProduct(p.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetsStore;
