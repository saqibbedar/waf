import { connectDB, remoteDB, localDB } from "../config/index.js";
import { syncAll } from "../services/index.js";

// fetch latest series, matches, World Cup final teams and players from ESPN into both dbs
const run = async () => {
    try {
        await connectDB();
        await syncAll();
    } catch (error) {
        console.error("Sync failed:", error.message);
        process.exitCode = 1;
    } finally {
        await Promise.allSettled([remoteDB.close(), localDB.close()]);
    }
};

run();
