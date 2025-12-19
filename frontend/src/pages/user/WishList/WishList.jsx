// pages/user/WishList.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

export default function WishList() {
  // 1️⃣ Convert static wishlist to state so we can modify it
  const [wishlist, setWishlist] = useState([
    { id: 1, title: "Pride and Prejudice", author: "Jane Austen" },
    { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 3, title: "1984", author: "George Orwell" },
    { id: 4, title: "The Catcher in the Rye", author: "J.D. Salinger" },
    { id: 5, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 6, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 7, title: "The Alchemist", author: "Paulo Coelho" },
    { id: 8, title: "Atomic Habits", author: "James Clear" },
    { id: 9, title: "The Power of Now", author: "Eckhart Tolle" },
    { id: 10, title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki" },
    { id: 11, title: "Think and Grow Rich", author: "Napoleon Hill" },
    { id: 12, title: "Deep Work", author: "Cal Newport" },
    { id: 13, title: "Becoming", author: "Michelle Obama" },
    { id: 14, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson" },
    { id: 15, title: "Harry Potter and the Sorcerer’s Stone", author: "J.K. Rowling" },
    { id: 16, title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey" },
    { id: 17, title: "Ikigai", author: "Héctor García & Francesc Miralles" },
    { id: 18, title: "The Psychology of Money", author: "Morgan Housel" },
    { id: 19, title: "Can’t Hurt Me", author: "David Goggins" },
    { id: 20, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari" },
  ]);

  // 2️⃣ Remove book function
  const handleRemove = (id) => {
    const updatedList = wishlist.filter((book) => book.id !== id);
    setWishlist(updatedList);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">My Wishlist</h1>
          <Link to="/user/dashboard" className="text-blue-600 hover:underline">
            ← Back
          </Link>
        </div>

        <div className="space-y-3">
          {wishlist.length > 0 ? (
            wishlist.map((book) => (
              <div
                key={book.id}
                className="bg-white p-4 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 transition"
              >
                <div>
                  <h3 className="font-medium text-gray-800">{book.title}</h3>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>
                <button
                  onClick={() => handleRemove(book.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-8">
              Your wishlist is empty.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
