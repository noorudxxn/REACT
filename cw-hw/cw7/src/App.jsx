import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [published_year, setPublished_year] = useState("");
  const [genre, setGenre] = useState("");

  const [editId, setEditId] = useState(null);

  const API = "https://worksheet-library.mashupstack.com/books";

  // GET - Fetch all books
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch(API)
      .then((response) => response.json())
      .then((data) => {
        setBooks(data);
      })
      .catch((error) => console.log(error));
  };

  // POST - Add new book
  const addBook = (e) => {
    e.preventDefault();

    const book = {
      title: title,
      author: author,
      published_year: published_year,
      genre: genre,
    };

    if (editId === null) {
      fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(book),
      })
        .then((response) => response.json())
        .then(() => {
          alert("Book added successfully");
          fetchBooks();
          clearForm();
        });
    } else {
      // PUT - Update book
      fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(book),
      })
        .then((response) => response.json())
        .then(() => {
          alert("Book updated successfully");
          fetchBooks();
          clearForm();
        });
    }
  };

  // DELETE - Delete book
  const deleteBook = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      fetch(`${API}/${id}`, {
        method: "DELETE",
      }).then(() => {
        alert("Book deleted successfully");
        fetchBooks();
      });
    }
  };

  // EDIT - Fill form with book details
  const editBook = (book) => {
    setTitle(book.title);
    setAuthor(book.author);
    setPublished_year(book.published_year);
    setGenre(book.genre);
    setEditId(book.id);
  };

  // Clear form
  const clearForm = () => {
    setTitle("");
    setAuthor("");
    setPublished_year("");
    setGenre("");
    setEditId(null);
  };

  return (
    <div className="container">
      <h1>Book Manager App</h1>

      {/* Book Form */}
      <div className="form-container">
        <h2>{editId === null ? "Add New Book" : "Edit Book"}</h2>

        <form onSubmit={addBook}>
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Published Year"
            value={published_year}
            onChange={(e) => setPublished_year(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />

          <button type="submit">
            {editId === null ? "Add Book" : "Update Book"}
          </button>

          {editId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Book List */}
      <div className="list-container">
        <h2>Book List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Published Year</th>
              <th>Genre</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.published_year}</td>
                <td>{book.genre}</td>

                <td>
                  <button onClick={() => editBook(book)}>
                    Edit
                  </button>

                  <button onClick={() => deleteBook(book.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
