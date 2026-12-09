import React, { useState } from 'react';
import './App.css';
function App() {

  const [books, setBooks] = useState([
    {
      id: 1,
      bookName: "Harry Potter",
      authorName: "J.K. Rowling",
      publishDate: "1997-06-26"
    },
    {
      id: 2,
      bookName: "The Hobbit",
      authorName: "J.R.R. Tolkien",
      publishDate: "1937-09-21"
    }
  ]);

  const [bookName, setBookName] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [publishDate, setPublishDate] = useState("");

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);
  const [editBookName, setEditBookName] = useState("");

  // Add Book
  const addBook = () => {

    if (bookName.trim() === "") {
      alert("Book name cannot be empty");
      return;
    }

    const newBook = {
      id: books.length + 1,
      bookName: bookName,
      authorName: authorName,
      publishDate: publishDate
    };

    setBooks([...books, newBook]);

    setBookName("");
    setAuthorName("");
    setPublishDate("");
  };

  // Delete Book
  const deleteBook = (id) => {

    const updatedBooks = books.filter((book) => book.id !== id);

    setBooks(updatedBooks);
  };

  // Edit Book
  const editBook = (book) => {

    setEditId(book.id);
    setEditBookName(book.bookName);
  };

  // Save Book
  const saveBook = (id) => {

    if (editBookName.trim() === "") {
      alert("Book name cannot be empty");
      return;
    }

    const updatedBooks = books.map((book) =>
      book.id === id
        ? { ...book, bookName: editBookName }
        : book
    );

    setBooks(updatedBooks);

    setEditId(null);
    setEditBookName("");
  };

  // Cancel Edit
  const cancelEdit = () => {

    setEditId(null);
    setEditBookName("");
  };

  // Search Books
  const filteredBooks = books.filter((book) =>
    book.bookName.toLowerCase().includes(search.toLowerCase()) ||
    book.authorName.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div>

      <h1>Book List Management App</h1>

      {/* Add Book Form */}

      <h2>Add New Book</h2>

      <input
        type="text"
        placeholder="Book Name"
        value={bookName}
        onChange={(e) => setBookName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Author Name"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
      />

      <input
        type="date"
        value={publishDate}
        onChange={(e) => setPublishDate(e.target.value)}
      />

      <button onClick={addBook}>Add Book</button>

      <hr />

      {/* Search */}

      <h2>Book List</h2>

      <input
        type="text"
        placeholder="Search by book or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Book Table */}

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author Name</th>
            <th>Publish Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredBooks.length === 0 ? (

            <tr>
              <td colSpan="5">No books found</td>
            </tr>

          ) : (

            filteredBooks.map((book) => (

              <tr key={book.id}>

                <td>{book.id}</td>

                <td>

                  {editId === book.id ? (

                    <input
                      type="text"
                      value={editBookName}
                      onChange={(e) =>
                        setEditBookName(e.target.value)
                      }
                    />

                  ) : (

                    book.bookName

                  )}

                </td>

                <td>{book.authorName}</td>

                <td>{book.publishDate}</td>

                <td>

                  {editId === book.id ? (

                    <>
                      <button onClick={() => saveBook(book.id)}>
                        Save
                      </button>

                      <button onClick={cancelEdit}>
                        Cancel
                      </button>
                    </>

                  ) : (

                    <>
                      <button onClick={() => editBook(book)}>
                        Edit
                      </button>

                      <button onClick={() => deleteBook(book.id)}>
                        Delete
                      </button>
                    </>

                  )}

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default App;