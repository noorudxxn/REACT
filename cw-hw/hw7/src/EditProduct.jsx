import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const API = "https://worksheet-catalogue.mashupstack.com/products";

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {

    axios.get(`${API}/${id}`)
      .then(response => {

        const product = response.data;

        setName(product.name);
        setPrice(product.price);
        setCategory(product.category);
        setQuantity(product.quantity);

      })
      .catch(error => {
        console.log(error);
      });

  }, [id]);

  const updateProduct = (e) => {

    e.preventDefault();

    const product = {
      name: name,
      price: Number(price),
      category: category,
      quantity: Number(quantity)
    };

    axios.put(`${API}/${id}`, product)
      .then(() => {
        alert("Product updated successfully");
        navigate("/");
      })
      .catch(error => {
        console.log(error);
      });

  };

  return (
    <div className="form-container">

      <h1>Edit Product</h1>

      <form onSubmit={updateProduct}>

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
          Update Product
        </button>

      </form>

    </div>
  );
}

export default EditProduct;