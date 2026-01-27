"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const coupon_1 = require("./validations/coupon");
const coupon_2 = __importDefault(require("../../../services/v1/coupon"));
const promo_codes_1 = __importDefault(require("../../../services/v1/promo_codes"));
const mongoose_1 = require("mongoose");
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
    async updateCoupon(req, res) {
        const validate = coupon_1.UpdateCouponValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { dbCouponId, expiryDate, isActive } = validate.data;
        await coupon_2.default.updateCoupon(dbCouponId, { expiryDate, isActive });
        res.status(200).json({
            message: 'Coupon updated successfully',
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
    async updatePromoCode(req, res) {
        const validate = coupon_1.UpdatePromoCodeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }
        const { dbPromoCodeId, settings } = validate.data;
        await promo_codes_1.default.updatePromoCode(dbPromoCodeId, { settings });
        res.status(200).json({
            message: 'Promo code updated successfully',
        });
    }
    async getCoupons(req, res) {
        const { page = 1, limit = 10, dbCouponId } = req.query || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        if (dbCouponId && typeof dbCouponId !== 'string') {
            return res.status(400).json({
                message: 'Invalid coupon ID',
            });
        }
        if (dbCouponId && !mongoose_1.Types.ObjectId.isValid(dbCouponId)) {
            return res.status(400).json({
                message: 'Invalid coupon ID',
            });
        }
        const skip = (pageNumber - 1) * limitNumber;
        const response = await coupon_2.default.getCoupons(skip, limitNumber, dbCouponId);
        res.status(200).json({
            message: 'Coupons fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
    async getPromoCodes(req, res) {
        const { page = 1, limit = 10, dbCouponId, search = '' } = req.query || {};
        const pageNumber = Number(page);
        const limitNumber = Number(limit);
        if (isNaN(pageNumber) || isNaN(limitNumber)) {
            return res.status(400).json({
                message: 'Invalid page or limit',
            });
        }
        if (dbCouponId && typeof dbCouponId !== 'string') {
            return res.status(400).json({
                message: 'Invalid coupon ID',
            });
        }
        if (dbCouponId && !mongoose_1.Types.ObjectId.isValid(dbCouponId)) {
            return res.status(400).json({
                message: 'Invalid coupon ID',
            });
        }
        if (search && typeof search !== 'string') {
            return res.status(400).json({
                message: 'Invalid search',
            });
        }
        const skip = (pageNumber - 1) * limitNumber;
        const response = await promo_codes_1.default.getPromoCodes(skip, limitNumber, dbCouponId, search);
        res.status(200).json({
            message: 'Promo codes fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}
exports.default = new CouponController();
