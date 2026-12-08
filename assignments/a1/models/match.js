import mongoose from "mongoose";
import { remoteDB, localDB } from "../config/index.js";

const matchSchema = new mongoose.Schema(
    {
        espnId: { type: String, unique: true, sparse: true },
        name: { type: String, required: true },
        series: { type: mongoose.Schema.Types.ObjectId, ref: "Series" },
        teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }],
        date: Date,
        format: String,
        venue: String,
        // pre = upcoming, in = live, post = finished
        state: { type: String, enum: ["pre", "in", "post"], default: "pre" },
        status: String,
        scores: [{ team: String, score: String }],
    },
    { timestamps: true }
);

matchSchema.index({ state: 1, date: -1 });
matchSchema.index({ series: 1 });

export const RemoteMatch = remoteDB.model("Match", matchSchema);
export const LocalMatch = localDB.model("Match", matchSchema);
