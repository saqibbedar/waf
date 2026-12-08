import express from "express";
import { getPlayers, getPlayer, createPlayer, updatePlayer, deletePlayer } from "../../controllers/index.js";
import { isAuthenticated, isAdmin, validateId, requireFields } from "../../middlewares/index.js";

const router = express.Router();

// read: any logged in user, write: admin only
router.get("/", isAuthenticated, getPlayers);
router.get("/:id", isAuthenticated, validateId, getPlayer);
router.post("/", isAuthenticated, isAdmin, requireFields("name"), createPlayer);
router.put("/:id", isAuthenticated, isAdmin, validateId, updatePlayer);
router.patch("/:id", isAuthenticated, isAdmin, validateId, updatePlayer);
router.delete("/:id", isAuthenticated, isAdmin, validateId, deletePlayer);

export default router;
