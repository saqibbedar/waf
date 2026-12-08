import { RemotePlayer, LocalPlayer, RemoteMatch, LocalMatch } from "../models/index.js";
import { pick } from "../utils/index.js";
import { askGemini } from "../services/index.js";

const Player = () => pick(RemotePlayer, LocalPlayer);
const Match = () => pick(RemoteMatch, LocalMatch);

// AI: match summary (POST /ai/matches/:id/summary)
export const matchSummary = async (req, res) => {
    try {
        const match = await Match().findById(req.params.id).populate("series", "name");
        if (!match) return res.status(404).json({ message: "Match not found" });

        const scores = match.scores.map((s) => `${s.team}: ${s.score}`).join(", ");
        const prompt = `You are a cricket commentator. Write a short match summary (max 120 words) in simple English.
Match: ${match.name}
Series: ${match.series?.name || "-"}
Format: ${match.format}
Venue: ${match.venue}
Date: ${match.date?.toDateString()}
Scores: ${scores}
Status: ${match.status}
Only use the facts given above.`;

        res.json({ text: await askGemini(prompt) });
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
};

// AI: player performance analysis (POST /ai/players/:id/analysis)
export const playerAnalysis = async (req, res) => {
    try {
        const player = await Player().findById(req.params.id).populate("team", "name");
        if (!player) return res.status(404).json({ message: "Player not found" });

        const s = player.stats;
        const prompt = `You are a cricket analyst. Analyse this player's performance in the ICC Men's T20 World Cup final in simple English (max 150 words) and give 2 short tips to improve.
Player: ${player.name} (${player.team?.name || "-"}), role: ${player.role}
Batting: ${s.runs} runs from ${s.balls} balls, ${s.fours} fours, ${s.sixes} sixes, strike rate ${s.strikeRate}
Bowling: ${s.overs} overs, ${s.wickets} wickets, ${s.conceded} runs conceded, economy ${s.economy}
If the player did not bat or bowl, say so. Only use the facts given above.`;

        res.json({ text: await askGemini(prompt) });
    } catch (error) {
        res.status(error.status || 500).json({ message: error.message });
    }
};
