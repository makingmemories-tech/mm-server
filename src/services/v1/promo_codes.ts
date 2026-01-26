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
            redemptionLimit?: number;
            expirationDate?: Date;
        };
    }) {
        return await (new PromoCodes({
            code,
            couponId,
            settings: {
                redemptionLimit: settings?.redemptionLimit,
                expirationDate: settings?.expirationDate,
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

    async updatePromoCode(dbPromoCodeId: string, { settings }: { settings?: { expirationDate?: Date } }) {
        const updateData: { settings?: { expirationDate?: Date } } = {};
        if (settings?.expirationDate) {
            if (!updateData.settings) updateData.settings = {};
            updateData.settings.expirationDate = settings.expirationDate;
        }
        return await PromoCodes.updateOne({ _id: dbPromoCodeId }, { $set: updateData });
    }

    async getPromoCodes(skip = 0, limit = 10, dbCouponId?: string, search?: string) {
        const query: { couponId?: string, code?: { $regex: string, $options: string } } = {};
        if (dbCouponId) {
            query.couponId = dbCouponId;
        }
        if (search) {
            query.code = { $regex: search, $options: 'i' };
        }
        return await PromoCodes.paginate(query, {
            skip,
            limit,
            lean: true,
            sort: {
                createdAt: -1,
            },
        });
    }
}

export default new PromoCodeService();