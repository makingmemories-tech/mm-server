"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const coupon_1 = require("../constants/coupon");
const models_1 = require("../constants/models");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
;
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
    discountType: {
        type: String,
        enum: Object.values(coupon_1.COUPON_DISCOUNT_TYPE),
        required: true,
    },
    value: {
        type: Number,
        required: true,
    },
    maxDiscount: Number,
    minOrderValue: Number,
    usageLimit: Number,
    perUserLimit: Number,
    applicableProducts: [mongoose_1.Schema.Types.ObjectId],
    applicableCategories: [mongoose_1.Schema.Types.ObjectId],
    applicableUsers: [mongoose_1.Schema.Types.ObjectId],
    applicableOnlyFirstOrder: Boolean,
    startDate: Date,
    expiryDate: Date,
    isActive: Boolean,
}, {
    timestamps: true,
});
schema.plugin(mongoose_paginate_v2_1.default);
const Coupons = (0, mongoose_1.model)(models_1.MODELS.COUPONS, schema);
exports.default = Coupons;
