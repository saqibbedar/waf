import { RemoteMatch, LocalMatch } from "../models/index.js";
import { pick } from "../utils/index.js";
import { syncMatches } from "./sync.js";

// send scores of all matches to the browsers connected with socket.io
export const emitScores = async (io) => {
    const Match = pick(RemoteMatch, LocalMatch);
    const matches = await Match.find().select("state status scores");
    io.emit("scores", matches);
};

// fetch new scores from ESPN every few seconds and push them to the scoreboard page
export const startLiveScores = (io) => {
    const seconds = Number(process.env.LIVE_INTERVAL_SECONDS) || 30;

    let running = false;

    setInterval(async () => {
        if (running) return; // previous update is still running
        running = true;
        try {
            await syncMatches();
            await emitScores(io);
        } catch (error) {
            console.error("Live score update failed:", error.message);
        } finally {
            running = false;
        }
    }, seconds * 1000);
};
