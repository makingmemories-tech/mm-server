import { Request, Response } from "express";
import { CreateCouponValidation, CreatePromoCodeValidation, UpdateCouponValidation, UpdatePromoCodeValidation } from "./validations/coupon";
import CouponService from "../../../services/v1/coupon";
import PromoCodeService from "../../../services/v1/promo_codes";
import { Types } from "mongoose";

class CouponController {
    async createCoupon(req: Request, res: Response) {
        const validate = CreateCouponValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const { discountType, value, maxDiscount, minOrderValue, usageLimit, perUserLimit, applicableProducts, applicableCategories, applicableUsers, startDate, expiryDate, isActive } = validate.data;
        const coupon = await CouponService.createCoupon({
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

    async updateCoupon(req: Request, res: Response) {
        const validate = UpdateCouponValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const { dbCouponId, expiryDate, isActive } = validate.data;
        await CouponService.updateCoupon(dbCouponId, { expiryDate, isActive });

        res.status(200).json({
            message: 'Coupon updated successfully',
        });
    }

    async createPromoCode(req: Request, res: Response) {
        const validate = CreatePromoCodeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const { code, couponId, settings } = validate.data;
        const promoCode = await PromoCodeService.createPromoCode({ code, couponId, settings });

        res.status(200).json({
            message: 'Promo code created successfully',
            data: promoCode,
        });
    }

    async updatePromoCode(req: Request, res: Response) {
        const validate = UpdatePromoCodeValidation.safeParse(req.body);
        if (!validate.success) {
            return res.status(400).json({
                message: validate.error.message,
            });
        }

        const { dbPromoCodeId, settings } = validate.data;
        await PromoCodeService.updatePromoCode(dbPromoCodeId, { settings });

        res.status(200).json({
            message: 'Promo code updated successfully',
        });
    }

    async getCoupons(req: Request, res: Response) {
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
        if (dbCouponId && !Types.ObjectId.isValid(dbCouponId)) {
            return res.status(400).json({
                message: 'Invalid coupon ID',
            });
        }
        const skip = (pageNumber - 1) * limitNumber;
        const response = await CouponService.getCoupons(skip, limitNumber, dbCouponId);
        res.status(200).json({
            message: 'Coupons fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }

    async getPromoCodes(req: Request, res: Response) {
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
        if (dbCouponId && !Types.ObjectId.isValid(dbCouponId)) {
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
        const response = await PromoCodeService.getPromoCodes(skip, limitNumber, dbCouponId, search);
        res.status(200).json({
            message: 'Promo codes fetched successfully',
            data: response?.data,
            pagination: response?.paginator,
        });
    }
}

export default new CouponController();