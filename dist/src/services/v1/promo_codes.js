"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const order_1 = __importDefault(require("../../models/order"));
const promo_codes_1 = __importDefault(require("../../models/promo_codes"));
class PromoCodeService {
    async createPromoCode({ code, couponId, settings, }) {
        return await (new promo_codes_1.default({
            code,
            couponId,
            settings: {
                redemptionLimit: settings?.redemptionLimit,
                expirationDate: settings?.expirationDate,
            },
        }).save());
    }
    async validatePromoCodeByCode(code) {
        const promoCode = await promo_codes_1.default.findOne({ code: code.toUpperCase() }, {
            _id: 1,
            code: 1,
            couponId: 1,
            settings: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        if (!promoCode)
            throw new Error('Promo code not found');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit === 0)
            throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date())
            throw new Error('Promo code has expired');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit > 0) {
            const redemptionCount = await order_1.default.countDocuments({ appliedPromoCodeId: String(promoCode._id) });
            if (redemptionCount >= promoCode.settings.redemptionLimit)
                throw new Error('Promo code has reached its redemption limit');
        }
        return promoCode;
    }
    async validatePromoCodeById(promoCodeId) {
        const promoCode = await promo_codes_1.default.findOne({ _id: promoCodeId }, {
            _id: 1,
            code: 1,
            couponId: 1,
            settings: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        if (!promoCode)
            throw new Error('Promo code not found');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit === 0)
            throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date())
            throw new Error('Promo code has expired');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit > 0) {
            const redemptionCount = await order_1.default.countDocuments({ appliedPromoCodeId: promoCodeId });
            if (redemptionCount >= promoCode.settings.redemptionLimit)
                throw new Error('Promo code has reached its redemption limit');
        }
        return promoCode;
    }
    async updatePromoCode(dbPromoCodeId, { settings }) {
        const updateData = {};
        if (settings?.expirationDate) {
            if (!updateData.settings)
                updateData.settings = {};
            updateData.settings.expirationDate = settings.expirationDate;
        }
        return await promo_codes_1.default.updateOne({ _id: dbPromoCodeId }, { $set: updateData });
    }
    async getPromoCodes(skip = 0, limit = 10, dbCouponId, search) {
        const query = {};
        if (dbCouponId) {
            query.couponId = dbCouponId;
        }
        if (search) {
            query.code = { $regex: search, $options: 'i' };
        }
        return await promo_codes_1.default.paginate(query, {
            skip,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
        });
    }
}
exports.default = new PromoCodeService();
