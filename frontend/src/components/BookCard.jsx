import React from "react";

const BookCard = ({ book, onEdit, onDelete }) => {
  return (
    <div className="border rounded-xl shadow-md p-4 w-64">
      <img src={`http://localhost:5000${book.image}`} alt={book.title} className="h-48 w-full object-cover rounded-md" />
      <h2 className="font-bold mt-2">{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Available: {book.available}</p>
      <div className="flex justify-between mt-2">
        <button onClick={() => onEdit(book)} className="text-blue-500">Edit</button>
        <button onClick={() => onDelete(book._id)} className="text-red-500">Delete</button>
      </div>
    </div>
  );
};

export default BookCard;
