import express from "express";
import { matchSummary, playerAnalysis } from "../controllers/index.js";
import { isAuthenticated, validateId } from "../middlewares/index.js";

const router = express.Router();

router.post("/matches/:id/summary", isAuthenticated, validateId, matchSummary);
router.post("/players/:id/analysis", isAuthenticated, validateId, playerAnalysis);

export default router;
