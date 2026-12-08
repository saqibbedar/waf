import express from "express";
import { getMatches, getMatch, createMatch, updateMatch, deleteMatch } from "../../controllers/index.js";
import { isAuthenticated, isAdmin, validateId, requireFields } from "../../middlewares/index.js";

const router = express.Router();

// read: any logged in user, write: admin only
router.get("/", isAuthenticated, getMatches);
router.get("/:id", isAuthenticated, validateId, getMatch);
router.post("/", isAuthenticated, isAdmin, requireFields("name"), createMatch);
router.put("/:id", isAuthenticated, isAdmin, validateId, updateMatch);
router.patch("/:id", isAuthenticated, isAdmin, validateId, updateMatch);
router.delete("/:id", isAuthenticated, isAdmin, validateId, deleteMatch);

export default router;
