import { Schema } from "mongoose";

export const MediaSchema = new Schema({
    url: String,
    dimensions: {
        width: Number,
        height: Number,
    },
    isThumbnail: Boolean,
}, {
    _id: false,
});