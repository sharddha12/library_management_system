import Borrow from "../models/borrowModel.js";
import User from "../models/userModel.js";
import { sendEmail } from "./utils.js"; // We'll create utils.js for reusable email function

// Function to notify users about due books
export const notifyUsers = async () => {
  try {
    const today = new Date();

    // Find all borrowed books where due date is today or earlier and not returned
    const dueBorrows = await Borrow.find({
      dueDate: { $lte: today },
      returned: false,
    }).populate("user", "email name");

    for (const borrow of dueBorrows) {
      const user = borrow.user;
      const bookTitle = borrow.bookTitle;

      // Send email reminder
      await sendEmail({
        to: user.email,
        subject: `Reminder: Book "${bookTitle}" is due`,
        text: `Hello ${user.name},\n\nYour borrowed book "${bookTitle}" is due. Please return it as soon as possible.`,
      });

      console.log(`Reminder sent to ${user.email} for book ${bookTitle}`);
    }
  } catch (error) {
    console.error("Error sending due reminders:", error.message);
  }
};
