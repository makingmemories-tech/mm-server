"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const ConfigSchema = new mongoose_1.Schema({
    filters: {
        type: Object,
        required: true,
    },
    sorting: {
        type: Object,
        required: true,
    },
}, {
    strict: false,
    _id: false,
});
const schema = new mongoose_1.Schema({
    version: {
        type: String,
        required: true,
    },
    identifier: {
        type: String,
        required: true,
    },
    config: ConfigSchema,
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.CONFIGS, schema);
