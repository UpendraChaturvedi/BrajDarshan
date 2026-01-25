import express from "express";
import {
  getProviders,
  toggleApproval,
  addBusRoute,
  getBusRoutes,
  getStats,
  deleteProvider,
  deleteBusRoute,
  getComplaints,
  deleteComplaint,
} from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") next();
  else {
    res.status(401);
    throw new Error("Not authorized as Admin");
  }
};

const router = express.Router();

router.get("/providers", protect, adminOnly, getProviders);
router.put("/approve/:id", protect, adminOnly, toggleApproval);
router.post("/bus", protect, adminOnly, addBusRoute);
router.get("/stats", protect, adminOnly, getStats);
router.get("/public-bus", getBusRoutes);
router.delete("/users/:id", protect, adminOnly, deleteProvider);
router.delete("/bus/:id", protect, adminOnly, deleteBusRoute);
router.get("/complaints", protect, adminOnly, getComplaints);
router.delete("/complaints/:id", protect, adminOnly, deleteComplaint);

export default router;
