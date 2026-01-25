import express from "express";
import { getAIResponse } from "../controllers/aiController.js"; // Importing from your aiController
import { protect } from "../middleware/authMiddleware.js"; // Ensure this path matches your auth middleware

const router = express.Router();

// @route   POST /api/chat
// @desc    Get response from Braj Sahayak AI
// @access  Private
router.post("/", protect, getAIResponse);

export default router;
