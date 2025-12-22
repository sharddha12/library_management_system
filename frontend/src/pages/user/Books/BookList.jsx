import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../Books/BookCard";
import { toast } from "react-hot-toast"; // recommended (or use alert)

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load books");
    }
  };

  const handleBorrow = async (book) => {
    if (!localStorage.getItem("token")) {
      toast.error("Please login first!");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/api/borrow/borrow",
        { bookId: book._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success(`You borrowed "${book.title}"!`);
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">📚 Browse Books</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p>No books available.</p>
        ) : (
          books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              isAdmin={false}
              onBorrow={handleBorrow}
              disabled={loading} // optional: disable while borrowing
            />
          ))
        )}
      </div>
    </div>
  );
}