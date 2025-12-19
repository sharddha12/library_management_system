import Borrow from "../models/borrowModel.js";
import Book from "../models/Book.js";
import { calculateFine } from "../utils/fineCalculator.js";

// ✅ Borrow a book
export const borrowBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const user = req.user.id; // from authMiddleware

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const existing = await Borrow.findOne({
      book: bookId,
      status: "Borrowed",
    });

    if (existing)
      return res.status(400).json({ message: "Book already borrowed" });

    const borrow = await Borrow.create({
      user,
      book: bookId,
    });

    res.status(201).json({
      message: "Book borrowed successfully",
      data: borrow,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Return book
export const returnBook = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await Borrow.findById(id);

    if (!record) return res.status(404).json({ message: "Record not found" });
    if (record.status === "Returned")
      return res.status(400).json({ message: "Book already returned" });

    const returnDate = new Date();
    const fine = calculateFine(record.borrowDate, returnDate);

    record.returnDate = returnDate;
    record.status = "Returned";
    record.fine = fine;
    await record.save();

    res.status(200).json({
      message: "Book returned successfully",
      data: record,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Admin: view all borrowed books
export const getAllBorrowedBooks = async (req, res) => {
  try {
    const records = await Borrow.find()
      .populate("book");
    res.status(200).json({ data: records });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
