import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// connections are created first and opened later in connectDB()
export const remoteDB = mongoose.createConnection();
export const localDB = mongoose.createConnection();

const open = async (connection, uri, label) => {
    if (!uri || !uri.startsWith("mongodb")) {
        throw new Error(`${label} URI is missing in .env`);
    }
    await connection.openUri(uri, { serverSelectionTimeoutMS: 8000 });
    console.log(`${label} MongoDB connected`);
};

// connect both databases, app keeps running if at least one of them is connected
export const connectDB = async () => {
    const results = await Promise.allSettled([
        open(remoteDB, process.env.REMOTE_URI, "Remote"),
        open(localDB, process.env.LOCAL_URI, "Local"),
    ]);

    results.forEach((result) => {
        if (result.status === "rejected") console.warn("Warning:", result.reason.message);
    });

    if (remoteDB.readyState !== 1 && localDB.readyState !== 1) {
        throw new Error("No database connected. Set REMOTE_URI or LOCAL_URI in .env");
    }
};
