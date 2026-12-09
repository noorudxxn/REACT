import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProduct() {

  const navigate = useNavigate();

  const API = "https://worksheet-catalogue.mashupstack.com/products";

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");

  const addProduct = (e) => {

    e.preventDefault();

    const product = {
      name: name,
      price: Number(price),
      category: category,
      quantity: Number(quantity)
    };

    axios.post(API, product)
      .then(() => {
        alert("Product added successfully");
        navigate("/");
      })
      .catch(error => {
        console.log(error);
      });

  };

  return (
    <div className="form-container">

      <h1>Add Product</h1>

      <form onSubmit={addProduct}>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          step="0.01"
          min="0"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          min="0"
        />

        <button type="submit" className="submit-btn">
          Add Product
        </button>

      </form>

    </div>
  );
}

export default AddProduct;