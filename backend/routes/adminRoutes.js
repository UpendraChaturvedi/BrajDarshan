import express from "express";
import {
  getProviders,
  toggleApproval,
  getStats,
  deleteProvider,
  getComplaints,
  deleteComplaint,
  // Bus Controllers
  addBusRoute,
  getBusRoutes,
  deleteBusRoute,
  // Guide Controllers (Don't forget these!)
  getGuides,
  approveGuide,
  deleteGuide,
} from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";

// Custom Admin Middleware
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") next();
  else {
    res.status(401);
    throw new Error("Not authorized as Admin");
  }
};

const router = express.Router();

// 1. Providers Management
router.get("/providers", protect, adminOnly, getProviders);
router.put("/approve/:id", protect, adminOnly, toggleApproval);
router.delete("/users/:id", protect, adminOnly, deleteProvider);

// 2. Guide Management (You were missing these!)
router.get("/guides", protect, adminOnly, getGuides);
router.put("/approve-guide/:id", protect, adminOnly, approveGuide);
router.delete("/guides/:id", protect, adminOnly, deleteGuide);

// 3. Complaint Management
router.get("/complaints", protect, adminOnly, getComplaints);
router.delete("/complaints/:id", protect, adminOnly, deleteComplaint);

// 4. Dashboard Stats
router.get("/stats", protect, adminOnly, getStats);

// 5. Govt Bus Management (✨ FIXED ROUTES)
// Both POST and GET should use "/public-bus" to match Frontend
router.post("/public-bus", protect, adminOnly, addBusRoute);
router.get("/public-bus", getBusRoutes);
router.delete("/public-bus/:id", protect, adminOnly, deleteBusRoute);

export default router;
