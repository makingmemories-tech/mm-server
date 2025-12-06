"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const schema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    type: {
        type: String,
        required: true,
    },
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PRODUCTS,
        required: true,
    },
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.ATTRIBUTES, schema);
