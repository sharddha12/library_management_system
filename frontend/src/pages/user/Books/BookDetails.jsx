// src/components/pages/user/Books/BookDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { FaHeart, FaRegHeart, FaStar, FaShareAlt } from "react-icons/fa";

export default function BookDetail() {
  const { id } = useParams();
  const [wish, setWish] = useState(false);

  const toggleWishlist = () => setWish(!wish);

  // Dummy book data
  const books = [
    {
      id: 1,
      title: "1984",
      author: "George Orwell",
      genre: "Dystopian",
      description:
        "A chilling novel that explores totalitarianism, surveillance, and individuality in a dystopian society.",
      image: "",
      rating: 4,
      available: true,
    },
    {
      id: 2,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      genre: "Romance",
      description:
        "A classic love story exploring societal norms and class differences.",
      image: "",
      rating: 5,
      available: false,
    },
    {
      id: 3,
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      genre: "Classic",
      description:
        "A tragic story of wealth, love, and the American dream in the roaring twenties.",
      image: "",
      rating: 4,
      available: true,
    },
  ];

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Book not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6 relative">

        {/* Back Button */}
        <Link
          to="/user/books"
          className="text-blue-600 text-sm hover:underline absolute top-4 left-4"
        >
          ← Back to Books
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-4 right-4 text-red-600 text-xl"
        >
          {wish ? <FaHeart /> : <FaRegHeart />}
        </button>

        {/* Share Button */}
        <button
          className="absolute top-4 right-12 text-gray-600 text-xl hover:text-gray-800"
        >
          <FaShareAlt />
        </button>

        {/* Book Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">{book.title}</h1>
          <p className="text-gray-600 text-lg">by {book.author}</p>

          {/* Genre Tag */}
          <span className="mt-2 inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
            {book.genre}
          </span>
        </div>

        {/* Book Image Placeholder */}
        <div className="w-full h-56 bg-gray-200 rounded-lg flex items-center justify-center mb-6">
          {book.image ? (
            <img
              src={book.image}
              alt={book.title}
              className="h-full w-full object-cover rounded-lg"
            />
          ) : (
            <span className="text-gray-500">No Image Available</span>
          )}
        </div>

        {/* Rating */}
        <div className="flex justify-center gap-1 text-yellow-500 text-xl mb-4">
          {[...Array(book.rating)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>

        {/* Description */}
        <p className="text-gray-700 text-md leading-relaxed mb-6">
          {book.description}
        </p>

        {/* Availability Tag */}
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm mb-6 ${
            book.available
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {book.available ? "Available" : "Borrowed"}
        </span>

        {/* Borrow Button */}
        <div className="mt-4">
          {book.available ? (
            <Link
              to={`/user/book/${book.id}/borrow`}
              className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg text-lg hover:bg-blue-700 transition"
            >
              Borrow Now
            </Link>
          ) : (
            <button
              disabled
              className="block w-full text-center bg-gray-400 text-white py-2 rounded-lg text-lg cursor-not-allowed"
            >
              Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
