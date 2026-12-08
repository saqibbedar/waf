import http from "http";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { Server } from "socket.io";
import { connectDB } from "./config/index.js";
import { logger, loadUser, notFound, errorHandler } from "./middlewares/index.js";
import { syncAll, startLiveScores } from "./services/index.js";
import { RemoteMatch, LocalMatch } from "./models/index.js";
import { pick } from "./utils/index.js";
import authRoutes from "./routes/auth.js";
import pageRoutes from "./routes/page.js";
import aiRoutes from "./routes/ai.js";
import playerApi from "./routes/api/player.js";
import teamApi from "./routes/api/team.js";
import seriesApi from "./routes/api/series.js";
import matchApi from "./routes/api/match.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);
app.use(loadUser);

// views config
app.set("view engine", "ejs");
app.use(express.static("public"));

// routes
app.use("/", authRoutes);
app.use("/api/players", playerApi);
app.use("/api/teams", teamApi);
app.use("/api/series", seriesApi);
app.use("/api/matches", matchApi);
app.use("/ai", aiRoutes);
app.use("/", pageRoutes);

app.use(notFound);
app.use(errorHandler);

// http server + socket.io for live scoreboard
const server = http.createServer(app);
const io = new Server(server);
app.set("io", io);

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        server.listen(PORT, () => console.log(`server started at http://localhost:${PORT}`));

        // first run: database is empty so fetch data from ESPN (app keeps working if it fails)
        pick(RemoteMatch, LocalMatch)
            .countDocuments()
            .then((count) => (count === 0 ? syncAll() : null))
            .catch((err) => console.error("ESPN sync failed:", err.message));

        startLiveScores(io);
    })
    .catch((err) => {
        console.error("Failed to connect to database:", err.message);
        process.exit(1);
    });
