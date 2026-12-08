import mongoose from "mongoose";
import { RemoteSeries, LocalSeries } from "../models/index.js";
import { pick, writeBoth, getPagination, pickFields } from "../utils/index.js";

const Series = () => pick(RemoteSeries, LocalSeries);

const fields = ["name", "startDate", "endDate"];

// GET /api/series?page=1&limit=10
export const getAllSeries = async (req, res) => {
    try {
        const { page, limit, skip } = getPagination(req.query);
        const total = await Series().countDocuments();
        const series = await Series().find().sort({ startDate: -1 }).skip(skip).limit(limit);
        res.json({ page, limit, total, totalPages: Math.ceil(total / limit), data: series });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSeries = async (req, res) => {
    try {
        const series = await Series().findById(req.params.id);
        if (!series) return res.status(404).json({ message: "Series not found" });
        res.json(series);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createSeries = async (req, res) => {
    try {
        const data = { ...pickFields(req.body, fields), _id: new mongoose.Types.ObjectId() };
        const [series] = await writeBoth(RemoteSeries, LocalSeries, (Model) => Model.create(data));
        res.status(201).json({ message: "Series created", data: series });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateSeries = async (req, res) => {
    try {
        const data = pickFields(req.body, fields);
        const [series] = await writeBoth(RemoteSeries, LocalSeries, (Model) =>
            Model.findByIdAndUpdate(req.params.id, data, { returnDocument: "after", runValidators: true })
        );
        if (!series) return res.status(404).json({ message: "Series not found" });
        res.json({ message: "Series updated", data: series });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const deleteSeries = async (req, res) => {
    try {
        const [series] = await writeBoth(RemoteSeries, LocalSeries, (Model) => Model.findByIdAndDelete(req.params.id));
        if (!series) return res.status(404).json({ message: "Series not found" });
        res.json({ message: "Series deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
