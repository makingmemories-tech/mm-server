"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductValidation = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = __importDefault(require("zod"));
const products_1 = require("../../../../constants/products");
const CreateProductValidation = zod_1.default.object({
    title: zod_1.default.string(),
    description: zod_1.default.string(),
    categoryId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    }),
    type: zod_1.default.string().refine((value) => Object.values(products_1.PRODUCT_TYPE).includes(value), {
        message: 'Invalid product type',
    }),
    media: zod_1.default.array(zod_1.default.object({
        url: zod_1.default.string(),
        key: zod_1.default.string(),
        isThumbnail: zod_1.default.boolean().optional(),
        dimensions: zod_1.default.object({
            width: zod_1.default.number().optional(),
            height: zod_1.default.number().optional(),
        }).optional(),
    })),
    customizations: zod_1.default.array(zod_1.default.object({
        url: zod_1.default.string(),
        key: zod_1.default.string(),
        isThumbnail: zod_1.default.boolean().optional(),
        dimensions: zod_1.default.object({
            width: zod_1.default.number().optional(),
            height: zod_1.default.number().optional(),
        }).optional(),
    })),
    priceDetails: zod_1.default.object({
        price: zod_1.default.number(),
        currencyCode: zod_1.default.string(),
    }),
    specifications: zod_1.default.array(zod_1.default.object({
        name: zod_1.default.string(),
        value: zod_1.default.string(),
    })).optional(),
});
exports.CreateProductValidation = CreateProductValidation;
