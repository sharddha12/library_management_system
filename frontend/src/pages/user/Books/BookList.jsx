import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../Books/BookCard";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBorrow = (book) => {
    alert(`✅ You borrowed "${book.title}"`);
    // Here you can call backend API to save borrow info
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
              isAdmin={false}        // user view
              onBorrow={handleBorrow} // borrow function
            />
          ))
        )}
      </div>
    </div>
  );
}
