import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import xss from "xss-clean";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import connectDB from "./config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import aiRoutes from "./routes/chatRoutes.js";


// sos

import  sendSOS from './controllers/sosController.js';
// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// --- SECURITY MIDDLEWARE ---
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(
  mongoSanitize({
    sanitizeBody: true,
    sanitizeParams: true,
    sanitizeQuery: false, // 🔴 IMPORTANT
  })
);
app.use(xss());
app.use(morgan("dev"));

// Rate Limiting
// In backend/server.js

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 1000, // 👈 INCREASE THIS (It was likely 5 or 10. Change to 1000)
  message: "Too many requests, please try again later."
});

app.use(limiter);
app.use(limiter);

// --- IMPORT ROUTES ---
import authRoutes from "./routes/authRoutes.js";
import templeRoutes from "./routes/templeRoutes.js";
import plannerRoutes from "./routes/plannerRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js"; // <--- 1. NEW IMPORT ADDED

// --- USE ROUTES ---
app.use("/api/auth", authRoutes);
app.use("/api/temples", templeRoutes);
app.use("/api/plan", plannerRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bookings", bookingRoutes); // <--- 2. NEW ROUTE ADDED (Fixes the 404 Error)
app.use("/api/chat", aiRoutes);
// sos one

app.post("/api/sos", sendSOS);

// --- ERROR HANDLER ---
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
