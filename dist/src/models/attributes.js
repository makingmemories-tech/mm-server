"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const media_1 = require("./embeddings/media");
const AttributeOptionSchema = new mongoose_1.Schema({
    value: String,
    color: String,
    media: media_1.MediaSchema,
}, {
    _id: true,
});
const schema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    // type: {
    //     type: String,
    //     required: true,
    // },
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PRODUCTS,
        required: true,
    },
    options: {
        type: [AttributeOptionSchema],
        default: undefined,
    },
    priority: {
        type: Number,
        required: true,
    }
});
schema.index({ productId: 1, priority: 1 }, { unique: true });
exports.default = (0, mongoose_1.model)(models_1.MODELS.ATTRIBUTES, schema);
