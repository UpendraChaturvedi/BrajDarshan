// import express from "express";
// import { generatePlan } from "../controllers/plannerController.js";

// const router = express.Router();

// // No 'protect' middleware here -> accessible by Guest
// router.post("/generate", generatePlan);

// export default router;
import express from "express";
import { generatePlan } from "../controllers/plannerController.js";

const router = express.Router();

router.post("/generate", generatePlan);

export default router;
