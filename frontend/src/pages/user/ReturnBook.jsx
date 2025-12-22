import React from "react";
import axios from "axios";

const ReturnBook = ({ borrowId, onReturned }) => {
  const returnHandler = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `http://localhost:5000/api/borrow/return/${borrowId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert(res.data.message);
      onReturned(); // refresh borrow history
    } catch (err) {
      alert(err.response?.data?.message || "Error returning book");
    }
  };

  return (
    <button
      onClick={returnHandler}
      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
    >
      Return
    </button>
  );
};

export default ReturnBook;
