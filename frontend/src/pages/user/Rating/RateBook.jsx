// pages/user/RateBook.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function RateBook() {
  const [rating, setRating] = useState(0);

  const handleRate = (star) => {
    setRating(star);
    alert(`⭐ You rated this book ${star} star(s)!`);
    // API call to save rating can be added here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Rate Book</h1>
          <Link to="/user/dashboard" className="text-blue-600 hover:underline">
            ← Back
          </Link>
        </div>

        {/* Rating Card */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 text-center">
          <h2 className="text-lg font-medium mb-4">How would you rate this book?</h2>
          <div className="flex justify-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRate(star)}
                className={`text-3xl ${
                  star <= rating ? "text-yellow-400" : "text-gray-300"
                } hover:text-yellow-500 transition`}
              >
                ★
              </button>
            ))}
          </div>
          <p className="text-gray-600">
            {rating === 0 ? "No rating yet" : `You rated: ${rating} star(s)`}
          </p>
        </div>
      </div>
    </div>
  );
}
