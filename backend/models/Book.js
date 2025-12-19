import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  genre: {
    type: String,
    required: true,
  },
  publicationYear: {
    type: Number,
    required: true,
  },
  image: {
    type: String, // URL/path to the uploaded image
    required: false,
  },
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);

export default Book;