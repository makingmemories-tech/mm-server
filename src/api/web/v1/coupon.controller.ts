import { Request, Response } from "express";
import PromoCodeService from "../../../services/v1/promo_codes";
import CouponService from "../../../services/v1/coupon";

class CouponController {
    async validatePromoCode(req: Request, res: Response) {
        const { promoCode } = req.query || {};
        if (!promoCode) {
            return res.status(400).json({
                message: 'Promo code is required',
            });
        }
        if (typeof promoCode !== 'string') {
            return res.status(400).json({
                message: 'Promo code must be a string',
            });
        }
        const promoCodeData = await PromoCodeService.validatePromoCodeByCode(promoCode);
        if (!promoCodeData) {
            return res.status(400).json({
                message: 'Invalid promo code',
            });
        }
        const couponData = await CouponService.validateCoupon(String(promoCodeData.couponId), req.user?._id);
        if (!couponData) {
            return res.status(400).json({
                message: 'Invalid coupon',
            });
        }

        const { coupon, cartItems } = couponData;
        const totalPrice = cartItems?.reduce((acc, item) => {
            const price = item?.productData?.priceDetails?.price || 0;
            const tax = item?.productData?.tax?.taxValue || 0;
            const perLayerPrice = item?.productData?.perLayerPriceDetails?.price || 0;
            const totalPerLayerPrice = perLayerPrice * (item?.designData?.layersCount || 0);
            const totalPrice = price + (price * (tax / 100)) + totalPerLayerPrice;
            return acc + (totalPrice * (item?.quantity || 0));
        }, 0) || 0;
        
        const discountedPrice = totalPrice - CouponService.calculateDiscount({
            discountType: coupon.discountType?.toString(),
            value: Number(coupon.value),
            maxDiscount: coupon.maxDiscount ? Number(coupon.maxDiscount) : undefined,
        }, totalPrice);
        
        return res.status(200).json({
            message: 'Promo code validated successfully',
            data: {
                promoCodeId: promoCodeData._id,
                discountType: coupon.discountType,
                value: coupon.value,
                maxDiscount: coupon.maxDiscount,
                minOrderValue: coupon.minOrderValue,
                discountedPrice,
            },
        });
    }
}

export default new CouponController();