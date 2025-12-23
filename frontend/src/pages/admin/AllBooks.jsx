import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import BookCard from "../user/Books/BookCard";

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    author: "",
    genre: "",
    publicationYear: "",
    image: null,
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      // Extract array from API response
      setBooks(res.data.data || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks(); // refresh after delete
    } catch (error) {
      alert("Error deleting book: " + error.message);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">📚 All Books</h2>

        {/* Add Book Button */}
        <Link
          to="/admin/add-book"
          className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition"
        >
          + Add Book
        </Link>
      </div>

      {/* BOOK GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p className="text-gray-600">No books available.</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              fetchBooks={fetchBooks}
              handleDelete={handleDelete}
              setEditingId={setEditingId}
              editingId={editingId}
              editForm={editForm}
              setEditForm={setEditForm}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default AllBooks;
