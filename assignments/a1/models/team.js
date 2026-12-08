import mongoose from "mongoose";
import { remoteDB, localDB } from "../config/index.js";

const teamSchema = new mongoose.Schema(
    {
        espnId: { type: String, unique: true, sparse: true },
        name: { type: String, required: true },
        abbreviation: String,
        logo: String,
        isFinalist: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const RemoteTeam = remoteDB.model("Team", teamSchema);
export const LocalTeam = localDB.model("Team", teamSchema);
