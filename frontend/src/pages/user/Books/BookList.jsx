import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../Books/BookCard";
import { toast } from "react-hot-toast";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setFetching(true);
      const res = await axios.get("http://localhost:5000/api/books");
      console.log("Books API response:", res.data);

      const booksArray = Array.isArray(res.data)
        ? res.data
        : res.data.data || []; // <-- important: extract 'data' array
      setBooks(booksArray);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load books");
      setBooks([]);
    } finally {
      setFetching(false);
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
      <h2 className="text-3xl font-bold mb-6">Browse Books</h2>

      {fetching ? (
        <p>Loading books...</p>
      ) : books.length === 0 ? (
        <p>No books available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              onBorrow={handleBorrow} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
