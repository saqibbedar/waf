import express from "express";
import { home, scoreboard, seriesList, teams, player, search, stats, admin, syncData } from "../controllers/index.js";
import { isAuthenticated, isAdmin, validateId, validateSearch } from "../middlewares/index.js";

const router = express.Router();

// all dashboard pages need login
router.use(isAuthenticated);

router.get("/", home);
router.get("/scoreboard", scoreboard);
router.get("/series", seriesList);
router.get("/teams", teams);
router.get("/players/search", validateSearch, search);
router.get("/players/:id", validateId, player);
router.get("/stats", stats);

// admin only
router.get("/admin", isAdmin, admin);
router.post("/admin/sync", isAdmin, syncData);

export default router;
