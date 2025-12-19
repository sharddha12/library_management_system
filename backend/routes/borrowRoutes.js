import express from "express";
import {
  borrowBook,
  returnBook,
  getAllBorrowedBooks,
} from "../controllers/borrowController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

// Borrow a book
router.post("/borrow", isAuthenticated, borrowBook);

// Return book
router.put("/return/:id", isAuthenticated, returnBook);

// Admin: get all borrowed books
router.get("/admin", isAuthenticated, getAllBorrowedBooks);

export default router;
