import express from "express";
import { getAllSeries, getSeries, createSeries, updateSeries, deleteSeries } from "../../controllers/index.js";
import { isAuthenticated, isAdmin, validateId, requireFields } from "../../middlewares/index.js";

const router = express.Router();

// read: any logged in user, write: admin only
router.get("/", isAuthenticated, getAllSeries);
router.get("/:id", isAuthenticated, validateId, getSeries);
router.post("/", isAuthenticated, isAdmin, requireFields("name"), createSeries);
router.put("/:id", isAuthenticated, isAdmin, validateId, updateSeries);
router.patch("/:id", isAuthenticated, isAdmin, validateId, updateSeries);
router.delete("/:id", isAuthenticated, isAdmin, validateId, deleteSeries);

export default router;
