// src/components/user/BookCard.jsx
import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable Book Card
 * @param {Object} book - Book data
 * @param {Function} onBorrow - Called when user clicks "Borrow"
 * @param {Function} onAddToWishlist - Called when user clicks "Wishlist"
 */
export default function BookCard({ book, onBorrow, onAddToWishlist }) {
  const { id, title, author, isbn, cover, available } = book;

  return (
    <div
      key={id}
      className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
    >
      {/* Cover Image */}
      <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
        {cover ? (
          <img
            src={cover}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        )}
        {/* Availability Badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`px-2 py-1 text-xs font-semibold rounded-full ${
              available
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {available ? 'Available' : 'Borrowed'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-600 mt-1">{author}</p>
        {isbn && <p className="text-xs text-gray-500 mt-2">ISBN: {isbn}</p>}

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onBorrow?.(book)}
            disabled={!available}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              available
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {available ? 'Borrow' : 'Unavailable'}
          </button>
          <button
            onClick={() => onAddToWishlist?.(book)}
            className="flex-1 py-2 px-3 rounded-lg border border-gray-300 text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    isbn: PropTypes.string,
    cover: PropTypes.string,
    available: PropTypes.bool,
  }).isRequired,
  onBorrow: PropTypes.func,
  onAddToWishlist: PropTypes.func,
};