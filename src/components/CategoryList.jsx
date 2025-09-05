import React, { useState } from "react";
import { useCategories } from "../context/CategoryContext";

const CategoryList = () => {
  const { categories, addCategory, editCategory, deleteCategory } = useCategories();
  const [newName, setNewName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const handleAdd = () => {
    if (!newName) return;
    addCategory(newName);
    setNewName("");
  };

  const handleSave = (id) => {
    if (!editName) return;
    editCategory(id, editName);
    setEditId(null);
    setEditName("");
  };

  return (
    <div className="container mt-3">
      <h2>Categories</h2>

      <div className="mb-3 d-flex">
        <input
          className="form-control me-2"
          placeholder="New Category"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
      </div>

      <ul className="list-group">
        {categories.map((c) => (
          <li
            key={c.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {editId === c.id ? (
              <div className="d-flex w-100">
                <input
                  className="form-control me-2"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => handleSave(c.id)}
                >
                  Save
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => { setEditId(null); setEditName(""); }}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span>{c.name}</span>
                <div>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => { setEditId(c.id); setEditName(c.name); }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteCategory(c.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;
