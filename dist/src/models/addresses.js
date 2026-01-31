"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.USERS,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    phoneNumber: {
        code: {
            type: String,
        },
        digits: {
            type: String,
        },
    },
    country: {
        type: String,
    },
    state: {
        type: String,
    },
    city: {
        type: String,
    },
    address: {
        type: String,
    },
    pincode: {
        type: String,
    },
    isDefault: {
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
exports.default = (0, mongoose_1.model)(models_1.MODELS.ADDRESSES, schema);
