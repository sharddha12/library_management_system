import User from "../models/userModel.js";

// Delete universal accounts older than 30 days (example)
export const removeUniversalAccounts = async () => {
  try {
    const today = new Date();
    const cutoffDate = new Date(today.setDate(today.getDate() - 30)); // 30 days ago

    const deleted = await User.deleteMany({
      role: "universal",
      createdAt: { $lte: cutoffDate },
    });

    console.log(`Deleted ${deleted.deletedCount} universal accounts`);
  } catch (error) {
    console.error("Error deleting universal accounts:", error.message);
  }
};
