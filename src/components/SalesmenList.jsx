import React, { useState } from "react";
import { useSalesmen } from "../context/SalesmenContext";
import { useProducts } from "../context/ProductsContext";

const SalesmenList = () => {
  const { salesmen, addSalesman, editSalesman, deleteSalesman } = useSalesmen();
  const { products } = useProducts();
  const [newName, setNewName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  return (
    <div className="container mt-3">
      <h2>Salesmen</h2>

      <div className="mb-2">
        <input
          className="form-control mb-1"
          placeholder="Enter name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={() => {
            if (newName) {
              addSalesman(newName);
              setNewName("");
            }
          }}
        >
          Add
        </button>
      </div>

      <ul className="list-group">
        {salesmen.length === 0 ? (
          <li className="list-group-item">No salesmen</li>
        ) : (
          salesmen.map((s) => (
            <li className="list-group-item" key={s.id}>
              {editingId === s.id ? (
                <>
                  <input
                    className="form-control mb-1"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <button
                    className="btn btn-success btn-sm me-1"
                    onClick={() => {
                      editSalesman(s.id, editName);
                      setEditingId(null);
                    }}
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <strong>{s.name}</strong>
                  <button
                    className="btn btn-warning btn-sm me-1"
                    onClick={() => {
                      setEditingId(s.id);
                      setEditName(s.name);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteSalesman(s.id)}
                  >
                    Delete
                  </button>
                </>
              )}

              <ul className="mt-2">
                {Array.isArray(s.assigned) && s.assigned.length > 0 ? (
                  s.assigned.map((a, i) => {
                    const product = products.find((p) => p.id === a.productId);
                    return (
                      <li key={i}>
                        {product ? product.name : "Unknown Product"} — Qty:{" "}
                        {a.quantity}
                      </li>
                    );
                  })
                ) : (
                  <li>No stock assigned</li>
                )}
              </ul>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default SalesmenList;
