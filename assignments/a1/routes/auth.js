import express from "express";
import { registerForm, register, loginForm, login, logout } from "../controllers/index.js";
import { validateRegister, validateLogin } from "../middlewares/index.js";

const router = express.Router();

router.get("/register", registerForm);
router.post("/register", validateRegister, register);
router.get("/login", loginForm);
router.post("/login", validateLogin, login);
router.get("/logout", logout);

export default router;
