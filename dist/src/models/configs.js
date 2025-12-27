"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const ConfigSchema = new mongoose_1.Schema({
    filters: {
        type: [{
                id: String,
                heading: String,
                type: String,
                options: [{
                        label: String,
                        value: String,
                        min: Number,
                        max: Number,
                    }],
                validations: {
                    min: Number,
                    max: Number,
                    step: Number,
                },
                query: {
                    dbKey: String,
                    operator: String,
                    params: [String],
                },
            }],
        default: undefined,
    },
    sorting: {
        type: {
            options: [{
                    label: String,
                    value: String,
                    sort: {
                        dbKey: String,
                        order: Number,
                    },
                }],
        },
        default: undefined,
    },
}, {
    _id: false,
});
const schema = new mongoose_1.Schema({
    identifier: {
        type: String,
        required: true,
    },
    config: ConfigSchema,
    isActive: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.CONFIGS, schema);
