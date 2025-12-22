import React from "react";
import axios from "axios";

const BorrowBook = ({ bookId, onBorrowed }) => {
  const borrowHandler = async () => {
    try {
      const token = localStorage.getItem("token"); // User token

      const res = await axios.post(
        "http://localhost:5000/api/borrow/borrow",
        { bookId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message);
      onBorrowed(); // callback to refresh borrow history or book list
    } catch (err) {
      alert(err.response?.data?.message || "Error borrowing book");
    }
  };

  return (
    <button
      onClick={borrowHandler}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      Borrow Book
    </button>
  );
};

export default BorrowBook;
