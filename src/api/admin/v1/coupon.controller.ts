import { Request, Response } from "express";
import { CreateCouponValidation, CreatePromoCodeValidation } from "./validations/coupon";
import CouponService from "../../../services/v1/coupon";
import PromoCodeService from "../../../services/v1/promo_codes";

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
}

export default new CouponController();