// src/components/BorrowHistory.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const BorrowHistory = () => {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all borrows (borrowed + returned)
  const fetchBorrows = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please login to see your borrow history");
        setLoading(false);
        return;
      }

      const res = await axios.get("http://localhost:5000/api/borrow/my-borrows", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBorrows(res.data.data || []); // include all statuses
      setError(null);
    } catch (err) {
      console.error("Error fetching borrow history:", err);
      setError(err.response?.data?.message || "Failed to load borrow history");
    } finally {
      setLoading(false);
    }
  };

  // Return a borrowed book
  const handleReturnBook = async (borrowId) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.put(
        `http://localhost:5000/api/borrow/return/${borrowId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.message || "Book returned successfully");

      // Update local state for returned book
      setBorrows(prev =>
        prev.map(b =>
          b._id === borrowId
            ? { ...b, status: "Returned", returnDate: new Date() }
            : b
        )
      );
    } catch (err) {
      console.error("Failed to return book:", err);
      alert(err.response?.data?.message || "Failed to return book");
    }
  };

  useEffect(() => {
    fetchBorrows();
  }, []);

  if (loading)
    return <div className="p-6 text-center text-gray-600">Loading your borrow history...</div>;

  if (error)
    return <div className="p-6 text-center text-red-600 font-medium">{error}</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">My Borrow History</h2>

      {borrows.length === 0 ? (
        <div className="text-center text-gray-600 py-12 bg-gray-50 rounded-lg">
          <p className="text-xl">You haven't borrowed any books yet.</p>
          <p className="mt-2 text-gray-500">Visit catalog to borrow your favorite books!</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["Book Title", "Status", "Borrowed On", "Returned On", "Fine", "Action"].map(head => (
                  <th key={head} className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {borrows.map(b => (
                <tr key={b._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{b.book?.title || "N/A"}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        b.status === "Borrowed"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{new Date(b.borrowDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {b.returnDate ? new Date(b.returnDate).toLocaleDateString() : "-"}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {b.fine > 0 ? <span className="text-red-600 font-medium">{b.fine}</span> : "-"}
                  </td>
                  <td className="px-6 py-4">
                    {b.status === "Borrowed" ? (
                      <button
                        onClick={() => handleReturnBook(b._id)}
                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                      >
                        Return Book
                      </button>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BorrowHistory;
