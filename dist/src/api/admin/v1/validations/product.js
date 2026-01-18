"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateVariantProductValidation = exports.CreateProductValidation = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = __importDefault(require("zod"));
const products_1 = require("../../../../constants/products");
const validations_1 = require("../../../../utils/validations");
const CreateProductValidation = zod_1.default.object({
    title: zod_1.default.string(),
    description: zod_1.default.string(),
    categoryId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    }),
    type: zod_1.default.string().refine((value) => Object.values(products_1.PRODUCT_TYPE).includes(value), {
        message: 'Invalid product type',
    }),
    media: zod_1.default.array(validations_1.MediaValidation),
    customizations: zod_1.default.array(validations_1.MediaValidation),
    priceDetails: zod_1.default.object({
        price: zod_1.default.number(),
        currencyCode: zod_1.default.string(),
    }),
    specifications: zod_1.default.array(zod_1.default.object({
        name: zod_1.default.string(),
        value: zod_1.default.string(),
    })).optional(),
    inventory: zod_1.default.number().optional(),
    isFeatured: zod_1.default.boolean().optional(),
    taxValue: zod_1.default.number().optional(),
    perLayerPriceDetails: zod_1.default.object({
        price: zod_1.default.number(),
        currencyCode: zod_1.default.string(),
    }).optional(),
});
exports.CreateProductValidation = CreateProductValidation;
const CreateVariantProductValidation = zod_1.default.object({
    title: zod_1.default.string().optional(),
    description: zod_1.default.string().optional(),
    priceDetails: zod_1.default.object({
        price: zod_1.default.number(),
        currencyCode: zod_1.default.string(),
    }).optional(),
    perLayerPriceDetails: zod_1.default.object({
        price: zod_1.default.number(),
        currencyCode: zod_1.default.string(),
    }).optional(),
    media: zod_1.default.array(validations_1.MediaValidation).optional(),
    customizations: zod_1.default.array(validations_1.MediaValidation).optional(),
    specifications: zod_1.default.array(zod_1.default.object({
        name: zod_1.default.string(),
        value: zod_1.default.string(),
    })).optional(),
    groupingAttributes: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid attribute ID',
    })),
});
exports.CreateVariantProductValidation = CreateVariantProductValidation;
