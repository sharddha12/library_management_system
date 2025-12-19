import React from "react";

const BookCard = ({
  book,
  handleDelete,
  setEditingId,
  editingId,
  editForm,
  setEditForm,
  fetchBooks,
  isAdmin = false, // Admin/User flag
  onBorrow,        // function to borrow book for users
}) => {
  // Handle Edit Form change
  const handleEditChange = (e) => {
    if (e.target.name === "image") {
      setEditForm({ ...editForm, image: e.target.files[0] });
    } else {
      setEditForm({ ...editForm, [e.target.name]: e.target.value });
    }
  };

  // Handle book update
  const handleUpdate = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (const key in editForm) {
      data.append(key, editForm[key]);
    }

    try {
      await fetch(`http://localhost:5000/api/books/${editingId}`, {
        method: "PUT",
        body: data,
      });
      setEditingId(null);
      fetchBooks();
      alert("Book updated!");
    } catch (error) {
      alert("Error updating book: " + error.message);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition">
      {editingId === book._id && isAdmin ? (
        /* EDIT FORM */
        <form onSubmit={handleUpdate} className="space-y-3">
          <input
            type="text"
            name="title"
            className="w-full border px-3 py-2 rounded"
            value={editForm.title}
            onChange={handleEditChange}
            required
          />
          <input
            type="text"
            name="author"
            className="w-full border px-3 py-2 rounded"
            value={editForm.author}
            onChange={handleEditChange}
            required
          />
          <input
            type="text"
            name="genre"
            className="w-full border px-3 py-2 rounded"
            value={editForm.genre}
            onChange={handleEditChange}
            required
          />
          <input
            type="number"
            name="publicationYear"
            className="w-full border px-3 py-2 rounded"
            value={editForm.publicationYear}
            onChange={handleEditChange}
            required
          />
          <input
            type="file"
            name="image"
            className="w-full"
            onChange={handleEditChange}
          />
          <div className="flex justify-between">
            <button className="bg-green-600 text-white px-3 py-1 rounded">
              Save
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="bg-gray-500 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        /* CARD VIEW */
        <>
          <img
            src={`http://localhost:5000${book.image}`}
            alt={book.title}
            className="w-full h-52 object-cover rounded-lg mb-3"
          />
          <h3 className="text-xl font-semibold">{book.title}</h3>
          <p className="text-gray-600 mt-1">{book.author}</p>
          <p className="text-sm text-gray-500">
            {book.genre} • {book.publicationYear}
          </p>

          <div className="flex justify-between mt-4">
            {isAdmin ? (
              <>
                <button
                  onClick={() => setEditingId(book._id)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-md"
                >
                  Delete
                </button>
              </>
            ) : (
              <button
                onClick={() => onBorrow(book)}
                className="px-3 py-1 bg-blue-600 text-white rounded-md w-full"
              >
                Borrow
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default BookCard;
