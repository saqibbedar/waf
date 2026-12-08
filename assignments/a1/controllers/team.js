import mongoose from "mongoose";
import { RemoteTeam, LocalTeam, RemotePlayer, LocalPlayer } from "../models/index.js";
import { pick, writeBoth, getPagination, pickFields } from "../utils/index.js";

const Team = () => pick(RemoteTeam, LocalTeam);
const Player = () => pick(RemotePlayer, LocalPlayer);

const fields = ["name", "abbreviation", "logo", "isFinalist"];

// GET /api/teams?page=1&limit=10
export const getTeams = async (req, res) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const total = await Team().countDocuments();
        const teams = await Team().find().sort({ name: 1 }).skip(skip).limit(limit);
        res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: teams });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// team with its players
export const getTeam = async (req, res) => {
    try {
        const team = await Team().findById(req.params.id);
        if (!team) return res.status(404).json({ message: "Team not found" });
        const players = await Player().find({ team: team._id }).select("name role captain");
        res.json({ ...team.toObject(), players });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createTeam = async (req, res) => {
    try {
        const data = { ...pickFields(req.body, fields), _id: new mongoose.Types.ObjectId() };
        const [team] = await writeBoth(RemoteTeam, LocalTeam, (Model) => Model.create(data));
        res.status(201).json({ message: "Team created", data: team });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateTeam = async (req, res) => {
    try {
        const data = pickFields(req.body, fields);
        const [team] = await writeBoth(RemoteTeam, LocalTeam, (Model) =>
            Model.findByIdAndUpdate(req.params.id, data, { returnDocument: "after", runValidators: true })
        );
        if (!team) return res.status(404).json({ message: "Team not found" });
        res.json({ message: "Team updated", data: team });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteTeam = async (req, res) => {
    try {
        const [team] = await writeBoth(RemoteTeam, LocalTeam, (Model) => Model.findByIdAndDelete(req.params.id));
        if (!team) return res.status(404).json({ message: "Team not found" });
        res.json({ message: "Team deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
