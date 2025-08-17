import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(
      "https://68a1670a6f8c17b8f5d9bf48.mockapi.io/crud-youtube",
      { name, email }
    )
    .then((res) => {
      console.log("Data Saved:", res.data);
      setName("");
      setEmail("");
      navigate("/read");   // save hone ke baad read page pr le jayega
    })
    .catch((err) => {
      console.error("Error:", err);
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
       
          <h1>Register</h1>
         
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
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
          <label htmlFor="email" className="form-label">Email address</label>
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
          <button type="submit" className="btn btn-success">Submit</button>
        </div>
      </form>
    </>
  );
};

export default Create;
