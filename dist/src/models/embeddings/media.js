"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaSchema = void 0;
const mongoose_1 = require("mongoose");
exports.MediaSchema = new mongoose_1.Schema({
    url: String,
    key: String,
    dimensions: {
        width: Number,
        height: Number,
    },
    isThumbnail: Boolean,
    isDeleted: Boolean,
});
