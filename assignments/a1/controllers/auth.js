import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { RemoteUser, LocalUser } from "../models/index.js";
import { pick, writeBoth } from "../utils/index.js";
import { createToken } from "../middlewares/index.js";

const User = () => pick(RemoteUser, LocalUser);

const cookieOptions = { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 };

export const registerForm = (req, res) => {
    res.render("register", { error: "" });
};

export const loginForm = (req, res) => {
    res.render("login", { error: "" });
};

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    const exists = await User().findOne({ email });
    if (exists) return res.status(400).render("register", { error: "Email is already registered." });

    // first registered account becomes admin, all others are normal users
    const role = (await User().countDocuments()) === 0 ? "admin" : "user";

    const user = {
        _id: new mongoose.Types.ObjectId(),
        name,
        email,
        password: await bcrypt.hash(password, 10),
        role,
    };
    await writeBoth(RemoteUser, LocalUser, (Model) => Model.create(user));

    res.cookie("token", createToken(user), cookieOptions);
    res.redirect("/");
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User().findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).render("login", { error: "Invalid email or password." });
    }

    res.cookie("token", createToken(user), cookieOptions);
    res.redirect("/");
};

export const logout = (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
};
