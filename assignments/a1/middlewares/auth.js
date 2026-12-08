import jwt from "jsonwebtoken";

// read secret when needed (so .env is already loaded)
// api and ai routes answer with json instead of html pages
const isJsonRoute = (req) => req.originalUrl.startsWith("/api/") || req.originalUrl.startsWith("/ai/");

const secret = () => process.env.JWT_SECRET || "cricket_dashboard_secret";

export const createToken = (user) =>
    jwt.sign({ id: user._id, name: user.name, role: user.role }, secret(), { expiresIn: "1d" });

// read logged in user from the token cookie (runs on every request)
export const loadUser = (req, res, next) => {
    const token = req.cookies?.token;
    req.user = null;

    if (token) {
        try {
            req.user = jwt.verify(token, secret());
        } catch {
            res.clearCookie("token");
        }
    }

    res.locals.user = req.user; // available in all ejs views
    next();
};

// Authentication: only logged in users
export const isAuthenticated = (req, res, next) => {
    if (req.user) return next();
    if (isJsonRoute(req)) {
        return res.status(401).json({ message: "Please login first" });
    }
    res.redirect("/login");
};

// Authorization: only admin
export const isAdmin = (req, res, next) => {
    if (req.user?.role === "admin") return next();
    if (isJsonRoute(req)) {
        return res.status(403).json({ message: "Access denied, only admin can do this" });
    }
    res.status(403).render("error", { status: 403, message: "Access denied, only admin can open this page" });
};
