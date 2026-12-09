import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Electronics Store</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Product</Link>
      </div>
    </nav>
  );
}

export default Navbar;