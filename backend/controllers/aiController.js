import { GoogleGenerativeAI } from "@google/generative-ai";
import asyncHandler from "express-async-handler";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ FIX: Use 'gemma-3-4b-it'
// Your dashboard shows this model has a 14,400 Daily Limit (vs 20 for Flash)
const model = genAI.getGenerativeModel({ model: "gemma-3-4b-it" });

// @desc    Get AI Response
// @route   POST /api/chat
export const getAIResponse = asyncHandler(async (req, res) => {
  const { question } = req.body;

  console.log("📝 Question:", question);

  if (!question) {
    res.status(400);
    throw new Error("Question is required");
  }

  try {
    const systemPrompt = `
      You are 'Braj Sahayak', a knowledgeable and polite local tour guide for the Braj region. 
      Keep answers concise (max 3 sentences).
      User Question: ${question}
    `;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();

    console.log("✅ Success! Reply sent.");
    res.json({ reply: text });
  } catch (error) {
    console.error("❌ AI Error:", error);
    res.json({
      reply: "Radhe Radhe! 🙏 I am having trouble connecting to the network.",
    });
  }
});
