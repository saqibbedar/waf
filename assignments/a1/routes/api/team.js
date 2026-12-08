import express from "express";
import { getTeams, getTeam, createTeam, updateTeam, deleteTeam } from "../../controllers/index.js";
import { isAuthenticated, isAdmin, validateId, requireFields } from "../../middlewares/index.js";

const router = express.Router();

// read: any logged in user, write: admin only
router.get("/", isAuthenticated, getTeams);
router.get("/:id", isAuthenticated, validateId, getTeam);
router.post("/", isAuthenticated, isAdmin, requireFields("name"), createTeam);
router.put("/:id", isAuthenticated, isAdmin, validateId, updateTeam);
router.patch("/:id", isAuthenticated, isAdmin, validateId, updateTeam);
router.delete("/:id", isAuthenticated, isAdmin, validateId, deleteTeam);

export default router;
