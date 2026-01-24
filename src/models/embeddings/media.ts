import { Schema } from "mongoose";

export const MediaSchema = new Schema({
    url: String,
    key: String,
    dimensions: {
        width: Number,
        height: Number,
    },
    isThumbnail: Boolean,
    isDeleted: Boolean,
});