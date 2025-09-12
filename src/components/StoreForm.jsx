
import React, { useState } from "react";

const StoreForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    owner: "",
    address: "",
    payment: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.owner || !form.address || !form.payment) return;
    onAdd({ id: Date.now(), ...form });
    setForm({ name: "", owner: "", address: "", payment: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input
        className="form-control mb-1"
        placeholder="Store Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="form-control mb-1"
        placeholder="Owner Name"
        value={form.owner}
        onChange={(e) => setForm({ ...form, owner: e.target.value })}
      />
      <input
        className="form-control mb-1"
        placeholder="Address / Area"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <input
        className="form-control mb-1"
        placeholder="Payment Details"
        value={form.payment}
        onChange={(e) => setForm({ ...form, payment: e.target.value })}
      />
      <button className="btn btn-primary" type="submit">
        Add Store
      </button>
    </form>
  );
};

export default StoreForm;

