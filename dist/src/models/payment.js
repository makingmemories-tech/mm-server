"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const payment_1 = require("../constants/payment");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.USERS,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
    },
    currency: {
        type: String,
        required: true,
    },
    razorpayOrderId: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: Object.values(payment_1.PAYMENT_STATUS),
    },
    addressId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.ADDRESSES,
        required: true,
    },
}, {
    timestamps: true,
});
const Payments = (0, mongoose_1.model)(models_1.MODELS.PAYMENTS, schema);
exports.default = Payments;
