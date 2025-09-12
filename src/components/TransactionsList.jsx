import React, { useState } from "react";
import { useTransactions } from "../context/TransactionsContext";
import { useStores } from "../context/StoresContext";

const TransactionsList = () => {
  const { transactions, addTransaction } = useTransactions();
  const { stores } = useStores();

  const [selectedStore, setSelectedStore] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    if (selectedStore && amount) {
      addTransaction({
        storeId: selectedStore,
        amount: Number(amount),
      });
      setSelectedStore("");
      setAmount("");
    }
  };

  const getStoreName = (id) => {
    const store = stores.find((s) => s.id === Number(id));
    return store ? store.name : "Unknown Store";
  };

  return (
    <div>
      <h2>Transactions</h2>
      <div className="mb-3">
        <label className="form-label">Choose Store</label>
        <select
          className="form-select"
          value={selectedStore}
          onChange={(e) => setSelectedStore(e.target.value)}
        >
          <option value="">-- Select Store --</option>
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Amount</label>
        <input
          type="number"
          className="form-control"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <button className="btn btn-primary mb-3" onClick={handleAdd}>
        Add Transaction
      </button>

      <ul className="list-group">
        {transactions.map((t) => (
          <li key={t.id} className="list-group-item">
            {getStoreName(t.storeId)} — ${t.amount}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransactionsList;
