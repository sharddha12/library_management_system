import express from "express";
import multer from "multer";
import { getAllUsers, registerAdmin } from "../controllers/userController.js";
import { isAuthenticated, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();
const storage = multer.diskStorage({});
const upload = multer({ storage });

router.get("/all", isAuthenticated, isAdmin, getAllUsers);

router.post("/register-admin", isAuthenticated, isAdmin, upload.single("avatar"), registerAdmin);

export default router;
