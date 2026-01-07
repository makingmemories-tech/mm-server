"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePromoCodeValidation = exports.UpdateCouponValidation = exports.CreatePromoCodeValidation = exports.CreateCouponValidation = void 0;
const zod_1 = __importDefault(require("zod"));
const coupon_1 = require("../../../../constants/coupon");
const mongoose_1 = require("mongoose");
const CreateCouponValidation = zod_1.default.object({
    discountType: zod_1.default.string().refine((value) => Object.values(coupon_1.COUPON_DISCOUNT_TYPE).includes(value), {
        message: 'Invalid discount type',
    }),
    value: zod_1.default.number(),
    maxDiscount: zod_1.default.number().optional(),
    minOrderValue: zod_1.default.number().optional(),
    usageLimit: zod_1.default.number().optional(),
    perUserLimit: zod_1.default.number().optional(),
    applicableProducts: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    })).optional(),
    applicableCategories: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    })).optional(),
    applicableUsers: zod_1.default.array(zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid user ID',
    })).optional(),
    startDate: zod_1.default.coerce.date().optional(),
    expiryDate: zod_1.default.coerce.date().optional(),
    isActive: zod_1.default.boolean().optional(),
});
exports.CreateCouponValidation = CreateCouponValidation;
const UpdateCouponValidation = zod_1.default.object({
    dbCouponId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid coupon ID',
    }),
    expiryDate: zod_1.default.coerce.date().optional(),
    isActive: zod_1.default.boolean().optional(),
});
exports.UpdateCouponValidation = UpdateCouponValidation;
const CreatePromoCodeValidation = zod_1.default.object({
    code: zod_1.default.string(),
    couponId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid coupon ID',
    }),
    settings: zod_1.default.object({
        redemptionLimit: zod_1.default.number().optional(),
        expirationDate: zod_1.default.coerce.date().optional(),
    }).optional(),
});
exports.CreatePromoCodeValidation = CreatePromoCodeValidation;
const UpdatePromoCodeValidation = zod_1.default.object({
    dbPromoCodeId: zod_1.default.string().refine((value) => mongoose_1.Types.ObjectId.isValid(value), {
        message: 'Invalid promo code ID',
    }),
    settings: zod_1.default.object({
        expirationDate: zod_1.default.coerce.date().optional(),
    }).optional(),
});
exports.UpdatePromoCodeValidation = UpdatePromoCodeValidation;
