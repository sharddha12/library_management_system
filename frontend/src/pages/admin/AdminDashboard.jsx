// src/components/pages/Admin/Dashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [totalBooks, setTotalBooks] = useState(0);

  const fetchBooks = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/books");
      setTotalBooks(data.length);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {   
    fetchBooks();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-6 rounded shadow flex flex-col items-center justify-center">
          <h2 className="text-xl font-semibold">Total Books</h2>
          <p className="text-3xl mt-2">{totalBooks}</p>
        </div>

        {/* Add more cards later for users, borrowed books, etc. */}
      </div>
    </div>
  );
};

export default AdminDashboard;
