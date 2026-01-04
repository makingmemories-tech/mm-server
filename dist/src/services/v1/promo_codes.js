"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promo_codes_1 = __importDefault(require("../../models/promo_codes"));
class PromoCodeService {
    async createPromoCode({ code, couponId, settings, }) {
        return await (new promo_codes_1.default({
            code,
            couponId,
            settings: {
                redemptionCount: (typeof settings?.redemptionLimit === 'number' && settings?.redemptionLimit > 0) ? (settings?.redemptionCount ?? 0) : settings?.redemptionCount,
                redemptionLimit: settings?.redemptionLimit ?? 0,
                expirationDate: settings?.expirationDate ?? undefined,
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
        if (promoCode.settings.redemptionLimit && promoCode.settings.redemptionLimit === 0)
            throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date())
            throw new Error('Promo code has expired');
        if (promoCode.settings.redemptionCount && promoCode.settings.redemptionCount >= promoCode.settings.redemptionLimit)
            throw new Error('Promo code has reached its redemption limit');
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
        if (promoCode.settings.redemptionLimit && promoCode.settings.redemptionLimit === 0)
            throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date())
            throw new Error('Promo code has expired');
        if (promoCode.settings.redemptionCount && promoCode.settings.redemptionCount >= promoCode.settings.redemptionLimit)
            throw new Error('Promo code has reached its redemption limit');
        return promoCode;
    }
}
exports.default = new PromoCodeService();
