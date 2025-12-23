import React from "react";

const BookCard = ({ book, onBorrow }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl w-64">
      <div className="h-48 overflow-hidden">
        <img
          src={`http://localhost:5000${book.image}`}
          alt={book.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-1 text-gray-800">{book.title}</h2>
        <p className="text-gray-600 mb-2">Author: {book.author}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-700">
            Available: <span className="font-bold text-green-600">{book.quantity}</span> /{" "}
            <span className="font-bold text-gray-800">{book.quantity}</span>
          </span>
        </div>

        {onBorrow && (
          <button
            onClick={() => onBorrow(book)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl transition duration-200 shadow-md hover:shadow-lg"
          >
            Borrow
          </button>
        )}
      </div>
    </div>
  );
};

export default BookCard;
