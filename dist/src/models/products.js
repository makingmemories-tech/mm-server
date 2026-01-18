"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const models_1 = require("../constants/models");
const products_1 = require("../constants/products");
const media_1 = require("./embeddings/media");
const pricing_1 = require("./embeddings/pricing");
const mongoose_paginate_v2_1 = __importDefault(require("mongoose-paginate-v2"));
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
const SpecificationSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    value: {
        type: String,
    },
});
const schema = new mongoose_1.Schema({
    categoryId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.CATEGORIES,
        required: true
    },
    type: {
        type: String,
        enum: Object.values(products_1.PRODUCT_TYPE),
        required: true
    },
    parentProductId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: models_1.MODELS.PRODUCTS,
    },
    groupingAttributes: {
        type: [{
                type: mongoose_1.Schema.Types.ObjectId,
                // ref: MODELS.ATTRIBUTE_VALUES,
            }],
        required: function () {
            return this.parentProductId !== null && this.parentProductId !== undefined;
        },
    },
    title: {
        type: String,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    description: {
        type: String,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    specifications: {
        type: [SpecificationSchema],
        default: undefined,
    },
    media: [media_1.MediaSchema],
    customizations: [media_1.MediaSchema],
    priceDetails: {
        type: pricing_1.PricingSchema,
        required: function () {
            return this.parentProductId === null || this.parentProductId === undefined;
        },
    },
    perLayerPriceDetails: {
        type: pricing_1.PricingSchema,
        default: undefined,
    },
    isFeatured: {
        type: Boolean,
    },
    inventory: {
        type: Number,
        default: 0,
    },
    tax: {
        taxType: {
            type: String,
            enum: Object.values(products_1.TAX_TYPE),
        },
        taxValue: {
            type: Number,
            default: 0,
        },
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
schema.plugin(mongoose_paginate_v2_1.default);
exports.default = (0, mongoose_1.model)(models_1.MODELS.PRODUCTS, schema);
