// 404 Handler for invalid routes (placed after all routes in app.js)
export function notFound(req, res, next) {
    if (req.originalUrl.startsWith("/api/")) {
        return res.status(404).json({ message: "Route not found" });
    }
    res.status(404).render("error", { status: 404, message: "Page not found" });
}

// Global Error Handler (4 arguments)
export function errorHandler(err, req, res, next) {
    console.error("Server Error:", err.message);

    const status = err.status || 500;
    const message = err.message || "An unexpected error occurred.";

    if (req.originalUrl.startsWith("/api/") || req.originalUrl.startsWith("/ai/")) {
        return res.status(status).json({ message });
    }

    res.status(status).render("error", { status, message });
}
