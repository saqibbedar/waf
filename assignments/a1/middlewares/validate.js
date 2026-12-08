import validator from "validator";
import mongoose from "mongoose";

export const validateRegister = (req, res, next) => {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim();
    const password = req.body.password || "";
    let error = "";

    if (!validator.isLength(name, { min: 3, max: 50 })) error = "Name must be 3 to 50 characters.";
    else if (!validator.isEmail(email)) error = "Please enter a valid email.";
    else if (!validator.isLength(password, { min: 6, max: 50 })) error = "Password must be at least 6 characters.";

    if (error) return res.status(400).render("register", { error });

    req.body = { name: validator.escape(name), email: validator.normalizeEmail(email), password };
    next();
};

export const validateLogin = (req, res, next) => {
    const email = (req.body.email || "").trim();
    const password = req.body.password || "";

    if (!validator.isEmail(email) || !password) {
        return res.status(400).render("login", { error: "Please enter a valid email and password." });
    }

    req.body = { email: validator.normalizeEmail(email), password };
    next();
};

// search input: only letters, spaces, dot, dash and apostrophe (2 to 50 characters)
export const validateSearch = (req, res, next) => {
    const name = (req.query.name || "").trim();
    if (!name) return next(); // empty search shows the form only

    if (!validator.isLength(name, { min: 2, max: 50 }) || !/^[a-zA-Z .'-]+$/.test(name)) {
        return res.status(400).render("search", {
            name,
            players: [],
            error: "Name must be 2 to 50 characters and contain only letters.",
        });
    }

    req.query.name = name;
    next();
};

// check :id in url is a valid mongodb id
export const validateId = (req, res, next) => {
    if (mongoose.isValidObjectId(req.params.id)) return next();
    if (req.originalUrl.startsWith("/api/") || req.originalUrl.startsWith("/ai/")) {
        return res.status(400).json({ message: "Invalid id" });
    }
    res.status(400).render("error", { status: 400, message: "Invalid id" });
};

// check required fields are present in request body (REST api)
export const requireFields = (...fields) => (req, res, next) => {
    const missing = fields.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
    if (missing.length) {
        return res.status(400).json({ message: `Missing required fields: ${missing.join(", ")}` });
    }
    next();
};
