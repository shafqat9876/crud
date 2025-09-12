import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <i className="bi bi-shop me-2"></i> AssetsStore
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
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Products List</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/product-form">Product Form</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/categories">Categories</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/salesmen">Salesmen</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/stock-actions">Stock Actions</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/assets-store">AssetsStore</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/stores">Stores</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/transactions">Transactions</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/deliveries-form">Add Delivery</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/deliveries">Deliveries</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
