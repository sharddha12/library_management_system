// src/pages/user/Borrow/ReturnedBooks.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ReturnedBook() {
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReturnedBooks = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setReturnedBooks([]);
        setLoading(false);
        return;
      }

      const res = await axios.get("http://localhost:5000/api/borrow/my-borrows", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Filter only returned books
      const returned = (res.data.data || []).filter(b => b.status === "Returned");
      setReturnedBooks(returned);
    } catch (err) {
      console.error("Error fetching returned books:", err);
      setReturnedBooks([]);
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchReturnedBooks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">📚 Returned Books</h1>
        <p className="text-gray-500 text-sm mt-1">
          All books you have returned successfully
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {["#", "Title", "Author", "Borrowed", "Returned", "Status", "Fine"].map(
                head => (
                  <th
                    key={head}
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={7} className="px-6 py-4">
                    <div className="animate-pulse h-4 bg-gray-200 rounded w-1/2"></div>
                  </td>
                </tr>
              ))
            ) : returnedBooks.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-5xl">🕊️</span>
                    <p className="text-gray-500">You haven’t returned any books yet.</p>
                  </div>
                </td>
              </tr>
            ) : (
              returnedBooks.map((book, idx) => (
                <tr key={book._id || idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{idx + 1}</td>
                  <td className="px-6 py-4 font-medium">{book.book?.title || "N/A"}</td>
                  <td className="px-6 py-4 text-gray-600">{book.book?.author || "N/A"}</td>
                  <td className="px-6 py-4">{new Date(book.borrowDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">{new Date(book.returnDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                      Returned
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">
                    Rs. {book.fine || 0}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
