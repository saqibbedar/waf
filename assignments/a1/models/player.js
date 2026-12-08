import mongoose from "mongoose";
import { remoteDB, localDB } from "../config/index.js";

const playerSchema = new mongoose.Schema(
    {
        espnId: { type: String, unique: true, sparse: true },
        name: { type: String, required: true },
        fullName: String,
        team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
        role: String,
        battingStyle: String,
        bowlingStyle: String,
        dateOfBirth: String,
        age: Number,
        image: String,
        captain: { type: Boolean, default: false },
        // player's performance in the T20 World Cup final
        stats: {
            runs: { type: Number, default: 0 },
            balls: { type: Number, default: 0 },
            fours: { type: Number, default: 0 },
            sixes: { type: Number, default: 0 },
            strikeRate: { type: Number, default: 0 },
            overs: { type: Number, default: 0 },
            wickets: { type: Number, default: 0 },
            conceded: { type: Number, default: 0 },
            economy: { type: Number, default: 0 },
        },
    },
    { timestamps: true }
);

// indexes: search by name and list players of a team
playerSchema.index({ name: "text", fullName: "text" });
playerSchema.index({ team: 1 });

export const RemotePlayer = remoteDB.model("Player", playerSchema);
export const LocalPlayer = localDB.model("Player", playerSchema);
