import mongoose from "mongoose";
import { remoteDB, localDB } from "../config/index.js";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        password: { type: String, required: true },
        role: { type: String, enum: ["user", "admin"], default: "user" },
    },
    { timestamps: true }
);

export const RemoteUser = remoteDB.model("User", userSchema);
export const LocalUser = localDB.model("User", userSchema);
