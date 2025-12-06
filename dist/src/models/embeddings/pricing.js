"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PricingSchema = void 0;
const mongoose_1 = require("mongoose");
exports.PricingSchema = new mongoose_1.Schema({
    price: {
        type: Number,
        required: true,
    },
    currencyCode: {
        type: String,
    },
    currencySymbol: {
        type: String,
    },
}, {
    _id: false,
});
