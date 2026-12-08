import mongoose from "mongoose";
import { RemoteMatch, LocalMatch } from "../models/index.js";
import { pick, writeBoth, getPagination, pickFields } from "../utils/index.js";
import { emitScores } from "../services/index.js";

const Match = () => pick(RemoteMatch, LocalMatch);

const fields = ["name", "series", "teams", "date", "format", "venue", "state", "status", "scores"];

// GET /api/matches?page=1&limit=10&state=in
export const getMatches = async (req, res) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const filter = req.query.state ? { state: req.query.state } : {};
        const total = await Match().countDocuments(filter);
        const matches = await Match()
            .find(filter)
            .populate("series", "name")
            .populate("teams", "name abbreviation")
            .sort({ date: -1 })
            .skip(skip)
            .limit(limit);
        res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: matches });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMatch = async (req, res) => {
    try {
        const match = await Match().findById(req.params.id).populate("series", "name").populate("teams", "name abbreviation");
        if (!match) return res.status(404).json({ message: "Match not found" });
        res.json(match);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createMatch = async (req, res) => {
    try {
        const data = { ...pickFields(req.body, fields), _id: new mongoose.Types.ObjectId() };
        const [match] = await writeBoth(RemoteMatch, LocalMatch, (Model) => Model.create(data));
        await emitScores(req.app.get("io"));
        res.status(201).json({ message: "Match created", data: match });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// also used for live score update: PATCH /api/matches/:id { state, status, scores }
export const updateMatch = async (req, res) => {
    try {
        const data = pickFields(req.body, fields);
        const [match] = await writeBoth(RemoteMatch, LocalMatch, (Model) =>
            Model.findByIdAndUpdate(req.params.id, data, { returnDocument: "after", runValidators: true })
        );
        if (!match) return res.status(404).json({ message: "Match not found" });

        // push new score to everyone on the scoreboard page
        await emitScores(req.app.get("io"));
        res.json({ message: "Match updated", data: match });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteMatch = async (req, res) => {
    try {
        const [match] = await writeBoth(RemoteMatch, LocalMatch, (Model) => Model.findByIdAndDelete(req.params.id));
        if (!match) return res.status(404).json({ message: "Match not found" });
        res.json({ message: "Match deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
