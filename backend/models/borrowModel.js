import mongoose from "mongoose";

const borrowSchema = new mongoose.Schema(
  {
    user: {
      type: String, // later ObjectId banauna milcha
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    borrowDate: {
      type: Date,
      default: Date.now,
    },
    returnDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["Borrowed", "Returned"],
      default: "Borrowed",
    },
    fine: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Borrow = mongoose.model("Borrow", borrowSchema);
export default Borrow;
