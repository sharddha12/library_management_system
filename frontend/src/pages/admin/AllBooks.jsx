import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaEdit, FaTrashAlt, FaPlus, FaSearch } from "react-icons/fa";

const AllBooks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data.data || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`);
        fetchBooks();
      } catch (error) {
        alert("Error deleting book: " + error.message);
      }
    }
  };

  return (
    <div className="p-8 bg-white min-h-screen">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Book Management</h2>
        
        <div className="flex items-center gap-4">
          <Link
            to="/admin/add-book"
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition shadow-sm"
          >
            <FaPlus size={14} /> Add Book
          </Link>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search books..." 
              className="pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400"
            />
            <FaSearch className="absolute right-3 top-3 text-gray-400" size={14} />
          </div>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-semibold">
              <th className="p-4 border-b">ID</th>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Author</th>
              <th className="p-4 border-b">Quantity</th>
              <th className="p-4 border-b">Price</th>
              <th className="p-4 border-b">Availability</th>
              <th className="p-4 border-b text-center">Record Book</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {books.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-10 text-center text-gray-500">
                  No books available.
                </td>
              </tr>
            ) : (
              books.map((book, index) => (
                <tr key={book._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-medium text-gray-800">{book.title}</td>
                  <td className="p-4">{book.author}</td>
                  <td className="p-4">{book.quantity || 0}</td>
                  <td className="p-4">${book.price || "0.00"}</td>
                  <td className="p-4">
                    <span className="text-green-600">Available</span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-4">
                      {/* Edit Icon */}
                      <Link to={`/admin/edit-book/${book._id}`} className="text-gray-700 hover:text-blue-600">
                        <FaEdit size={18} />
                      </Link>
                      {/* Delete Icon */}
                      <button 
                        onClick={() => handleDelete(book._id)}
                        className="text-gray-700 hover:text-red-600"
                      >
                        <FaTrashAlt size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllBooks;