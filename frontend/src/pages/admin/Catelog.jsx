// src/pages/admin/Catalog.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Catalog() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    // Replace with your backend API endpoint
    axios.get("http://localhost:5000/api/books")
      .then(res => {
        console.log(res.data); // Check backend response in console
        // If backend returns { books: [...] }
        if (res.data.books) {
          setBooks(res.data.books);
        } else if (Array.isArray(res.data)) {
          setBooks(res.data);
        } else {
          setBooks([]); // fallback
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-black text-white flex flex-col">
        <div className="p-6 text-2xl font-bold">BookWorm</div>
        <nav className="flex-1">
          <ul>
            <li className="p-4 hover:bg-gray-800 cursor-pointer">
              <Link to="/admin/dashboard">Dashboard</Link>
            </li>
            <li className="p-4 hover:bg-gray-800 cursor-pointer">
              <Link to="/admin/books">Books</Link>
            </li>
            <li className="p-4 hover:bg-gray-800 cursor-pointer">
              <Link to="/admin/catalog">Catalog</Link>
            </li>
            <li className="p-4 hover:bg-gray-800 cursor-pointer">
              <Link to="/admin/users">Users</Link>
            </li>
            <li className="p-4 hover:bg-gray-800 cursor-pointer">
              <Link to="/admin/add-book">Add New Admin</Link>
            </li>
          </ul>
        </nav>
        <div className="p-4 cursor-pointer hover:bg-gray-800">Log Out</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Catalog</h1>
          <span className="text-gray-600">Admin</span>
        </div>

        {/* Table */}
        <div className="bg-white shadow rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Available</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {Array.isArray(books) && books.length > 0 ? (
                books.map((book, idx) => (
                  <tr key={book._id || idx}>
                    <td className="px-6 py-4 whitespace-nowrap">{idx + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{book.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{book.author}</td>
                    <td className="px-6 py-4 whitespace-nowrap">${book.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {book.available ? (
                        <span className="text-green-600 font-semibold">Yes</span>
                      ) : (
                        <span className="text-red-600 font-semibold">No</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No books available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
