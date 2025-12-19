// pages/user/BorrowHistory.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// Sample Data
const sampleHistory = [
  { id: 1, book: "1984", borrowed: "2025-10-01", returned: "2025-10-15" },
  { id: 2, book: "The Great Gatsby", borrowed: "2025-09-20", returned: null },
  { id: 3, book: "To Kill a Mockingbird", borrowed: "2025-08-10", returned: "2025-08-25" },
  { id: 4, book: "The Catcher in the Rye", borrowed: "2025-07-01", returned: "2025-07-14" },
  { id: 5, book: "Pride and Prejudice", borrowed: "2025-06-15", returned: null },
];

export default function BorrowHistory() {
  const [history, setHistory] = useState(sampleHistory);

  const calculateDays = (start, end) => {
    const s = new Date(start);
    const e = end ? new Date(end) : new Date();
    return Math.floor((e - s) / (1000 * 60 * 60 * 24));
  };

  const handleReturn = (id) => {
    const today = new Date().toISOString().split("T")[0];
    const updated = history.map((item) =>
      item.id === id ? { ...item, returned: today } : item
    );
    setHistory(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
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

        {/* Card Wrapper */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
                <th className="px-5 py-3 text-left">Book</th>
                <th className="px-5 py-3 text-left">Borrowed</th>
                <th className="px-5 py-3 text-left">Returned</th>
                <th className="px-5 py-3 text-left">Days Used</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {history.map((item, i) => {
                const daysUsed = calculateDays(item.borrowed, item.returned);
                const isOverdue = !item.returned && daysUsed > 14;
                const fine = isOverdue ? (daysUsed - 14) * 10 : 0;

                return (
                  <tr
                    key={item.id}
                    className={`transition hover:bg-gray-50 ${
                      i % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {item.book}
                    </td>

                    <td className="px-5 py-4 text-gray-600">{item.borrowed}</td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.returned || "—"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {daysUsed} days
                    </td>

                    <td className="px-5 py-4">
                      {item.returned ? (
                        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                          Returned
                        </span>
                      ) : isOverdue ? (
                        <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-medium">
                          Overdue • Fine Rs. {fine}
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">
                          Active
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      {!item.returned && (
                        <button
                          onClick={() => handleReturn(item.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                        >
                          Return
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* If empty */}
          {history.length === 0 && (
            <p className="text-center py-6 text-gray-500">
              No borrowed books found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
