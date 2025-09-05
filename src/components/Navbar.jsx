// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        {/* Brand Name */}
        <Link className="navbar-brand" to="/">
          <i className="bi bi-shop me-2"></i>AssetsStore
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item"><Link className="nav-link" to="/">Products List</Link></li>

            <li className="nav-item"><Link className="nav-link" to="/product-form">Product Form</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/categories">Categories</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/salesmen">Salesmen</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/stock-actions">Stock Actions</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/assets-store">AssetsStore</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
