import mongoose from "mongoose";

const isConnected = (model) => model.db.readyState === 1;

// read from remote db, fall back to local db when remote is not connected
export const pick = (remote, local) => (isConnected(remote) ? remote : local);

// run the same write on remote and local db (skips the db that is not connected)
export const writeBoth = (remote, local, write) =>
    Promise.all([remote, local].filter(isConnected).map(write));

// insert or update a record (found by espnId) in both dbs with the same _id
export const upsertBoth = async (remote, local, espnId, data) => {
    const existing = await pick(remote, local).findOne({ espnId }).select("_id");
    const _id = existing?._id || new mongoose.Types.ObjectId();

    await writeBoth(remote, local, (Model) =>
        Model.updateOne({ _id }, { $set: { ...data, espnId } }, { upsert: true })
    );

    return _id;
};

// read page and limit from query string (?page=1&limit=10)
export const getPagination = (query, defaultLimit = 10) => {
    const page = Math.max(parseInt(query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit) || defaultLimit, 1), 100);
    return { page, limit, skip: (page - 1) * limit };
};

// keep only allowed fields from request body
export const pickFields = (body, fields) => {
    const data = {};
    fields.forEach((field) => {
        if (body?.[field] !== undefined) data[field] = body[field];
    });
    return data;
};
