"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const pricing_1 = require("./embeddings/pricing");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
const order_1 = require("../constants/order");
const myCustomLabels = {
    totalDocs: 'itemCount',
    docs: 'data',
    limit: 'perPage',
    page: 'currentPage',
    nextPage: 'next',
    prevPage: 'prev',
    totalPages: 'pageCount',
    pagingCounter: 'slNo',
    meta: 'paginator',
};
mongoose_paginate_v2_1.default.paginate.options = { customLabels: myCustomLabels };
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
    priceDetails: {
        type: pricing_1.PricingSchema,
        required: true,
    },
    totalItems: {
        type: Number,
        default: 0,
    },
    shippingLink: {
        type: String,
    },
    appliedPromoCodeId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PROMO_CODES,
    },
    appliedCouponId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.COUPONS,
    },
    refundStatus: {
        type: String,
        enum: Object.values(order_1.ORDER_REFUND_STATUS),
        default: order_1.ORDER_REFUND_STATUS.NONE,
    },
    refundAmount: {
        type: Number,
    },
}, {
    timestamps: true,
});
schema.plugin(mongoose_paginate_v2_1.default);
exports.default = (0, mongoose_1.model)(models_1.MODELS.ORDERS, schema);
