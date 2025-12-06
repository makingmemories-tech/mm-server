"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const media_1 = require("./embeddings/media");
const models_1 = require("../constants/models");
const schema = new mongoose_1.Schema({
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    attributeId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.ATTRIBUTES,
        required: true,
    },
    value: {
        type: String,
    },
    color: {
        type: String,
    },
    media: {
        type: media_1.MediaSchema,
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.ATTRIBUTE_VALUES, schema);
