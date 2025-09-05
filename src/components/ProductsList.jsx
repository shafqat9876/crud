// src/components/ProductsList.jsx
import React, { useState } from "react";
import { useProducts } from "../context/ProductsContext";

const ProductsList = () => {
  const { products, updateProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editStock, setEditStock] = useState(0);
  const [editPrice, setEditPrice] = useState(0);

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditStock(p.stock);
    setEditPrice(p.price);
  };

  const saveEdit = (id) => {
    updateProduct(id, { name: editName, stock: editStock, price: editPrice });
    setEditingId(null);
  };

  return (
    <div className="container mt-3">
      <h2>Products</h2>
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-3 mb-3">
            <div className="card h-100 border border-dark">
              {/* Fixed image size */}
              {p.img && (
                <div style={{ width: "100%", height: "180px", overflow: "hidden" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}
              <div className="card-body d-flex flex-column">
                {editingId === p.id ? (
                  <>
                    <input
                      className="form-control mb-1"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                    <input
                      type="number"
                      className="form-control mb-1"
                      value={editStock}
                      onChange={(e) => setEditStock(Number(e.target.value))}
                    />
                    <input
                      type="number"
                      className="form-control mb-1"
                      value={editPrice}
                      onChange={(e) => setEditPrice(Number(e.target.value))}
                    />
                    <div className="mt-auto">
                      <button
                        className="btn btn-success btn-sm me-1"
                        onClick={() => saveEdit(p.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h5>{p.name}</h5>
                    <p>Stock: {p.stock}</p>
                    <p>Price: {p.price}</p>
                    <div className="mt-auto">
                      <button
                        className="btn btn-warning btn-sm me-1"
                        onClick={() => startEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(p.id)}
                      >
                        Delete
                      </button>
                    </div>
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

export default ProductsList;
