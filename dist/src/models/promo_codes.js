"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const schema = new mongoose_1.Schema({
    code: {
        type: String,
        required: true,
        uppercase: true,
        unique: true,
        trim: true,
    },
    couponId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.COUPONS,
        required: true,
    },
    settings: {
        redemptionCount: Number,
        redemptionLimit: {
            type: Number,
            default: 0,
        },
        expirationDate: Date,
    },
}, {
    timestamps: true,
});
const PromoCodes = (0, mongoose_1.model)(models_1.MODELS.PROMO_CODES, schema);
exports.default = PromoCodes;
