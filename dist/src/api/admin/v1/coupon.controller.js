"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const coupon_1 = require("./validations/coupon");
const coupon_2 = __importDefault(require("../../../services/v1/coupon"));
const promo_codes_1 = __importDefault(require("../../../services/v1/promo_codes"));
class CouponController {
    async createCoupon(req, res) {
        const validate = coupon_1.CreateCouponValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { discountType, value, maxDiscount, minOrderValue, usageLimit, perUserLimit, applicableProducts, applicableCategories, applicableUsers, startDate, expiryDate, isActive } = validate.data;
        const coupon = await coupon_2.default.createCoupon({
            discountType,
            value,
            maxDiscount,
            minOrderValue,
            usageLimit,
            perUserLimit,
            applicableProducts,
            applicableCategories,
            applicableUsers,
            startDate,
            expiryDate,
            isActive,
        });
        res.status(200).json({
            message: 'Coupon created successfully',
            data: coupon,
        });
    }
    async createPromoCode(req, res) {
        const validate = coupon_1.CreatePromoCodeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { code, couponId, settings } = validate.data;
        const promoCode = await promo_codes_1.default.createPromoCode({ code, couponId, settings });
        res.status(200).json({
            message: 'Promo code created successfully',
            data: promoCode,
        });
    }
}
exports.default = new CouponController();
