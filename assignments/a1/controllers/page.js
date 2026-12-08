import {
    RemoteTeam, LocalTeam,
    RemotePlayer, LocalPlayer,
    RemoteSeries, LocalSeries,
    RemoteMatch, LocalMatch,
    RemoteUser, LocalUser,
} from "../models/index.js";
import { pick, getPagination } from "../utils/index.js";
import { syncAll } from "../services/index.js";

const Team = () => pick(RemoteTeam, LocalTeam);
const Player = () => pick(RemotePlayer, LocalPlayer);
const Series = () => pick(RemoteSeries, LocalSeries);
const Match = () => pick(RemoteMatch, LocalMatch);
const User = () => pick(RemoteUser, LocalUser);

// escape special characters so user input is safe inside a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// 1. Homepage: abstract of recent events
export const home = async (req, res) => {
    const live = await Match().find({ state: "in" }).populate("series", "name").sort({ date: -1 }).limit(5);
    const recent = await Match().find({ state: "post" }).populate("series", "name").sort({ date: -1 }).limit(5);
    const upcoming = await Match().find({ state: "pre" }).populate("series", "name").sort({ date: 1 }).limit(5);
    res.render("home", { live, recent, upcoming });
};

// 2. Scoreboard: detailed scores (updated live with socket.io)
export const scoreboard = async (req, res) => {
    const matches = await Match()
        .find()
        .populate("series", "name")
        .sort({ state: 1, date: -1 }); // in (live) first, then post, then pre
    res.render("scoreboard", { matches });
};

// 3. Series info with number of matches (aggregation + pagination)
export const seriesList = async (req, res) => {
    const { page, limit, skip } = getPagination(req.query);
    const total = await Series().countDocuments();

    const series = await Series().aggregate([
        { $sort: { startDate: -1 } },
        { $skip: skip },
        { $limit: limit },
        { $lookup: { from: "matches", localField: "_id", foreignField: "series", as: "matches" } },
        { $project: { name: 1, startDate: 1, endDate: 1, matchCount: { $size: "$matches" } } },
    ]);

    res.render("series", { series, page, totalPages: Math.ceil(total / limit) });
};

// 4. Teams of the ICC Men's T20 World Cup final with their players
export const teams = async (req, res) => {
    const finalists = await Team().aggregate([
        { $match: { isFinalist: true } },
        { $lookup: { from: "players", localField: "_id", foreignField: "team", as: "players" } },
        { $sort: { name: 1 } },
    ]);
    const final = await Match().findOne({ teams: { $all: finalists.map((t) => t._id) } }).populate("series", "name");
    res.render("teams", { teams: finalists, final });
};

// 5. Player details
export const player = async (req, res) => {
    const player = await Player().findById(req.params.id).populate("team", "name");
    if (!player) return res.status(404).render("error", { status: 404, message: "Player not found" });
    res.render("player", { player });
};

// 6. Search player by name (input validated in validateSearch middleware)
export const search = async (req, res) => {
    const name = req.query.name || "";
    let players = [];

    if (name) {
        players = await Player()
            .find({ name: { $regex: escapeRegex(name), $options: "i" } })
            .populate("team", "name")
            .limit(50);
    }

    res.render("search", { name, players, error: "" });
};

// statistics with mongodb aggregation
export const stats = async (req, res) => {
    const topBatters = await Player().aggregate([
        { $sort: { "stats.runs": -1 } },
        { $limit: 5 },
        { $lookup: { from: "teams", localField: "team", foreignField: "_id", as: "team" } },
        { $unwind: "$team" },
        { $project: { name: 1, team: "$team.name", runs: "$stats.runs", balls: "$stats.balls", strikeRate: "$stats.strikeRate" } },
    ]);

    const topBowlers = await Player().aggregate([
        { $match: { "stats.overs": { $gt: 0 } } },
        { $sort: { "stats.wickets": -1, "stats.economy": 1 } },
        { $limit: 5 },
        { $lookup: { from: "teams", localField: "team", foreignField: "_id", as: "team" } },
        { $unwind: "$team" },
        { $project: { name: 1, team: "$team.name", wickets: "$stats.wickets", overs: "$stats.overs", economy: "$stats.economy" } },
    ]);

    const teamTotals = await Player().aggregate([
        {
            $group: {
                _id: "$team",
                players: { $sum: 1 },
                runs: { $sum: "$stats.runs" },
                sixes: { $sum: "$stats.sixes" },
                fours: { $sum: "$stats.fours" },
                wickets: { $sum: "$stats.wickets" },
            },
        },
        { $lookup: { from: "teams", localField: "_id", foreignField: "_id", as: "team" } },
        { $unwind: "$team" },
        { $sort: { runs: -1 } },
    ]);

    const matchesByState = await Match().aggregate([
        { $group: { _id: "$state", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
    ]);

    const matchesByFormat = await Match().aggregate([
        { $group: { _id: "$format", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
    ]);

    res.render("stats", { topBatters, topBowlers, teamTotals, matchesByState, matchesByFormat });
};

// admin page: users, matches (for score update) and data sync
export const admin = async (req, res) => {
    const users = await User().find().select("name email role createdAt");
    const matches = await Match().find().sort({ state: 1, date: -1 }).limit(50);
    res.render("admin", { users, matches, message: req.query.message || "" });
};

// admin: fetch latest data from ESPN again
export const syncData = async (req, res) => {
    try {
        await syncAll();
        res.redirect("/admin?message=Data synced from ESPN");
    } catch (error) {
        res.redirect(`/admin?message=${encodeURIComponent("Sync failed: " + error.message)}`);
    }
};
