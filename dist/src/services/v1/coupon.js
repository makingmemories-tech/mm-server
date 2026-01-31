"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const coupons_1 = __importDefault(require("../../models/coupons"));
const order_1 = __importDefault(require("../../models/order"));
const cart_1 = __importDefault(require("./cart"));
const coupon_1 = require("../../constants/coupon");
class CouponService {
    async createCoupon({ discountType, value, maxDiscount, minOrderValue, usageLimit, perUserLimit, applicableProducts, applicableCategories, applicableUsers, startDate, expiryDate, isActive, }) {
        return await (new coupons_1.default({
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
        }).save());
    }
    async validateCoupon(couponId, userId, cartItems) {
        const coupon = await coupons_1.default.findOne({ _id: couponId }).lean();
        if (!coupon)
            throw new Error('Coupon not found');
        if (!coupon.isActive)
            throw new Error('Coupon is not active');
        if (coupon.expiryDate && coupon.expiryDate < new Date())
            throw new Error('Coupon has expired');
        if (coupon.startDate && coupon.startDate > new Date())
            throw new Error('Coupon is not yet active');
        if (coupon.applicableUsers && coupon.applicableUsers.length > 0 && !coupon.applicableUsers.includes(new mongoose_1.Types.ObjectId(userId)))
            throw new Error('Coupon is not applicable to this user');
        if (typeof coupon.usageLimit === 'number' && coupon.usageLimit > 0) {
            const usageCount = await order_1.default.countDocuments({ appliedCouponId: couponId });
            if (usageCount >= coupon.usageLimit)
                throw new Error('Coupon has reached its usage limit');
        }
        if (userId) {
            if (typeof coupon.perUserLimit === 'number' && coupon.perUserLimit > 0) {
                const usageCount = await order_1.default.countDocuments({ appliedCouponId: couponId, userId });
                if (usageCount >= coupon.perUserLimit)
                    throw new Error('Coupon has reached its per user limit');
            }
            if (typeof coupon.applicableOnlyFirstOrder === 'boolean' && coupon.applicableOnlyFirstOrder) {
                const orderCount = await order_1.default.countDocuments({ appliedCouponId: couponId, userId });
                if (orderCount > 0)
                    throw new Error('Coupon is not applicable to this user');
            }
            const cartItemsData = (cartItems && cartItems.length > 0) ? cartItems : await cart_1.default.getCart(userId, true, true);
            if (typeof coupon.minOrderValue === 'number' && coupon.minOrderValue > 0) {
                const totalPrice = cartItemsData?.reduce((acc, item) => {
                    const price = item?.productData?.priceDetails?.price || 0;
                    const tax = item?.productData?.tax?.taxValue || 0;
                    const perLayerPrice = item?.productData?.perLayerPriceDetails?.price || 0;
                    const totalPerLayerPrice = perLayerPrice * (item?.designData?.layersCount || 0);
                    const totalPrice = price + (price * (tax / 100)) + totalPerLayerPrice;
                    return acc + (totalPrice * (item?.quantity || 0));
                }, 0);
                if (totalPrice < coupon.minOrderValue)
                    throw new Error('Total price of cart is less than the minimum order value');
            }
            if (coupon.applicableProducts && coupon.applicableProducts.length > 0) {
                const productIds = cartItemsData.map((item) => item?.productData?._id).filter((id) => id !== null && id !== undefined);
                if (!productIds.some((id) => coupon.applicableProducts.includes(new mongoose_1.Types.ObjectId(id))))
                    throw new Error('Coupon is not applicable to this product');
            }
            if (coupon.applicableCategories && coupon.applicableCategories.length > 0) {
                const categoryIds = cartItemsData.map((item) => item?.productData?.categoryId).filter((id) => id !== null && id !== undefined);
                if (!categoryIds.some((id) => coupon.applicableCategories.includes(new mongoose_1.Types.ObjectId(id))))
                    throw new Error('Coupon is not applicable to this category');
            }
            return {
                cartItems: cartItemsData,
                coupon,
            };
        }
        return {
            coupon,
        };
    }
    calculateDiscount(discount, totalAmount) {
        let discountApplied = discount.discountType === coupon_1.COUPON_DISCOUNT_TYPE.PERCENTAGE ? (totalAmount * discount.value / 100) : discount.value;
        if (typeof discount.maxDiscount === 'number')
            discountApplied = Math.min(discountApplied, discount.maxDiscount);
        return discountApplied;
    }
    async updateCoupon(dbCouponId, { expiryDate, isActive }) {
        return await coupons_1.default.updateOne({ _id: dbCouponId }, {
            $set: {
                expiryDate,
                isActive,
            },
        });
    }
    async getCoupons(skip = 0, limit = 10, dbCouponId) {
        const filterQuery = dbCouponId ? { _id: dbCouponId } : {};
        return await coupons_1.default.paginate(filterQuery, {
            skip,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
        });
    }
}
exports.default = new CouponService();
