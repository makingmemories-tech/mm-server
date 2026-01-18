"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const media_1 = require("./embeddings/media");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.USERS,
        required: true,
    },
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PRODUCTS,
        required: true,
    },
    layers: {
        type: [mongoose_1.Schema.Types.Mixed],
        default: undefined,
    },
    thumbnails: {
        type: [media_1.MediaSchema],
        default: undefined,
    },
    isLocked: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
schema.index({
    userId: 1,
    productId: 1,
}, {
    unique: true,
    partialFilterExpression: {
        isLocked: false,
        isDeleted: false,
    },
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.DESIGNS, schema);
