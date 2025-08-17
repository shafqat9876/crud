import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const Update = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  // Edit pe click karte hi selected record ka data load hoga
  useEffect(() => {
    axios
      .get(`https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube/${id}`)
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
      })
      .catch((err) => console.error("Error loading data:", err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube/${id}`, {
        name,
        email,
      })
      .then(() => {
        navigate("/read");
      })
      .catch((err) => console.error("Error updating data:", err));
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Update</h1>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="btn-container">
          <button type="submit" className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </>
  );
};

export default Update;
