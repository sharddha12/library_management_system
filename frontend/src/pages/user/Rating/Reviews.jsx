// pages/user/Review.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Review() {
  const [review, setReview] = useState("");

  const handleSubmit = () => {
    if (!review.trim()) {
      alert("❌ Please write a review before submitting.");
      return;
    }
    // API call to save review can be added here
    alert("✅ Your review has been submitted!");
    setReview(""); // clear textarea
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Write a Review</h1>
          <Link to="/user/dashboard" className="text-blue-600 hover:underline">
            ← Back
          </Link>
        </div>

        {/* Review Card */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <label className="block text-sm font-medium mb-2 text-gray-700">
            Your Review
          </label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-100 outline-none resize-none"
            placeholder="Write your thoughts about this book..."
          />
          <button
            onClick={handleSubmit}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
}
