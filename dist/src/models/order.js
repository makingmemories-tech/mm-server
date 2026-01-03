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
    paymentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PAYMENTS,
        required: true,
    },
    addressId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.ADDRESSES,
        required: true,
    },
    totalAmount: {
        type: Number,
        required: true,
    },
    shippingLink: {
        type: String,
    },
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.ORDERS, schema);
