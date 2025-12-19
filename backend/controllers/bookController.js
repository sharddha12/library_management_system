import Book from '../models/Book.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// ───── Multer configuration ─────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif/;
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype);
    if (extOk && mimeOk) return cb(null, true);
    cb(new Error('Only image files are allowed'));
  },
});

// ───── GET all books ─────
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ───── CREATE (add) a book ─────
export const addBook = [
  upload.single('image'), // field name must be "image"
  async (req, res) => {
    try {
      const { title, author, genre, publicationYear } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : null;

      if (!title || !author || !genre || !publicationYear) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      const book = new Book({
        title,
        author,
        genre,
        publicationYear: Number(publicationYear),
        image,
      });

      await book.save();
      res.status(201).json(book);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
];

// ───── UPDATE a book ─────
export const updateBook = [
  upload.single('image'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { title, author, genre, publicationYear } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

      const book = await Book.findByIdAndUpdate(
        id,
        {
          title,
          author,
          genre,
          publicationYear: Number(publicationYear),
          image,
        },
        { new: true }
      );

      if (!book) return res.status(404).json({ message: 'Book not found' });
      res.status(200).json(book);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
];

// ───── DELETE a book ─────
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByIdAndDelete(id);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // delete image file if exists
    if (book.image) {
      const filePath = path.join('uploads', path.basename(book.image));
      fs.unlink(filePath, () => {}); // ignore error if file already gone
    }

    res.status(200).json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};