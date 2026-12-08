import mongoose from "mongoose";
import { RemotePlayer, LocalPlayer } from "../models/index.js";
import { pick, writeBoth, getPagination, pickFields } from "../utils/index.js";

const Player = () => pick(RemotePlayer, LocalPlayer);

const fields = ["name", "fullName", "team", "role", "battingStyle", "bowlingStyle", "dateOfBirth", "age", "image", "captain", "stats"];

// GET /api/players?page=1&limit=10
export const getPlayers = async (req, res) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const total = await Player().countDocuments();
        const players = await Player().find().populate("team", "name").sort({ name: 1 }).skip(skip).limit(limit);
        res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: players });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getPlayer = async (req, res) => {
    try {
        const player = await Player().findById(req.params.id).populate("team", "name");
        if (!player) return res.status(404).json({ message: "Player not found" });
        res.json(player);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createPlayer = async (req, res) => {
    try {
        const data = { ...pickFields(req.body, fields), _id: new mongoose.Types.ObjectId() };
        const [player] = await writeBoth(RemotePlayer, LocalPlayer, (Model) => Model.create(data));
        res.status(201).json({ message: "Player created", data: player });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updatePlayer = async (req, res) => {
    try {
        const data = pickFields(req.body, fields);
        const [player] = await writeBoth(RemotePlayer, LocalPlayer, (Model) =>
            Model.findByIdAndUpdate(req.params.id, data, { returnDocument: "after", runValidators: true })
        );
        if (!player) return res.status(404).json({ message: "Player not found" });
        res.json({ message: "Player updated", data: player });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deletePlayer = async (req, res) => {
    try {
        const [player] = await writeBoth(RemotePlayer, LocalPlayer, (Model) => Model.findByIdAndDelete(req.params.id));
        if (!player) return res.status(404).json({ message: "Player not found" });
        res.json({ message: "Player deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
