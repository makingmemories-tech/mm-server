import PromoCodes from "../../models/promo_codes";

class PromoCodeService {
    async createPromoCode({
        code,
        couponId,
        settings,
    }: {
        code: string;
        couponId: string;
        settings: {
            redemptionCount: number;
            redemptionLimit: number;
            expirationDate: Date;
        };
    }) {
        return await (new PromoCodes({
            code,
            couponId,
            settings,
        }).save());
    }

    async validatePromoCode(promoCodeId: string) {
        const promoCode = await PromoCodes.findOne({ _id: promoCodeId }, {
            code: 1,
            couponId: 1,
            settings: 1,
            createdAt: 1,
            updatedAt: 1,
        }).lean();
        if (!promoCode) throw new Error('Promo code not found');
        if (promoCode.settings.redemptionLimit && promoCode.settings.redemptionLimit === 0) throw new Error('Promo code has no redemption limit');
        if (promoCode.settings.expirationDate && promoCode.settings.expirationDate < new Date()) throw new Error('Promo code has expired');
        if (promoCode.settings.redemptionCount && promoCode.settings.redemptionCount >= promoCode.settings.redemptionLimit) throw new Error('Promo code has reached its redemption limit');
        return promoCode;
    }
}

export default new PromoCodeService();