import z from "zod";
import { COUPON_DISCOUNT_TYPE } from "../../../../constants/coupon";
import { Types } from "mongoose";

const CreateCouponValidation = z.object({
    discountType: z.string().refine((value) => Object.values(COUPON_DISCOUNT_TYPE).includes(value), {
        message: 'Invalid discount type',
    }),
    value: z.number(),
    maxDiscount: z.number().optional(),
    minOrderValue: z.number().optional(),
    usageLimit: z.number().optional(),
    perUserLimit: z.number().optional(),
    applicableProducts: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid product ID',
    })).optional(),
    applicableCategories: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid category ID',
    })).optional(),
    applicableUsers: z.array(z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid user ID',
    })).optional(),
    startDate: z.coerce.date().optional(),
    expiryDate: z.coerce.date().optional(),
    isActive: z.boolean().optional(),
});

const UpdateCouponValidation = z.object({
    dbCouponId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid coupon ID',
    }),
    expiryDate: z.coerce.date().optional(),
    isActive: z.boolean().optional(),
});

const CreatePromoCodeValidation = z.object({
    code: z.string(),
    couponId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid coupon ID',
    }),
    settings: z.object({
        redemptionLimit: z.number().optional(),
        expirationDate: z.coerce.date().optional(),
    }).optional(),
});

const UpdatePromoCodeValidation = z.object({
    dbPromoCodeId: z.string().refine((value) => Types.ObjectId.isValid(value), {
        message: 'Invalid promo code ID',
    }),
    settings: z.object({
        expirationDate: z.coerce.date().optional(),
    }).optional(),
});

export {
    CreateCouponValidation,
    CreatePromoCodeValidation,
    UpdateCouponValidation,
    UpdatePromoCodeValidation,
}