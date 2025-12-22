import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function BorrowHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBorrowHistory();
  }, []);

  const fetchBorrowHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please login first");
        return;
      }

      const res = await axios.get("http://localhost:5000/api/borrow/my-borrows", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setHistory(res.data.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load borrow history");
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (borrowId) => {
    if (!window.confirm("Return this book now?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `http://localhost:5000/api/borrows/return/${borrowId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success("Book returned successfully!");
      setHistory((prev) =>
        prev.map((item) =>
          item._id === borrowId ? res.data.data : item
        )
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to return book");
    }
  };

  const calculateDays = (start, end) => {
    const s = new Date(start);
    const e = end ? new Date(end) : new Date();
    return Math.floor((e - s) / (1000 * 60 * 60 * 24));
  };

  if (loading) return <div className="p-10 text-center">Loading history...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Borrow History 📚
          </h1>
          <Link
            to="/user/dashboard"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 overflow-x-auto">
          <table className="w-full border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
                <th className="px-5 py-3 text-left">Book</th>
                <th className="px-5 py-3 text-left">Borrowed</th>
                <th className="px-5 py-3 text-left">Returned</th>
                <th className="px-5 py-3 text-left">Days</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-gray-500">
                    No borrowed books found.
                  </td>
                </tr>
              ) : (
                history.map((item) => {
                  const daysUsed = calculateDays(item.borrowDate, item.returnDate);
                  const isOverdue = !item.returnDate && daysUsed > 14;
                  const fine = isOverdue ? (daysUsed - 14) * 10 : item.fine || 0;

                  return (
                    <tr
                      key={item._id}
                      className={`transition hover:bg-gray-50 border-b`}
                    >
                      <td className="px-5 py-4 font-medium">
                        {item.book?.title || "Unknown Book"}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {new Date(item.borrowDate).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {item.returnDate
                          ? new Date(item.returnDate).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-5 py-4 text-gray-600">{daysUsed} days</td>
                      <td className="px-5 py-4">
                        {item.status === "Returned" ? (
                          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                            Returned
                          </span>
                        ) : isOverdue ? (
                          <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-medium">
                            Overdue • Rs. {fine}
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {item.status !== "Returned" && (
                          <button
                            onClick={() => handleReturn(item._id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                          >
                            Return
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}