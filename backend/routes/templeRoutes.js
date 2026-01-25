// import express from "express";
// import { getTemples, seedTemples } from "../controllers/templeController.js";
// const router = express.Router();
// router.get("/", getTemples);
// router.get("/seed", seedTemples);
// export default router;
import express from "express";
import { getNearbyTemples } from "../controllers/templeController.js";

const router = express.Router();

// LIVE nearby temples
router.post("/nearby", getNearbyTemples);

export default router;

