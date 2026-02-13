
import express from "express";
import { getNearbyTemples } from "../controllers/templeController.js";

const router = express.Router();

// LIVE nearby temples
router.post("/nearby", getNearbyTemples);

export default router;

