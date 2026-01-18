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
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PRODUCTS,
        required: true,
    },
    designId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.DESIGNS,
        required: true,
    },
    quantity: {
        type: Number,
    },
    paymentId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PAYMENTS,
    }
}, {
    timestamps: true,
});
schema.index({
    userId: 1,
    productId: 1,
    designId: 1,
}, {
    unique: true,
    partialFilterExpression: {
        paymentId: { $exists: false },
    },
});
exports.default = (0, mongoose_1.model)(models_1.MODELS.CART, schema);
