import mongoose from "mongoose";
import { remoteDB, localDB } from "../config/index.js";

const seriesSchema = new mongoose.Schema(
    {
        espnId: { type: String, unique: true, sparse: true },
        name: { type: String, required: true },
        startDate: Date,
        endDate: Date,
    },
    { timestamps: true }
);

seriesSchema.index({ startDate: -1 });

export const RemoteSeries = remoteDB.model("Series", seriesSchema, "series");
export const LocalSeries = localDB.model("Series", seriesSchema, "series");
