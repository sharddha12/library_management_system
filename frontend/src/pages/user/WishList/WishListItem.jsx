// components/user/WishListItem.jsx
import React from "react";

export default function WishListItem({ book, onRemove }) {
  return (
    <div
      className="bg-white p-4 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 transition"
    >
      <div>
        <h3 className="font-medium text-gray-800">{book.title}</h3>
        <p className="text-sm text-gray-600">{book.author}</p>
      </div>
      <button
        onClick={() => onRemove(book.id)}
        className="text-red-600 hover:underline text-sm"
      >
        Remove
      </button>
    </div>
  );
}
