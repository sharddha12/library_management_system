import React, { useEffect, useState } from "react";
import axios from "axios";
import ReturnBook from "./ReturnBook";

const BorrowHistory = () => {
  const [borrows, setBorrows] = useState([]);

  const fetchBorrows = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/borrow/my-borrows", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBorrows(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBorrows();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">My Borrow History</h2>
      {borrows.length === 0 && <p>No borrowed books yet.</p>}
      <div className="space-y-4">
        {borrows.map((b) => (
          <div key={b._id} className="border p-4 rounded shadow flex justify-between items-center">
            <div>
              <p>📘 <strong>{b.book.title}</strong></p>
              <p>Status: {b.status}</p>
              <p>Borrowed on: {new Date(b.borrowDate).toLocaleDateString()}</p>
              {b.status === "Returned" && <p>Returned on: {new Date(b.returnDate).toLocaleDateString()}</p>}
              {b.fine > 0 && <p className="text-red-600">Fine: ${b.fine}</p>}
            </div>

            <div>
              {b.status === "Borrowed" && <ReturnBook borrowId={b._id} onReturned={fetchBorrows} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BorrowHistory;
