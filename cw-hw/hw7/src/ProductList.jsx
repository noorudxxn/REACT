import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ProductList() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const API = "https://worksheet-catalogue.mashupstack.com/products";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios.get(API)
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  };

  const deleteProduct = (id) => {

    if (window.confirm("Are you sure you want to delete this product?")) {

      axios.delete(`${API}/${id}`)
        .then(() => {
          alert("Product deleted successfully");
          fetchProducts();
        })
        .catch(error => {
          console.log(error);
        });

    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Product Catalog</h1>

      <input
        type="text"
        placeholder="Search product by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <Link to="/add">
        <button className="add-btn">Add New Product</button>
      </Link>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredProducts.map(product => (

            <tr key={product.id}>

              <td>{product.id}</td>

              <td>{product.name}</td>

              <td>₹{product.price}</td>

              <td>{product.category}</td>

              <td>{product.quantity}</td>

              <td>

                <Link to={`/edit/${product.id}`}>
                  <button className="edit-btn">Edit</button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

    </div>
  );
}

export default ProductList;