import order from "../../models/order";
import PromoCodes from "../../models/promo_codes";

class PromoCodeService {
    async createPromoCode({
        code,
        couponId,
        settings,
    }: {
        code: string;
        couponId: string;
        settings?: {
            redemptionCount?: number;
            redemptionLimit?: number;
            expirationDate?: Date;
        };
    }) {
        return await (new PromoCodes({
            code,
            couponId,
            settings: {
                redemptionCount: (typeof settings?.redemptionLimit === 'number' && settings?.redemptionLimit > 0) ? (settings?.redemptionCount ?? 0) : settings?.redemptionCount,
                redemptionLimit: settings?.redemptionLimit ?? 0,
                expirationDate: settings?.expirationDate ?? undefined,
            },
        }).save());
    }

    async validatePromoCodeByCode(code: string) {
        const promoCode = await PromoCodes.findOne({ code: code.toUpperCase() }, {
            _id: 1,
            code: 1,
            couponId: 1,
            settings: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        if (!promoCode) throw new Error('Promo code not found');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit === 0) throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date()) throw new Error('Promo code has expired');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit > 0) {
            const redemptionCount = await order.countDocuments({ appliedPromoCodeId: String(promoCode._id) });
            if (redemptionCount >= promoCode.settings.redemptionLimit) throw new Error('Promo code has reached its redemption limit');
        }
        return promoCode;
    }

    async validatePromoCodeById(promoCodeId: string) {
        const promoCode = await PromoCodes.findOne({ _id: promoCodeId }, {
            _id: 1,
            code: 1,
            couponId: 1,
            settings: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        if (!promoCode) throw new Error('Promo code not found');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit === 0) throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date()) throw new Error('Promo code has expired');
        if (typeof promoCode.settings.redemptionLimit === 'number' && promoCode.settings.redemptionLimit > 0) {
            const redemptionCount = await order.countDocuments({ appliedPromoCodeId: promoCodeId });
            if (redemptionCount >= promoCode.settings.redemptionLimit) throw new Error('Promo code has reached its redemption limit');
        }
        return promoCode;
    }
}

export default new PromoCodeService();