import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../Books/BookCard";

export default function BorrowBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Use environment variable for backend URL (production-ready)
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  // Fetch all books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/books`);
      setBooks(res.data); // assuming res.data is array of books
    } catch (err) {
      console.error("Error fetching books:", err);
      alert("❌ Failed to load books. Please try again later.");
    }
  };

  const handleBorrow = async (book) => {
    if (!book?._id) return alert("Invalid book");

    if (!window.confirm(`Borrow "${book.title}"?`)) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token"); // get JWT from localStorage
      if (!token) {
        alert("❌ You must log in first!");
        return;
      }

      const res = await axios.post(
        `${API_BASE}/api/borrow/borrow`,
        { bookId: book._id },
        {
          headers: {
            Authorization: `Bearer ${token}`, // JWT in header
          },
        }
      );

      alert(`✅ ${res.data.message}`);

      // Update UI to show book as borrowed
      setBooks(books.map(b =>
        b._id === book._id ? { ...b, available: false } : b
      ));

    } catch (err) {
      const msg = err.response?.data?.message || "Failed to borrow book";
      alert(`❌ ${msg}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">📚 Borrow Books</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p className="text-gray-600">No books available.</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              isAdmin={false}
              onBorrow={handleBorrow}
              disabled={loading || book.available === false} // disable button if borrowed
            />
          ))
        )}
      </div>
    </div>
  );
}
