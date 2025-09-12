
import React, { useState } from "react";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [newStore, setNewStore] = useState({
    name: "",
    owner: "",
    address: "",
    payment: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editStore, setEditStore] = useState({});

  const handleAdd = () => {
    if (!newStore.name || !newStore.owner || !newStore.address || !newStore.payment) return;
    setStores([...stores, { id: Date.now(), ...newStore }]);
    setNewStore({ name: "", owner: "", address: "", payment: "" });
  };

  const handleSave = (id) => {
    setStores(stores.map(s => (s.id === id ? { ...s, ...editStore } : s)));
    setEditingId(null);
    setEditStore({});
  };

  const handleDelete = (id) => {
    setStores(stores.filter(s => s.id !== id));
  };

  return (
    <div className="container mt-3">
      <h2>Stores</h2>

      {/* Add Store */}
      <div className="mb-3">
        <input
          className="form-control mb-1"
          placeholder="Store Name"
          value={newStore.name}
          onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
        />
        <input
          className="form-control mb-1"
          placeholder="Owner Name"
          value={newStore.owner}
          onChange={(e) => setNewStore({ ...newStore, owner: e.target.value })}
        />
        <input
          className="form-control mb-1"
          placeholder="Address / Area"
          value={newStore.address}
          onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
        />
        <input
          className="form-control mb-1"
          placeholder="Payment Details"
          value={newStore.payment}
          onChange={(e) => setNewStore({ ...newStore, payment: e.target.value })}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add Store
        </button>
      </div>

      {/* Store List */}
      <ul className="list-group">
        {stores.length === 0 ? (
          <li className="list-group-item">No stores available</li>
        ) : (
          stores.map((s) => (
            <li key={s.id} className="list-group-item">
              {editingId === s.id ? (
                <>
                  <input
                    className="form-control mb-1"
                    value={editStore.name || ""}
                    placeholder="Store Name"
                    onChange={(e) => setEditStore({ ...editStore, name: e.target.value })}
                  />
                  <input
                    className="form-control mb-1"
                    value={editStore.owner || ""}
                    placeholder="Owner Name"
                    onChange={(e) => setEditStore({ ...editStore, owner: e.target.value })}
                  />
                  <input
                    className="form-control mb-1"
                    value={editStore.address || ""}
                    placeholder="Address"
                    onChange={(e) => setEditStore({ ...editStore, address: e.target.value })}
                  />
                  <input
                    className="form-control mb-1"
                    value={editStore.payment || ""}
                    placeholder="Payment Details"
                    onChange={(e) => setEditStore({ ...editStore, payment: e.target.value })}
                  />
                  <button className="btn btn-success btn-sm me-1" onClick={() => handleSave(s.id)}>
                    Save
                  </button>
                </>
              ) : (
                <>
                  <strong>{s.name}</strong> | Owner: {s.owner} | Address: {s.address} | Payment: {s.payment}
                  <button
                    className="btn btn-warning btn-sm ms-2"
                    onClick={() => {
                      setEditingId(s.id);
                      setEditStore(s);
                    }}
                  >
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm ms-2" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default StoreList;
